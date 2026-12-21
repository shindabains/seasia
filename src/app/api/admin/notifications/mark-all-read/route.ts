import { createAuditLogServer } from '@/lib/audit-server';
import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { Notification } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// POST - Mark all notifications as read
export async function POST(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const notificationsCollection = db.collection<Notification>('notifications');

    // Mark all notifications for this user as read
    const result = await notificationsCollection.updateMany(
      {
        $or: [
          { userId: session.user.id },
          { userId: null },
          { userId: { $exists: false } }
        ],
        isRead: false,
      },
      {
        $set: {
          isRead: true,
          updatedAt: new Date(),
        },
      }
    );

    // Log audit
    await createAuditLogServer({
      userId: session.user.id!,
      userName: session.user.name || 'Unknown',
      userEmail: session.user.email || 'Unknown',
      action: 'EDIT',
      resourceType: 'SYSTEM',
      resourceId: 'all-notifications',
      resourceName: 'All Notifications',
      details: `Marked all notifications as read (${result.modifiedCount} notifications)`,
      status: 'SUCCESS',
    });

    return NextResponse.json(
      {
        message: 'All notifications marked as read',
        count: result.modifiedCount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    return NextResponse.json(
      { error: 'Failed to mark all notifications as read' },
      { status: 500 }
    );
  }
}

