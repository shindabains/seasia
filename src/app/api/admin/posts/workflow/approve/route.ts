import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { BlogPost, Notification, PostWorkflowRequest } from '@/lib/db/models';
import { sendEmail } from '@/lib/email/sendgrid';
import { sendDirectWorkflowMessage } from '@/lib/chat/notifications';
import {
  loadPostPublishFieldsFromDb,
  mergePublishFieldsForApprove,
  normalizeRequestedStatus,
} from '@/lib/utils/publishSchedule';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

async function getUserOfficeEmail(userId: string) {
  const db = await getDatabase();
  const usersCollection = db.collection('users');
  const user = await usersCollection.findOne<{ _id: ObjectId; role?: string; email?: string; name?: string }>({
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
  priority?: 'low' | 'medium' | 'high';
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
    priority: params.priority || 'medium',
    category: params.category,
    ...(params.relatedId && { relatedId: params.relatedId }),
    createdAt: now,
    updatedAt: now
  };

  await notificationsCollection.insertOne(notification);
}

async function fetchFeaturedImage(db: Awaited<ReturnType<typeof getDatabase>>, postId: string, postType: string): Promise<string> {
  if (!postId || !ObjectId.isValid(postId)) return '';
  
  try {
    let postCollection;
    if (postType === 'blog') {
      postCollection = db.collection('blogs');
    } else if (postType === 'news-pr') {
      // Check if it's news or press release
      const newsPost = await db.collection('news_articles').findOne({ _id: new ObjectId(postId) });
      if (newsPost) {
        return (newsPost as { featuredImage?: string }).featuredImage || '';
      } else {
        const prPost = await db.collection('press_release_articles').findOne({ _id: new ObjectId(postId) });
        if (prPost) {
          return (prPost as { featuredImage?: string }).featuredImage || '';
        }
      }
      return '';
    } else if (postType === 'thought') {
      postCollection = db.collection('thought_leadership_articles');
    } else {
      return '';
    }
    
    if (postCollection) {
      const post = await postCollection.findOne({ _id: new ObjectId(postId) });
      if (post) {
        return (post as { featuredImage?: string }).featuredImage || '';
      }
    }
  } catch (err) {
    console.warn('Error fetching featured image:', err);
  }
  
  return '';
}

// POST /api/admin/posts/workflow/approve
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.user.role !== 'Admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { workflowRequestId, assignedEditorId } = (await request.json()) as {
      workflowRequestId?: string;
      assignedEditorId?: string;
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

    const now = new Date();

    // If requester is Editor: publish directly
    if (existing.requesterRole === 'Editor') {
      // Use publish date/time from the post (editor source of truth), not "now" — avoids wiping a future schedule.
      const postPublish = await loadPostPublishFieldsFromDb(db, existing.postId, existing.postType);
      const { publishDate, publishTime } = mergePublishFieldsForApprove(postPublish, {
        publishDate: existing.publishDate,
        publishTime: existing.publishTime,
      });
      const { finalStatus } = normalizeRequestedStatus({
        requestedStatus: 'Published',
        publishDate: publishDate || undefined,
        publishTime: publishTime || undefined,
        now,
      });

      const postScheduleSet: Record<string, unknown> = {
        status: finalStatus,
        indexed: finalStatus === 'Published',
        updatedAt: now,
        lastModified: now,
      };
      if (publishDate) postScheduleSet.publishDate = publishDate;
      if (publishTime) postScheduleSet.publishTime = publishTime;

      if (existing.postType === 'blog') {
        const blogsCollection = db.collection<BlogPost>('blogs');
        await blogsCollection.updateOne(
          { _id: new ObjectId(existing.postId) } as Record<string, unknown>,
          { $set: postScheduleSet }
        );
      } else if (existing.postType === 'news-pr') {
        const newsCollection = db.collection<BlogPost>('news_articles');
        const prCollection = db.collection<BlogPost>('press_release_articles');

        const targetFilter: Record<string, unknown> = { _id: new ObjectId(existing.postId) };
        const update = { $set: postScheduleSet };

        const newsResult = await newsCollection.updateOne(targetFilter, update);
        if (!newsResult.matchedCount) {
          await prCollection.updateOne(targetFilter, update);
        }
      } else if (existing.postType === 'thought') {
        const thoughtCollection = db.collection<BlogPost>('thought_leadership_articles');
        await thoughtCollection.updateOne(
          { _id: new ObjectId(existing.postId) } as Record<string, unknown>,
          { $set: postScheduleSet }
        );
      }

      // Update workflow status
      await workflowCollection.updateOne(
        { _id: new ObjectId(workflowRequestId) },
        {
          $set: {
            status: 'approved_published',
            updatedAt: now
          },
          $push: {
            history: {
              type: 'approved',
              message: 'Admin approved and published the post',
              createdAt: now,
              createdById: session.user.id,
              createdByName: session.user.name || session.user.email || ''
            }
          }
        }
      );

      // Notify requester (editor)
      const requesterEmail = await getUserOfficeEmail(existing.requesterId);
      if (requesterEmail) {
        await sendEmail({
          to: requesterEmail,
          from: process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com',
          subject: `Your ${existing.postType} "${existing.title}" has been approved`,
          html: `<p>Hi,</p><p>Your ${existing.postType} "<strong>${existing.title}</strong>" has been approved and published by Admin.</p>`,
          text: `Your ${existing.postType} "${existing.title}" has been approved and published by Admin.`
        });
      }

      await createNotification({
        userId: existing.requesterId,
        title: 'Post approved and published',
        message: `Your ${existing.postType} "${existing.title}" has been approved and published.`,
        category: existing.postType,
        priority: 'high',
        relatedId: existing.postId
      });

      // Fetch featured image
      const featuredImage = await fetchFeaturedImage(db, existing.postId, existing.postType);
      
      // Get requester info
      const requester = await db.collection('users').findOne({ _id: new ObjectId(existing.requesterId) });
      const requesterName = requester?.name || requester?.email || existing.requesterName || 'Unknown';
      const requesterRole = existing.requesterRole || requester?.role || 'User';
      const approverName = session.user.name || session.user.email || 'Admin';
      const approverRole = session.user.role || 'Admin';

      // Chat message: Admin -> requester
      try {
        await sendDirectWorkflowMessage({
          db,
          fromUserId: session.user.id,
          toUserId: existing.requesterId,
          content: `Your ${existing.postType} "${existing.title}" has been approved and published by ${approverName} (${approverRole}).`,
          metadata: {
            type: 'approve',
            actionType: 'Post approved and published',
            postId: existing.postId,
            postType: existing.postType,
            status: 'approved_published',
            taskTitle: existing.title,
            taskStatus: 'approved_published',
            taskType: existing.postType,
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
        console.warn('Failed to send direct chat message for approve (editor requester):', err);
      }

      // Note: We're only sending direct workflow message to avoid duplication
      // Bot notification is handled by sendDirectWorkflowMessage above
    } else {
      // requesterRole === 'Author'
      // Check if this is Phase 2 approval (editor has worked and resubmitted)
      const hasEditorBeenAssigned = existing.assignedEditorId && 
        existing.history?.some((h: { type?: string }) => h.type === 'editor_assigned');
      const hasEditorResubmitted = existing.history?.some((h: { type?: string }) => 
        h.type === 'rework_resubmitted' || 
        (h.type === 'request_created' && hasEditorBeenAssigned)
      );
      const isPhase2Approval = hasEditorBeenAssigned && 
        (existing.status === 'pending_admin_review' || hasEditorResubmitted);

      if (isPhase2Approval) {
        // Phase 2: Editor has worked and resubmitted — respect post publish schedule (future → Scheduled).
        const postPublish = await loadPostPublishFieldsFromDb(db, existing.postId, existing.postType);
        const { publishDate, publishTime } = mergePublishFieldsForApprove(postPublish, {
          publishDate: existing.publishDate,
          publishTime: existing.publishTime,
        });
        const { finalStatus } = normalizeRequestedStatus({
          requestedStatus: 'Published',
          publishDate: publishDate || undefined,
          publishTime: publishTime || undefined,
          now,
        });

        const postScheduleSet: Record<string, unknown> = {
          status: finalStatus,
          indexed: finalStatus === 'Published',
          updatedAt: now,
          lastModified: now,
        };
        if (publishDate) postScheduleSet.publishDate = publishDate;
        if (publishTime) postScheduleSet.publishTime = publishTime;

        if (existing.postType === 'blog') {
          const blogsCollection = db.collection<BlogPost>('blogs');
          await blogsCollection.updateOne(
            { _id: new ObjectId(existing.postId) } as Record<string, unknown>,
            { $set: postScheduleSet }
          );
        } else if (existing.postType === 'news-pr') {
          const newsCollection = db.collection<BlogPost>('news_articles');
          const prCollection = db.collection<BlogPost>('press_release_articles');

          const targetFilter: Record<string, unknown> = { _id: new ObjectId(existing.postId) };
          const update = { $set: postScheduleSet };

          const newsResult = await newsCollection.updateOne(targetFilter, update);
          if (!newsResult.matchedCount) {
            await prCollection.updateOne(targetFilter, update);
          }
        } else if (existing.postType === 'thought') {
          const thoughtCollection = db.collection<BlogPost>('thought_leadership_articles');
          await thoughtCollection.updateOne(
            { _id: new ObjectId(existing.postId) } as Record<string, unknown>,
            { $set: postScheduleSet }
          );
        }

        // Update workflow status to approved_published
        await workflowCollection.updateOne(
          { _id: new ObjectId(workflowRequestId) },
          {
            $set: {
              status: 'approved_published',
              updatedAt: now
            },
            $push: {
              history: {
                type: 'approved',
                message: 'Admin approved and published the post (Phase 2)',
                createdAt: now,
                createdById: session.user.id,
                createdByName: session.user.name || session.user.email || ''
              }
            }
          }
        );

        // Notify requester (author)
        const requesterEmail = await getUserOfficeEmail(existing.requesterId);
        if (requesterEmail) {
          await sendEmail({
            to: requesterEmail,
            from: process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com',
            subject: `Your ${existing.postType} "${existing.title}" has been approved and published`,
            html: `<p>Hi,</p><p>Your ${existing.postType} "<strong>${existing.title}</strong>" has been approved and published by Admin.</p>`,
            text: `Your ${existing.postType} "${existing.title}" has been approved and published by Admin.`
          });
        }

        await createNotification({
          userId: existing.requesterId,
          title: 'Post approved and published',
          message: `Your ${existing.postType} "${existing.title}" has been approved and published.`,
          category: existing.postType,
          priority: 'high',
          relatedId: existing.postId
        });

        // Fetch featured image
        const featuredImage = await fetchFeaturedImage(db, existing.postId, existing.postType);
        
        // Get requester info
        const requester = await db.collection('users').findOne({ _id: new ObjectId(existing.requesterId) });
        const requesterName = requester?.name || requester?.email || existing.requesterName || 'Unknown';
        const requesterRole = existing.requesterRole || requester?.role || 'User';
        const approverName = session.user.name || session.user.email || 'Admin';
        const approverRole = session.user.role || 'Admin';

        // Chat message: Admin -> author (and editor if exists)
        try {
          const targets: string[] = [existing.requesterId];
          if (existing.assignedEditorId) targets.push(existing.assignedEditorId);

          await Promise.all(
            targets.map(userId =>
              sendDirectWorkflowMessage({
                db,
                fromUserId: session.user.id,
                toUserId: userId,
                content: `The ${existing.postType} "${existing.title}" has been approved and published by ${approverName} (${approverRole}).`,
                metadata: {
                  type: 'approve',
                  actionType: 'Post approved and published',
                  postId: existing.postId,
                  postType: existing.postType,
                  status: 'approved_published',
                  taskTitle: existing.title,
                  taskStatus: 'approved_published',
                  taskType: existing.postType,
                  authorName: existing.authorName,
                  editorName: existing.editorName || existing.assignedEditorName,
                  requesterName: requesterName,
                  requesterRole: requesterRole,
                  approverName: approverName,
                  approverRole: approverRole,
                  requestType: 'Review & Assign Editor Request',
                  ...(featuredImage && { featuredImage })
                }
              })
            )
          );
        } catch (err) {
          console.warn('Failed to send direct chat message for approve (author requester):', err);
        }

        // Note: We're only sending direct workflow messages to avoid duplication
        // Bot notification is handled by sendDirectWorkflowMessage above

        return NextResponse.json({ success: true }, { status: 200 });
      }

      // Phase 1: Admin must assign an editor
      if (!assignedEditorId || !ObjectId.isValid(assignedEditorId)) {
        return NextResponse.json(
          { error: 'assignedEditorId is required for Author workflows (Phase 1)' },
          { status: 400 }
        );
      }

      const editorsCollection = db.collection('users');
      const assignedEditor = await editorsCollection.findOne<{
        _id: ObjectId;
        name?: string;
        email?: string;
      }>({
        _id: new ObjectId(assignedEditorId)
      });

      if (!assignedEditor) {
        return NextResponse.json({ error: 'Assigned editor not found' }, { status: 404 });
      }

      const assignedEditorName =
        assignedEditor.name || assignedEditor.email || 'Assigned Editor';

      // Update workflow request with assigned editor info
      await workflowCollection.updateOne(
        { _id: new ObjectId(workflowRequestId) },
        {
          $set: {
            status: 'editor_assigned_pending_review',
            assignedEditorId,
            assignedEditorName,
            updatedAt: now
          },
          $push: {
            history: {
              type: 'editor_assigned',
              message: `Admin assigned editor ${assignedEditorName}`,
              createdAt: now,
              createdById: session.user.id,
              createdByName: session.user.name || session.user.email || ''
            }
          }
        }
      );

      // Also persist editor assignment on the underlying post so the editor
      // permanently "owns" it in their dashboards and CRUD flows.
      const editorDisplay = assignedEditorName;

      if (existing.postType === 'blog') {
        const blogsCollection = db.collection<BlogPost>('blogs');
        await blogsCollection.updateOne(
          { _id: new ObjectId(existing.postId) } as Record<string, unknown>,
          {
            $set: {
              editor: editorDisplay,
              updatedAt: now,
              lastModified: now
            }
          }
        );
      } else if (existing.postType === 'news-pr') {
        const newsCollection = db.collection<BlogPost>('news_articles');
        const prCollection = db.collection<BlogPost>('press_release_articles');

        const targetFilter: Record<string, unknown> = { _id: new ObjectId(existing.postId) };
        const update = {
          $set: {
            editor: editorDisplay,
            updatedAt: now,
            lastModified: now
          }
        };

        const newsResult = await newsCollection.updateOne(targetFilter, update);
        if (!newsResult.matchedCount) {
          await prCollection.updateOne(targetFilter, update);
        }
      } else if (existing.postType === 'thought') {
        const thoughtCollection = db.collection<BlogPost>('thought_leadership_articles');
        await thoughtCollection.updateOne(
          { _id: new ObjectId(existing.postId) } as Record<string, unknown>,
          {
            $set: {
              editor: editorDisplay,
              updatedAt: now,
              lastModified: now
            }
          }
        );
      }

      // Notify assigned editor
      const editorEmail = await getUserOfficeEmail(assignedEditorId);
      if (editorEmail) {
        await sendEmail({
          to: editorEmail,
          from: process.env.SENDGRID_FROM_EMAIL || 'noreply@yourdomain.com',
          subject: `You have been assigned to review "${existing.title}"`,
          html: `<p>Hi ${assignedEditorName},</p><p>You have been assigned as the editor for the ${existing.postType} "<strong>${existing.title}</strong>". Please review the post and submit a publish request when ready.</p>`,
          text: `You have been assigned as the editor for "${existing.title}". Please review the post and submit a publish request when ready.`
        });
      }

      await createNotification({
        userId: assignedEditorId,
        title: 'New post assigned for review',
        message: `Admin assigned you as editor for "${existing.title}".`,
        category: existing.postType,
        priority: 'medium',
        relatedId: existing.postId
      });

      // Fetch featured image
      const featuredImage = await fetchFeaturedImage(db, existing.postId, existing.postType);
      
      // Get requester info
      const requester = await db.collection('users').findOne({ _id: new ObjectId(existing.requesterId) });
      const requesterName = requester?.name || requester?.email || existing.requesterName || 'Unknown';
      const requesterRole = existing.requesterRole || requester?.role || 'User';
      const approverName = session.user.name || session.user.email || 'Admin';
      const approverRole = session.user.role || 'Admin';

      // Chat message: Admin -> assigned editor, and Admin -> author
      try {
        await Promise.all([
          sendDirectWorkflowMessage({
            db,
            fromUserId: session.user.id,
            toUserId: assignedEditorId,
            content: `You have been assigned as editor for ${existing.postType} "${existing.title}" by ${approverName} (${approverRole}). Please review and update.`,
            metadata: {
              type: 'assign_editor',
              actionType: 'Editor assigned',
              postId: existing.postId,
              postType: existing.postType,
              taskTitle: existing.title,
              taskStatus: 'editor_assigned_pending_review',
              taskType: existing.postType,
              authorName: existing.authorName,
              editorName: assignedEditorName,
              requesterName: requesterName,
              requesterRole: requesterRole,
              approverName: approverName,
              approverRole: approverRole,
              requestType: 'Review & Assign Editor Request',
              ...(featuredImage && { featuredImage })
            }
          }),
          sendDirectWorkflowMessage({
            db,
            fromUserId: session.user.id,
            toUserId: existing.requesterId,
            content: `Your ${existing.postType} "${existing.title}" has been assigned to editor ${assignedEditorName} for review by ${approverName} (${approverRole}).`,
            metadata: {
              type: 'assign_editor',
              actionType: 'Editor assigned',
              postId: existing.postId,
              postType: existing.postType,
              taskTitle: existing.title,
              taskStatus: 'editor_assigned_pending_review',
              taskType: existing.postType,
              authorName: existing.authorName,
              editorName: assignedEditorName,
              requesterName: requesterName,
              requesterRole: requesterRole,
              approverName: approverName,
              approverRole: approverRole,
              requestType: 'Review & Assign Editor Request',
              ...(featuredImage && { featuredImage })
            }
          })
        ]);
      } catch (err) {
        console.warn('Failed to send direct chat message for editor assignment:', err);
      }

      // Note: We're only sending direct workflow messages to avoid duplication
      // Bot notification is handled by sendDirectWorkflowMessage above
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error approving workflow request:', error);
    return NextResponse.json(
      { error: 'Failed to approve workflow request' },
      { status: 500 }
    );
  }
}


