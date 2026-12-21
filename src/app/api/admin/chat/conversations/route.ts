import { authOptions } from '@/lib/auth/config';
import clientPromise from '@/lib/db/connection';
import { ChatConversation } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// GET - Fetch all conversations for the current user
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    // Find all conversations where the user is a participant
    const conversations = await db
      .collection<ChatConversation>('chat_conversations')
      .find({
        participants: userId
      })
      .sort({ lastMessageAt: -1, updatedAt: -1 })
      .toArray();

    // Format conversations with user info
    const formattedConversations = conversations.map(conv => ({
      id: conv._id?.toString(),
      participants: conv.participants,
      participantNames: conv.participantNames,
      participantEmails: conv.participantEmails,
      lastMessage: conv.lastMessage,
      lastMessageAt: conv.lastMessageAt,
      lastMessageSenderId: conv.lastMessageSenderId,
      unreadCount: conv.unreadCount[userId] || 0,
      isGroup: conv.isGroup,
      groupName: conv.groupName,
      createdAt: conv.createdAt,
      updatedAt: conv.updatedAt,
      // Get the other participant's info (for 1-on-1 chats)
      otherParticipant: conv.isGroup
        ? null
        : (() => {
          const otherId = conv.participants.find(p => p !== userId);
          if (!otherId) return null;

          // Handle SYSTEM_BOT specially
          if (otherId === 'SYSTEM_BOT') {
            return {
              id: 'SYSTEM_BOT',
              name: conv.participantNames['SYSTEM_BOT'] || 'Task Notification Bot',
              email: conv.participantEmails['SYSTEM_BOT'] || 'system@makemybrand.com'
            };
          }

          return {
            id: otherId,
            name: conv.participantNames[otherId] || 'Unknown',
            email: conv.participantEmails[otherId] || ''
          };
        })()
    }));

    return NextResponse.json({
      success: true,
      conversations: formattedConversations
    });
  } catch (error) {
    console.error('Error fetching conversations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch conversations' },
      { status: 500 }
    );
  }
}

// POST - Create a new conversation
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
    const { participantIds, groupName } = await request.json();

    if (!participantIds || !Array.isArray(participantIds) || participantIds.length === 0) {
      return NextResponse.json(
        { error: 'At least one participant is required' },
        { status: 400 }
      );
    }

    // Ensure current user is included
    const allParticipants = Array.from(new Set([userId, ...participantIds]));
    const isGroup = allParticipants.length > 2 || groupName;

    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    // Check if a 1-on-1 conversation already exists
    if (!isGroup && allParticipants.length === 2) {
      const existingConv = await db
        .collection<ChatConversation>('chat_conversations')
        .findOne({
          participants: { $all: allParticipants, $size: 2 },
          isGroup: false
        });

      if (existingConv) {
        return NextResponse.json({
          success: true,
          conversation: {
            id: existingConv._id?.toString(),
            ...existingConv,
            unreadCount: existingConv.unreadCount[userId] || 0
          }
        });
      }
    }

    // Fetch participant details
    const participantObjectIds = allParticipants
      .map((id: string) => {
        try {
          return new ObjectId(id);
        } catch {
          return null;
        }
      })
      .filter((id): id is ObjectId => id !== null);

    const users = await db
      .collection('users')
      .find({
        _id: { $in: participantObjectIds }
      })
      .toArray();

    const participantNames: { [key: string]: string } = {};
    const participantEmails: { [key: string]: string } = {};

    users.forEach((user: { _id?: ObjectId; name?: string; email?: string }) => {
      const userIdStr = user._id?.toString();
      if (userIdStr) {
        participantNames[userIdStr] = user.name || user.email || 'Unknown';
        participantEmails[userIdStr] = user.email || '';
      }
    });

    // Create new conversation
    const newConversation: ChatConversation = {
      participants: allParticipants,
      participantNames,
      participantEmails,
      unreadCount: {},
      isGroup,
      groupName: groupName || undefined,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Initialize unread counts
    allParticipants.forEach((pid: string) => {
      newConversation.unreadCount[pid] = 0;
    });

    const result = await db
      .collection<ChatConversation>('chat_conversations')
      .insertOne(newConversation);

    return NextResponse.json({
      success: true,
      conversation: {
        id: result.insertedId.toString(),
        ...newConversation,
        unreadCount: newConversation.unreadCount[userId] || 0
      }
    });
  } catch (error) {
    console.error('Error creating conversation:', error);
    return NextResponse.json(
      { error: 'Failed to create conversation' },
      { status: 500 }
    );
  }
}

