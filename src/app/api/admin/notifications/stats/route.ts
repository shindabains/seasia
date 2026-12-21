import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { Notification } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// Helper function to parse time ago string to Date (same as GET endpoint)
function parseTimeAgoToDate(timeString: string): Date {
  const now = new Date();
  if (timeString === 'Just now') return now;
  if (timeString.includes('minutes ago')) {
    const mins = parseInt(timeString);
    return new Date(now.getTime() - (mins * 60 * 1000));
  }
  if (timeString.includes('hours ago')) {
    const hours = parseInt(timeString);
    return new Date(now.getTime() - (hours * 60 * 60 * 1000));
  }
  if (timeString.includes('days ago')) {
    const days = parseInt(timeString);
    return new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
  }
  const parsed = new Date(timeString);
  if (!isNaN(parsed.getTime())) {
    return parsed;
  }
  return now;
}

// Helper function to convert activity to notification (same as GET endpoint)
function activityToNotification(activity: {
  id: string;
  user: string;
  action: string;
  content: string;
  time: string;
  type: string;
  role?: string;
}, userId?: string): Notification {
  let notificationType: Notification['type'] = 'user-activity';
  if (activity.type === 'blog') {
    notificationType = activity.action === 'created' ? 'blog-draft' : 'blog-published';
  } else if (activity.type === 'faq') {
    notificationType = 'user-activity';
  } else if (activity.type === 'user') {
    notificationType = 'user-activity';
  }

  let priority: 'low' | 'medium' | 'high' = 'medium';
  if (activity.action === 'created' && activity.type === 'blog') {
    priority = 'high';
  } else if (activity.type === 'user') {
    priority = 'high';
  }

  const title = `${activity.user} ${activity.action} ${activity.type}`;
  const message = activity.content;

  return {
    _id: `activity_${activity.id}`,
    ...(userId && { userId }),
    type: notificationType,
    title,
    message,
    timestamp: parseTimeAgoToDate(activity.time),
    isRead: false,
    priority,
    category: activity.type,
    relatedId: activity.id,
    metadata: {
      author: activity.user,
      ...(activity.role && { tags: [activity.role] }),
    },
    createdAt: parseTimeAgoToDate(activity.time),
    updatedAt: parseTimeAgoToDate(activity.time),
  };
}

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const notificationsCollection = db.collection<Notification>('notifications');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Build query - get notifications for this user or system-wide notifications
    const query: Record<string, unknown> = {
      $or: [
        { userId: session.user.id },
        { userId: null },
        { userId: { $exists: false } }
      ]
    };

    // Get notifications from database
    const dbNotifications = await notificationsCollection.find(query).toArray();

    // Fetch activities and convert to notifications (same logic as GET endpoint)
    const userRole = session.user?.role;
    const userName = session.user?.name || '';
    const userEmail = session.user?.email || '';
    const isAdmin = userRole === 'Admin';

    // Build query filter for non-admin users
    const blogQuery: Record<string, unknown> = {};
    const faqQuery: Record<string, unknown> = {};

    if (!isAdmin) {
      blogQuery.$or = [
        { author: { $regex: userName, $options: 'i' } },
        { author: { $regex: userEmail, $options: 'i' } }
      ];
      faqQuery.$or = [
        { author: { $regex: userName, $options: 'i' } },
        { author: { $regex: userEmail, $options: 'i' } }
      ];
    }

    // Get recent blog activities
    const blogsCollection = db.collection('blogs');
    const recentBlogs = await blogsCollection
      .find(blogQuery)
      .sort({ updatedAt: -1 })
      .limit(100)
      .project({
        title: 1,
        author: 1,
        status: 1,
        createdAt: 1,
        updatedAt: 1
      })
      .toArray();

    // Get recent FAQ activities
    const faqsCollection = db.collection('faqs');
    const recentFAQs = await faqsCollection
      .find(faqQuery)
      .sort({ updatedAt: -1 })
      .limit(100)
      .project({
        questions: 1,
        category: 1,
        status: 1,
        author: 1,
        createdAt: 1,
        updatedAt: 1
      })
      .toArray();

    // Get recent user activities (only for Admin)
    let recentUsers: Array<{
      _id: unknown;
      name: string;
      email: string;
      role: string;
      createdAt: Date;
    }> = [];
    if (isAdmin) {
      const usersCollection = db.collection('users');
      recentUsers = await usersCollection
        .find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .project({
          name: 1,
          email: 1,
          role: 1,
          createdAt: 1
        })
        .toArray() as Array<{
          _id: unknown;
          name: string;
          email: string;
          role: string;
          createdAt: Date;
        }>;
    }

    // Helper function to format time ago
    const formatTimeAgo = (date: Date): string => {
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} minutes ago`;
      if (diffHours < 24) return `${diffHours} hours ago`;
      if (diffDays < 7) return `${diffDays} days ago`;
      return date.toLocaleDateString();
    };

    // Transform blog activities
    const activities: Array<{
      id: string;
      user: string;
      action: string;
      content: string;
      time: string;
      type: string;
      role?: string;
    }> = [];

    recentBlogs.forEach(blog => {
      const isNew = blog.createdAt.getTime() === blog.updatedAt.getTime();
      const blogId = blog._id?.toString ? blog._id.toString() : String(blog._id);
      activities.push({
        id: `blog_${blogId}`,
        user: blog.author || 'Unknown Author',
        action: isNew ? 'created' : 'updated',
        content: `Blog: "${blog.title}"`,
        time: formatTimeAgo(blog.updatedAt),
        type: 'blog',
      });
    });

    // Transform FAQ activities
    recentFAQs.forEach(faq => {
      const isNew = faq.createdAt.getTime() === faq.updatedAt.getTime();
      const firstQuestion = faq.questions?.[0]?.question || 'FAQ';
      const faqId = faq._id?.toString ? faq._id.toString() : String(faq._id);
      activities.push({
        id: `faq_${faqId}`,
        user: faq.author || 'Unknown Author',
        action: isNew ? 'created' : 'updated',
        content: `FAQ: "${firstQuestion.substring(0, 50)}${firstQuestion.length > 50 ? '...' : ''}"`,
        time: formatTimeAgo(faq.updatedAt),
        type: 'faq',
      });
    });

    // Transform user activities
    recentUsers.forEach(user => {
      const userId = user._id?.toString ? user._id.toString() : String(user._id);
      activities.push({
        id: `user_${userId}`,
        user: user.name,
        action: 'joined',
        content: `User account created`,
        time: formatTimeAgo(user.createdAt),
        type: 'user',
        role: user.role || 'Author',
      });
    });

    // Convert activities to notifications
    const activityNotifications = activities.map(activity =>
      activityToNotification(activity, session.user.id)
    );

    // Merge with existing notifications (same logic as GET endpoint)
    const notificationMap = new Map<string, Notification>();

    // Create a map of DB notifications by relatedId to check read status
    const dbNotificationsByRelatedId = new Map<string, Notification>();
    dbNotifications.forEach(notif => {
      if (notif._id) {
        notificationMap.set(notif._id.toString(), notif);
      }
      // Also index by relatedId to check activity read status
      if (notif.relatedId) {
        const relatedIdStr = typeof notif.relatedId === 'string' ? notif.relatedId : String(notif.relatedId);
        dbNotificationsByRelatedId.set(relatedIdStr, notif);
      }
    });

    // Add activity notifications (they won't overwrite existing ones with same ID)
    activityNotifications.forEach(activityNotif => {
      const key = activityNotif._id?.toString() || `activity_${activityNotif.relatedId}`;
      // Only add if not already exists as a DB notification
      if (!notificationMap.has(key)) {
        // Check if this activity has been marked as read in DB
        if (activityNotif.relatedId) {
          const relatedIdStr = typeof activityNotif.relatedId === 'string' ? activityNotif.relatedId : String(activityNotif.relatedId);
          const dbNotif = dbNotificationsByRelatedId.get(relatedIdStr);
          if (dbNotif && dbNotif.isRead) {
            activityNotif.isRead = true;
          }
        }
        notificationMap.set(key, activityNotif);
      }
    });

    // Convert back to array - this is the merged notifications list
    const allNotifications = Array.from(notificationMap.values());

    // Calculate stats from merged notifications
    const totalNotifications = allNotifications.length;
    const unreadNotifications = allNotifications.filter(n => !n.isRead).length;
    const readNotifications = allNotifications.filter(n => n.isRead).length;

    // Count recent notifications (last 7 days)
    const recentlyCreated = allNotifications.filter(n => {
      const timestamp = n.timestamp instanceof Date ? n.timestamp : new Date(n.timestamp);
      return timestamp >= sevenDaysAgo;
    }).length;

    // Calculate changes from last month (simplified - using DB notifications only for comparison)
    const totalNotificationsLastMonth = await notificationsCollection.countDocuments({
      ...query,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalNotificationsChange = totalNotificationsLastMonth > 0
      ? (((totalNotifications - totalNotificationsLastMonth) / totalNotificationsLastMonth) * 100).toFixed(1)
      : totalNotifications > 0 ? '100.0' : '0.0';

    const unreadNotificationsLastMonth = await notificationsCollection.countDocuments({
      ...query,
      isRead: false,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const unreadNotificationsChange = unreadNotificationsLastMonth > 0
      ? (((unreadNotifications - unreadNotificationsLastMonth) / unreadNotificationsLastMonth) * 100).toFixed(1)
      : unreadNotifications > 0 ? '100.0' : '0.0';

    const readNotificationsLastMonth = await notificationsCollection.countDocuments({
      ...query,
      isRead: true,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const readNotificationsChange = readNotificationsLastMonth > 0
      ? (((readNotifications - readNotificationsLastMonth) / readNotificationsLastMonth) * 100).toFixed(1)
      : readNotifications > 0 ? '100.0' : '0.0';

    const recentlyCreatedLastMonth = await notificationsCollection.countDocuments({
      ...query,
      createdAt: { $gte: new Date(lastMonth.getTime() - 7 * 24 * 60 * 60 * 1000), $lt: new Date(thisMonth.getTime() - 7 * 24 * 60 * 60 * 1000) }
    });
    const recentlyCreatedChange = recentlyCreatedLastMonth > 0
      ? (((recentlyCreated - recentlyCreatedLastMonth) / recentlyCreatedLastMonth) * 100).toFixed(1)
      : recentlyCreated > 0 ? '100.0' : '0.0';

    const stats = {
      totalNotifications: {
        value: formatNumber(totalNotifications),
        change: totalNotificationsChange,
        changeType: parseFloat(totalNotificationsChange) >= 0 ? 'positive' : 'negative'
      },
      unreadNotifications: {
        value: formatNumber(unreadNotifications),
        change: unreadNotificationsChange,
        changeType: parseFloat(unreadNotificationsChange) >= 0 ? 'positive' : 'negative'
      },
      readNotifications: {
        value: formatNumber(readNotifications),
        change: readNotificationsChange,
        changeType: parseFloat(readNotificationsChange) >= 0 ? 'positive' : 'negative'
      },
      recentlyCreated: {
        value: formatNumber(recentlyCreated),
        change: recentlyCreatedChange,
        changeType: parseFloat(recentlyCreatedChange) >= 0 ? 'positive' : 'negative'
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching notification statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notification statistics' },
      { status: 500 }
    );
  }
}

