import { authOptions } from '@/lib/auth/config';
import { sendDirectWorkflowMessage } from '@/lib/chat/notifications';
import { getDatabase } from '@/lib/db/connection';
import type { Notification, PostWorkflowRequest } from '@/lib/db/models';
import { sendEmail } from '@/lib/email/sendgrid';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

async function getUserOfficeEmail(userId: string) {
  const db = await getDatabase();
  const usersCollection = db.collection('users');
  const user = await usersCollection.findOne<{ _id: ObjectId; role?: string; email?: string }>({
    _id: new ObjectId(userId)
  });
  if (!user) return null;

  let collectionName: string | null = null;
  let idField: string | null = null;
  if (user.role === 'Admin') {
    collectionName = 'admin-offical-info';
    idField = 'adminId';
  } else if (user.role === 'Editor') {
    collectionName = 'editors-offical-data';
    idField = 'editorId';
  } else if (user.role === 'Author') {
    collectionName = 'authors-offical-data';
    idField = 'authorId';
  }

  if (!collectionName || !idField) {
    return user.email || null;
  }

  const personalCollection = db.collection(collectionName);
  const personal = await personalCollection.findOne<{ officeEmail?: string }>({
    [idField]: new ObjectId(userId)
  } as never);

  return personal?.officeEmail || user.email || null;
}

async function createNotification(params: {
  userId: string;
  title: string;
  message: string;
  category: string;
  relatedId?: string;
}) {
  const db = await getDatabase();
  const notificationsCollection = db.collection<Notification>('notifications');
  const now = new Date();

  const notification: Notification = {
    userId: params.userId,
    type: 'system',
    title: params.title,
    message: params.message,
    timestamp: now,
    isRead: false,
    priority: 'medium',
    category: params.category,
    ...(params.relatedId && { relatedId: params.relatedId }),
    createdAt: now,
    updatedAt: now
  };

  await notificationsCollection.insertOne(notification);
}

// POST /api/admin/posts/workflow/rework
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.user.role !== 'Admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { workflowRequestId, reason } = (await request.json()) as {
      workflowRequestId?: string;
      reason?: string;
    };

    if (!workflowRequestId || !ObjectId.isValid(workflowRequestId)) {
      return NextResponse.json(
        { error: 'Valid workflowRequestId is required' },
        { status: 400 }
      );
    }

    if (!reason || !reason.trim()) {
      return NextResponse.json(
        { error: 'Rework reason is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const workflowCollection = db.collection<PostWorkflowRequest>('post_workflow_requests');

    const existing = await workflowCollection.findOne({
      _id: new ObjectId(workflowRequestId)
    });

    if (!existing) {
      return NextResponse.json({ error: 'Workflow request not found' }, { status: 404 });
    }

    // Fetch featured image from the post
    let featuredImage = '';
    if (existing.postId && existing.postType) {
      try {
        let postCollection;
        if (existing.postType === 'blog') {
          postCollection = db.collection('blogs');
        } else if (existing.postType === 'news-pr') {
          // Check if it's news or press release
          const newsPost = await db.collection('news_articles').findOne({ _id: new ObjectId(existing.postId) });
          if (newsPost) {
            featuredImage = newsPost.featuredImage || '';
          } else {
            const prPost = await db.collection('press_release_articles').findOne({ _id: new ObjectId(existing.postId) });
            if (prPost) {
              featuredImage = prPost.featuredImage || '';
            }
          }
        } else if (existing.postType === 'thought') {
          postCollection = db.collection('thought_leadership_articles');
        }
        
        if (postCollection && !featuredImage) {
          const post = await postCollection.findOne({ _id: new ObjectId(existing.postId) });
          if (post) {
            featuredImage = post.featuredImage || '';
          }
        }
      } catch (err) {
        // Ignore errors fetching featured image
        console.warn('Error fetching featured image:', err);
      }
    }

    const now = new Date();

    await workflowCollection.updateOne(
      { _id: new ObjectId(workflowRequestId) },
      {
        $set: {
          status: 'rework_requested',
          updatedAt: now
        },
        $push: {
          history: {
            type: 'rework_requested',
            message: 'Admin requested rework',
            reason,
            createdAt: now,
            createdById: session.user.id,
            createdByName: session.user.name || session.user.email || ''
          }
        }
      }
    );

    // Notify requester (Editor or Author)
    const requesterEmail = await getUserOfficeEmail(existing.requesterId);
    if (requesterEmail) {
      await sendEmail({
        to: requesterEmail,
        from: process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com',
        subject: `Rework requested for "${existing.title}"`,
        html: `<p>Hi,</p><p>Admin has requested rework for your ${existing.postType} "<strong>${existing.title}</strong>".</p><p><strong>Reason:</strong> ${reason}</p>`,
        text: `Admin has requested rework for "${existing.title}". Reason: ${reason}`
      });
    }

    await createNotification({
      userId: existing.requesterId,
      title: 'Rework requested',
      message: `Admin requested rework for "${existing.title}". Reason: ${reason}`,
      category: existing.postType,
      relatedId: existing.postId
    });

    // Note: We're only sending direct workflow message to avoid duplication
    // Bot notification is handled by sendDirectWorkflowMessage below

    // Get requester and approver info
    const requester = await db.collection('users').findOne({ _id: new ObjectId(existing.requesterId) });
    const requesterName = requester?.name || requester?.email || existing.requesterName || 'Unknown';
    const requesterRole = existing.requesterRole || requester?.role || 'User';
    const approverName = session.user.name || session.user.email || 'Admin';
    const approverRole = session.user.role || 'Admin';

    // Direct chat message: Admin -> requester
    try {
      await sendDirectWorkflowMessage({
        db,
        fromUserId: session.user.id,
        toUserId: existing.requesterId,
        content: `Rework has been requested for "${existing.title}" by ${approverName} (${approverRole}). Reason: ${reason}`,
        metadata: {
          type: 'rework_requested',
          actionType: 'Rework requested',
          postId: existing.postId,
          postType: existing.postType,
          status: 'rework_requested',
          taskTitle: existing.title,
          taskStatus: 'rework_requested',
          taskType: existing.postType,
          reason: reason,
          authorName: existing.authorName,
          editorName: existing.editorName || existing.assignedEditorName,
          requesterName: requesterName,
          requesterRole: requesterRole,
          approverName: approverName,
          approverRole: approverRole,
          requestType: existing.requesterRole === 'Editor' ? 'Review & Publish Request' : 'Review & Assign Editor Request',
          ...(featuredImage && { featuredImage })
        }
      });
    } catch (err) {
      console.warn('Failed to send direct chat message for rework:', err);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error creating rework request:', error);
    return NextResponse.json(
      { error: 'Failed to create rework request' },
      { status: 500 }
    );
  }
}



