import { ObjectId } from 'mongodb';

/**
 * Send task notification via chat to users
 * This is a helper function that can be called from workflow endpoints
 */
export async function sendTaskChatNotification(params: {
  taskId: string;
  userIds?: string[];
  message: string;
  taskStatus: string;
}): Promise<void> {
  try {
    // Call the chat notification API endpoint
    const baseUrl = process.env.NEXTAUTH_URL || process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000';

    const response = await fetch(`${baseUrl}/api/admin/chat/task-notification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Note: This is an internal call, so we need to handle auth differently
        // In production, you might want to use a service token or make this a direct DB operation
      },
      body: JSON.stringify({
        taskId: params.taskId,
        userIds: params.userIds,
        message: params.message,
        taskStatus: params.taskStatus
      })
    });

    if (!response.ok) {
      console.error('Failed to send chat notification:', await response.text());
    }
  } catch (error) {
    // Don't throw - chat notifications are non-critical
    console.error('Error sending chat notification:', error);
  }
}

/**
 * Direct database operation to send chat notification
 * This avoids the HTTP call and works better in server-side contexts
 */
export async function sendTaskChatNotificationDirect(params: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  db: any; // MongoDB database instance
  taskId: string;
  userIds: string[];
  message: string;
  taskStatus: string;
  taskTitle: string;
  taskType: string;
  reason?: string;
  comment?: string;
  actionType?: string;
}): Promise<void> {
  try {
    const { db, taskId, userIds, message, taskStatus, taskTitle, taskType, reason, comment, actionType } = params;

    if (!userIds || userIds.length === 0) {
      return;
    }

    const botName = 'Task Notification Bot';
    const botEmail = 'system@makemybrand.com';

    // Send notification to each user
    for (const userId of userIds) {
      try {
        // Find or create a conversation with the system bot
        let conversation = await db
          .collection('chat_conversations')
          .findOne({
            participants: { $all: [userId, 'SYSTEM_BOT'], $size: 2 },
            isGroup: false
          });

        if (!conversation) {
          // Get user info
          const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
          const userName = user?.name || user?.email || 'Unknown';
          const userEmail = user?.email || '';

          // Create system bot conversation
          const newConversation = {
            participants: [userId, 'SYSTEM_BOT'],
            participantNames: {
              [userId]: userName,
              SYSTEM_BOT: botName
            },
            participantEmails: {
              [userId]: userEmail,
              SYSTEM_BOT: botEmail
            },
            unreadCount: {
              [userId]: 0,
              SYSTEM_BOT: 0
            },
            isGroup: false,
            createdAt: new Date(),
            updatedAt: new Date()
          };

          const convResult = await db
            .collection('chat_conversations')
            .insertOne(newConversation);

          conversation = {
            ...newConversation,
            _id: convResult.insertedId
          };
        }

        // Fetch task details for additional metadata
        let authorName = '';
        let editorName = '';
        let featuredImage = '';
        let postId = '';
        let requesterName = '';
        let requesterRole = '';
        let postType = '';
        try {
          const task = await db.collection('post_workflow_requests').findOne({ _id: new ObjectId(taskId) });
          if (task) {
            authorName = task.authorName || '';
            editorName = task.editorName || task.assignedEditorName || '';
            postId = task.postId || '';
            postType = task.postType || taskType || '';
            requesterName = task.requesterName || '';
            requesterRole = task.requesterRole || '';

            // Fetch requester info if not in task
            if (!requesterName && task.requesterId) {
              try {
                const requester = await db
                  .collection('users')
                  .findOne({ _id: new ObjectId(task.requesterId) });

                if (requester) {
                  requesterName = requester.name || requester.email || '';
                  requesterRole = requesterRole || requester.role || '';
                }
              } catch {
                // Ignore error
              }
            }


            // Fetch featured image from the post based on postType
            if (postId && (task.postType || taskType)) {
              const typeToUse = task.postType || taskType;
              let postCollection;
              if (typeToUse === 'blog') {
                postCollection = db.collection('blogs');
              } else if (typeToUse === 'news-pr') {
                // Check if it's news or press release
                const newsPost = await db.collection('news_articles').findOne({ _id: new ObjectId(postId) });
                if (newsPost) {
                  featuredImage = newsPost.featuredImage || '';
                } else {
                  const prPost = await db.collection('press_release_articles').findOne({ _id: new ObjectId(postId) });
                  if (prPost) {
                    featuredImage = prPost.featuredImage || '';
                  }
                }
              } else if (typeToUse === 'thought') {
                postCollection = db.collection('thought_leadership_articles');
              }

              if (postCollection) {
                const post = await postCollection.findOne({ _id: new ObjectId(postId) });
                if (post) {
                  featuredImage = post.featuredImage || '';
                }
              }
            }
          }
        } catch {
          // Ignore errors fetching task details
        }

        // Create notification message
        const notificationMsg = {
          conversationId: conversation._id,
          senderId: 'SYSTEM_BOT',
          senderName: botName,
          senderEmail: botEmail,
          content: message,
          messageType: 'task_notification',
          isRead: false,
          relatedTaskId: taskId,
          metadata: {
            taskTitle,
            taskStatus,
            taskType,
            notificationType: 'task_update',
            ...(reason && { reason }),
            ...(comment && { comment }),
            ...(actionType && { actionType, type: actionType }),
            ...(authorName && { authorName }),
            ...(editorName && { editorName }),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...(postId && { postId: typeof postId === 'string' ? postId : (postId as any).toString() }),
            ...(postType && { postType }),
            ...(featuredImage && { featuredImage }),
            ...(requesterName && { requesterName }),
            ...(requesterRole && { requesterRole })
          },
          createdAt: new Date(),
          updatedAt: new Date()
        };

        await db.collection('chat_messages').insertOne(notificationMsg);

        // Update conversation
        await db.collection('chat_conversations').updateOne(
          { _id: conversation._id },
          {
            $set: {
              lastMessage: message.substring(0, 100),
              lastMessageAt: new Date(),
              lastMessageSenderId: 'SYSTEM_BOT',
              updatedAt: new Date()
            },
            $inc: {
              [`unreadCount.${userId}`]: 1
            }
          }
        );
      } catch (error) {
        console.error(`Error sending chat notification to user ${userId}:`, error);
        // Continue with other users
      }
    }
  } catch (error) {
    console.error('Error in sendTaskChatNotificationDirect:', error);
    // Don't throw - chat notifications are non-critical
  }
}

/**
 * Ensure a 1:1 conversation exists between two users and send a system message
 * that appears as coming from the requester (not the bot).
 */
export async function sendDirectWorkflowMessage(params: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  db: any; // MongoDB database instance
  fromUserId: string;
  toUserId: string;
  content: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  const { db, fromUserId, toUserId, content, metadata } = params;

  if (!fromUserId || !toUserId || !content.trim()) return;

  try {
    // Load both users in one query
    const users = await db
      .collection('users')
      .find({
        _id: {
          $in: [new ObjectId(fromUserId), new ObjectId(toUserId)]
        }
      })
      .toArray();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fromUser = (users as any[]).find((u: any) => u._id.toString() === fromUserId);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const toUser = (users as any[]).find((u: any) => u._id.toString() === toUserId);

    if (!fromUser || !toUser) return;

    // Find or create a direct conversation
    let conversation = await db.collection('chat_conversations').findOne({
      participants: { $all: [fromUserId, toUserId], $size: 2 },
      isGroup: false
    });

    if (!conversation) {
      const now = new Date();

      const newConversation = {
        participants: [fromUserId, toUserId],
        participantNames: {
          [fromUserId]: fromUser.name || fromUser.email || 'User',
          [toUserId]: toUser.name || toUser.email || 'User'
        },
        participantEmails: {
          [fromUserId]: fromUser.email || '',
          [toUserId]: toUser.email || ''
        },
        unreadCount: {
          [fromUserId]: 0,
          [toUserId]: 0
        },
        isGroup: false,
        createdAt: now,
        updatedAt: now
      };

      const result = await db
        .collection('chat_conversations')
        .insertOne(newConversation);

      conversation = {
        ...newConversation,
        _id: result.insertedId
      };
    }

    const now = new Date();

    const message = {
      conversationId: conversation._id,
      senderId: fromUserId,
      senderName: fromUser.name || fromUser.email || 'User',
      senderEmail: fromUser.email || '',
      content: content.trim(),
      messageType: 'system' as const,
      isRead: false,
      ...(metadata && { metadata }),
      createdAt: now,
      updatedAt: now
    };

    await db.collection('chat_messages').insertOne(message);

    // Update conversation
    await db.collection('chat_conversations').updateOne(
      { _id: conversation._id },
      {
        $set: {
          lastMessage: content.substring(0, 100),
          lastMessageAt: now,
          lastMessageSenderId: fromUserId,
          updatedAt: now
        },
        $inc: {
          [`unreadCount.${toUserId}`]: 1
        }
      }
    );
  } catch {
    // Ignore or log in dev only
  }

}


