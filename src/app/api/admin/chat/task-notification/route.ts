import { authOptions } from '@/lib/auth/config';
import clientPromise from '@/lib/db/connection';
import { ChatMessage, ChatConversation, PostWorkflowRequest } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

// POST - Send task notification to users via chat
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const { taskId, userIds, message, taskStatus } = await request.json();

    if (!taskId) {
      return NextResponse.json(
        { error: 'taskId is required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    // Fetch task details
    const task = await db
      .collection<PostWorkflowRequest>('post_workflow_requests')
      .findOne({ _id: new ObjectId(taskId) });

    if (!task) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }

    // Determine which users to notify
    let targetUserIds: string[] = [];

    if (userIds && Array.isArray(userIds) && userIds.length > 0) {
      // Specific users provided
      targetUserIds = userIds;
    } else {
      // Auto-determine based on task
      const allParticipants = new Set<string>();
      
      if (task.requesterId) {
        allParticipants.add(task.requesterId);
      }
      if (task.assignedEditorId) {
        allParticipants.add(task.assignedEditorId);
      }

      // Add admin users for important notifications
      if (taskStatus === 'rework_requested' || taskStatus === 'rejected') {
        const admins = await db
          .collection('users')
          .find({ role: 'Admin' })
          .toArray();
        admins.forEach((admin: { _id?: ObjectId }) => {
          if (admin._id) {
            allParticipants.add(admin._id.toString());
          }
        });
      }

      targetUserIds = Array.from(allParticipants);
    }

    if (targetUserIds.length === 0) {
      return NextResponse.json(
        { error: 'No users to notify' },
        { status: 400 }
      );
    }

    // Fetch featured image from the post
    let featuredImage = '';
    const postId = task.postId 
      ? String(task.postId) 
      : '';
    if (postId && ObjectId.isValid(postId) && task.postType) {
      try {
        let postCollection;
        if (task.postType === 'blog') {
          postCollection = db.collection('blogs');
        } else if (task.postType === 'news-pr') {
          // Check if it's news or press release
          const newsPost = await db.collection('news_articles').findOne({ _id: new ObjectId(postId) });
          if (newsPost) {
            featuredImage = (newsPost as { featuredImage?: string }).featuredImage || '';
          } else {
            const prPost = await db.collection('press_release_articles').findOne({ _id: new ObjectId(postId) });
            if (prPost) {
              featuredImage = (prPost as { featuredImage?: string }).featuredImage || '';
            }
          }
        } else if (task.postType === 'thought') {
          postCollection = db.collection('thought_leadership_articles');
        }
        
        if (postCollection) {
          const post = await postCollection.findOne({ _id: new ObjectId(postId) });
          if (post) {
            featuredImage = (post as { featuredImage?: string }).featuredImage || '';
          }
        }
      } catch (err) {
        console.warn('Error fetching featured image:', err);
      }
    }

    // Create notification message content
    const notificationMessage = message || `Task "${task.title}" status updated to ${taskStatus || task.status}`;

    // Get bot/system user info
    const botName = 'Task Notification Bot';
    const botEmail = 'system@makemybrand.com';

    const sentMessages: Array<{ userId: string; messageId: string; conversationId?: string }> = [];

    // Send notification to each user
    for (const targetUserId of targetUserIds) {
      try {
        // Find or create a conversation with the system bot
        let conversation = await db
          .collection<ChatConversation>('chat_conversations')
          .findOne({
            participants: { $all: [targetUserId, 'SYSTEM_BOT'], $size: 2 },
            isGroup: false
          });

        if (!conversation) {
          // Create system bot conversation
          const user = await db.collection('users').findOne({ _id: new ObjectId(targetUserId) });
          const userObj = user as { name?: string; email?: string } | null;
          const userName = userObj?.name || userObj?.email || 'Unknown';
          const userEmail = userObj?.email || '';

          const newConversation: ChatConversation = {
            participants: [targetUserId, 'SYSTEM_BOT'],
            participantNames: {
              [targetUserId]: userName,
              SYSTEM_BOT: botName
            },
            participantEmails: {
              [targetUserId]: userEmail,
              SYSTEM_BOT: botEmail
            },
            unreadCount: {
              [targetUserId]: 0,
              SYSTEM_BOT: 0
            },
            isGroup: false,
            createdAt: new Date(),
            updatedAt: new Date()
          };

          const convResult = await db
            .collection<ChatConversation>('chat_conversations')
            .insertOne(newConversation);

          conversation = {
            ...newConversation,
            _id: convResult.insertedId
          };
        }

        // Create notification message
        const notificationMsg: ChatMessage = {
          conversationId: conversation._id!,
          senderId: 'SYSTEM_BOT',
          senderName: botName,
          senderEmail: botEmail,
          content: notificationMessage,
          messageType: 'task_notification',
          isRead: false,
          relatedTaskId: taskId,
          metadata: {
            taskTitle: task.title,
            taskStatus: taskStatus || task.status,
            taskType: task.postType,
            notificationType: 'task_update',
            ...(postId && { postId }),
            ...(featuredImage && { featuredImage }),
            ...(task.authorName && { authorName: task.authorName }),
            ...(task.editorName && { editorName: task.editorName }),
            ...(task.assignedEditorName && { editorName: task.assignedEditorName })
          },
          createdAt: new Date(),
          updatedAt: new Date()
        };

        const msgResult = await db
          .collection<ChatMessage>('chat_messages')
          .insertOne(notificationMsg);

        // Update conversation
        await db.collection<ChatConversation>('chat_conversations').updateOne(
          { _id: conversation._id },
          {
            $set: {
              lastMessage: notificationMessage.substring(0, 100),
              lastMessageAt: new Date(),
              lastMessageSenderId: 'SYSTEM_BOT',
              updatedAt: new Date()
            },
            $inc: {
              [`unreadCount.${targetUserId}`]: 1
            }
          }
        );

        sentMessages.push({
          userId: targetUserId,
          messageId: msgResult.insertedId.toString(),
          conversationId: conversation._id?.toString()
        });
      } catch (error) {
        console.error(`Error sending notification to user ${targetUserId}:`, error);
        // Continue with other users
      }
    }

    return NextResponse.json({
      success: true,
      sentCount: sentMessages.length,
      messages: sentMessages
    });
  } catch (error) {
    console.error('Error sending task notification:', error);
    return NextResponse.json(
      { error: 'Failed to send task notification' },
      { status: 500 }
    );
  }
}






