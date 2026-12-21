import { authOptions } from '@/lib/auth/config';
import clientPromise from '@/lib/db/connection';
import { ChatMessage, ChatConversation } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

// GET - Fetch messages for a conversation
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get('conversationId');
    const limit = parseInt(searchParams.get('limit') || '50');
    const before = searchParams.get('before'); // For pagination

    if (!conversationId) {
      return NextResponse.json(
        { error: 'conversationId is required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    // Verify user is a participant
    const conversation = await db
      .collection<ChatConversation>('chat_conversations')
      .findOne({ _id: new ObjectId(conversationId) });

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      );
    }

    if (!conversation.participants.includes(userId)) {
      return NextResponse.json(
        { error: 'Unauthorized. You are not a participant in this conversation.' },
        { status: 403 }
      );
    }

    // Build query for messages
    const query: { conversationId: ObjectId; _id?: { $lt: ObjectId } } = { conversationId: new ObjectId(conversationId) };
    if (before) {
      query._id = { $lt: new ObjectId(before) };
    }

    // Fetch messages (raw, including ones that might be soft-deleted for some users)
    const messages = await db
      .collection<ChatMessage>('chat_messages')
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    // Filter out messages that have been soft-deleted for this user
    const visibleMessages = messages.filter(msg => {
      const deletedFor = (msg as ChatMessage & { deletedFor?: string[] }).deletedFor;
      return !deletedFor || !deletedFor.includes(userId);
    });

    // Mark messages as read for this user
    const unreadMessageIds = visibleMessages
      .filter(
        msg =>
          !msg.isRead &&
          msg.senderId !== userId &&
          msg.messageType !== 'system'
      )
      .map(msg => msg._id);

    if (unreadMessageIds.length > 0) {
      await db.collection<ChatMessage>('chat_messages').updateMany(
        { _id: { $in: unreadMessageIds } },
        {
          $set: {
            isRead: true,
            readAt: new Date()
          }
        }
      );
    }

    // Always ensure unread count is 0 when user is viewing the conversation
    // This handles cases where unread count might be stale
    await db.collection<ChatConversation>('chat_conversations').updateOne(
      { _id: new ObjectId(conversationId) },
      {
        $set: {
          [`unreadCount.${userId}`]: 0,
          updatedAt: new Date()
        }
      }
    );

    // Reverse to show oldest first
    const formattedMessages = visibleMessages
      .reverse()
      .map(msg => {
        // Ensure SYSTEM_BOT messages have proper senderName
        let senderName = msg.senderName;
        if (msg.senderId === 'SYSTEM_BOT' && (!senderName || senderName === 'Unknown')) {
          senderName = conversation.participantNames?.['SYSTEM_BOT'] || 'Task Notification Bot';
        }
        
        return {
          id: msg._id?.toString(),
          conversationId: msg.conversationId.toString(),
          senderId: msg.senderId,
          senderName: senderName,
          senderEmail: msg.senderEmail || (msg.senderId === 'SYSTEM_BOT' ? 'system@makemybrand.com' : ''),
          content: msg.content,
          messageType: msg.messageType,
          isRead: msg.isRead,
          readAt: msg.readAt,
          relatedTaskId: msg.relatedTaskId,
          relatedNotificationId: msg.relatedNotificationId,
          metadata: msg.metadata,
          createdAt: msg.createdAt,
          updatedAt: msg.updatedAt
        };
      });

    return NextResponse.json({
      success: true,
      messages: formattedMessages,
      hasMore: messages.length === limit
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

// POST - Send a new message
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { conversationId, content, messageType = 'text' } = await request.json();

    if (!conversationId || !content) {
      return NextResponse.json(
        { error: 'conversationId and content are required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    // Verify conversation exists and user is a participant
    const conversation = await db
      .collection<ChatConversation>('chat_conversations')
      .findOne({ _id: new ObjectId(conversationId) });

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      );
    }

    if (!conversation.participants.includes(userId)) {
      return NextResponse.json(
        { error: 'Unauthorized. You are not a participant in this conversation.' },
        { status: 403 }
      );
    }

    // Get user info
    const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
    const userObj = user as { name?: string; email?: string } | null;
    const userName = userObj?.name || userObj?.email || 'Unknown';
    const userEmail = userObj?.email || '';

    // Create message
    const newMessage: ChatMessage = {
      conversationId: new ObjectId(conversationId),
      senderId: userId,
      senderName: userName,
      senderEmail: userEmail,
      content: content.trim(),
      messageType: messageType as 'text' | 'system' | 'task_notification' | 'bot',
      isRead: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db
      .collection<ChatMessage>('chat_messages')
      .insertOne(newMessage);

    // Update conversation with last message
    const otherParticipants = conversation.participants.filter(p => p !== userId);
    
    await db.collection<ChatConversation>('chat_conversations').updateOne(
      { _id: new ObjectId(conversationId) },
      {
        $set: {
          lastMessage: content.substring(0, 100), // First 100 chars
          lastMessageAt: new Date(),
          lastMessageSenderId: userId,
          updatedAt: new Date()
        },
        $inc: Object.fromEntries(
          otherParticipants.map(pid => [`unreadCount.${pid}`, 1])
        )
      }
    );

    return NextResponse.json({
      success: true,
      message: {
        id: result.insertedId.toString(),
        ...newMessage,
        conversationId: conversationId
      }
    });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

// DELETE - Delete messages (single or bulk)
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get('conversationId');
    const messageIds = searchParams.get('messageIds'); // Comma-separated message IDs
    const clearAll = searchParams.get('clearAll') === 'true';

    if (!conversationId) {
      return NextResponse.json(
        { error: 'conversationId is required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    // Verify conversation exists and user is a participant
    const conversation = await db
      .collection<ChatConversation>('chat_conversations')
      .findOne({ _id: new ObjectId(conversationId) });

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      );
    }

    if (!conversation.participants.includes(userId)) {
      return NextResponse.json(
        { error: 'Unauthorized. You are not a participant in this conversation.' },
        { status: 403 }
      );
    }

    if (clearAll) {
      // Soft delete all messages in the conversation for THIS user only
      const result = await db
        .collection<ChatMessage>('chat_messages')
        .updateMany(
          { conversationId: new ObjectId(conversationId) },
          { $addToSet: { deletedFor: userId } }
        );

      // Check if there are any visible messages left for this user
      const remainingMessages = await db
        .collection<ChatMessage>('chat_messages')
        .find({ conversationId: new ObjectId(conversationId) })
        .toArray();

      const visibleRemaining = remainingMessages.filter(msg => {
        const deletedFor = (msg as ChatMessage & { deletedFor?: string[] }).deletedFor;
        return !deletedFor || !deletedFor.includes(userId);
      });

      // If no visible messages remain, clear the conversation's lastMessage fields
      if (visibleRemaining.length === 0) {
        await db.collection<ChatConversation>('chat_conversations').updateOne(
          { _id: new ObjectId(conversationId) },
          {
            $unset: {
              lastMessage: '',
              lastMessageAt: '',
              lastMessageSenderId: ''
            },
            $set: {
              updatedAt: new Date()
            }
          }
        );
      }

      return NextResponse.json({
        success: true,
        modifiedCount: result.modifiedCount
      });
    } else if (messageIds) {
      // Soft delete specific messages for THIS user only
      const ids = messageIds.split(',').map(id => new ObjectId(id.trim()));
      
      const result = await db
        .collection<ChatMessage>('chat_messages')
        .updateMany({
          _id: { $in: ids },
          conversationId: new ObjectId(conversationId)
        }, {
          $addToSet: { deletedFor: userId }
        });

      return NextResponse.json({
        success: true,
        modifiedCount: result.modifiedCount
      });
    } else {
      return NextResponse.json(
        { error: 'Either messageIds or clearAll=true is required' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error deleting messages:', error);
    return NextResponse.json(
      { error: 'Failed to delete messages' },
      { status: 500 }
    );
  }
}






