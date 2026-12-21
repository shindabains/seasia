import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { PostWorkflowRequest } from '@/lib/db/models';
import { sendDirectWorkflowMessage } from '@/lib/chat/notifications';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// POST /api/admin/posts/workflow/accept
// Allow assigned Editor to acknowledge an assignment
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || session.user.role !== 'Editor') {
      return NextResponse.json({ error: 'Editor access required' }, { status: 403 });
    }

    const { workflowRequestId } = (await request.json()) as {
      workflowRequestId?: string;
    };

    if (!workflowRequestId || !ObjectId.isValid(workflowRequestId)) {
      return NextResponse.json(
        { error: 'Valid workflowRequestId is required' },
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

    if (existing.assignedEditorId !== session.user.id) {
      return NextResponse.json(
        { error: 'You are not the assigned editor for this workflow request' },
        { status: 403 }
      );
    }

    if (existing.status !== 'editor_assigned_pending_review') {
      return NextResponse.json(
        { error: 'Only assigned editor pending review requests can be accepted' },
        { status: 400 }
      );
    }

    const now = new Date();

    await workflowCollection.updateOne(
      { _id: new ObjectId(workflowRequestId) },
      {
        $set: {
          updatedAt: now
        },
        $push: {
          history: {
            type: 'editor_accepted',
            message: 'Editor accepted the assignment',
            createdAt: now,
            createdById: session.user.id,
            createdByName: session.user.name || session.user.email || ''
          }
        }
      }
    );

    // Chat message: Editor -> Admin and Author
    try {
      const targets: string[] = [];

      // Find all admins to notify
      const admins = await db.collection('users').find({ role: 'Admin' }).toArray();
      admins.forEach((a: { _id?: ObjectId }) => {
        if (a._id) {
          targets.push(a._id.toString());
        }
      });

      // Find the author (requester) if the requester role is Author
      if (existing.requesterRole === 'Author' && existing.requesterId) {
        const authorId = typeof existing.requesterId === 'string'
          ? existing.requesterId
          : String(existing.requesterId);
        
        // Verify the author exists and add to targets
        const author = await db.collection('users').findOne({ 
          _id: new ObjectId(authorId) 
        });
        
        if (author && !targets.includes(authorId)) {
          targets.push(authorId);
        }
      }

      const content = `Editor has accepted the assignment for ${existing.postType} "${existing.title}".`;

      await Promise.all(
        targets.map(targetUserId =>
          sendDirectWorkflowMessage({
            db: db,
            fromUserId: session.user.id,
            toUserId: targetUserId,
            content,
            metadata: {
              type: 'editor_accepted',
              postId: existing.postId,
              postType: existing.postType,
              status: existing.status,
              authorName: existing.authorName
            }
          })
        )
      );
    } catch (err) {
      console.warn('Failed to send direct chat message for editor accept:', err);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error accepting workflow assignment:', error);
    return NextResponse.json(
      { error: 'Failed to accept workflow assignment' },
      { status: 500 }
    );
  }
}




