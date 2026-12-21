import { createAuditLogServer } from '@/lib/audit-server';
import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { Notification } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// Helper function to parse time ago string to Date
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

  // Try to parse as date string
  const parsed = new Date(timeString);
  if (!isNaN(parsed.getTime())) {
    return parsed;
  }

  // Default to now if can't parse
  return now;
}

// Helper function to convert activity to notification
function activityToNotification(activity: {
  id: string;
  user: string;
  action: string;
  content: string;
  time: string;
  type: string;
  role?: string;
}, userId?: string): Notification {
  // Map activity type to notification type
  let notificationType: Notification['type'] = 'user-activity';
  if (activity.type === 'blog') {
    notificationType = activity.action === 'created' ? 'blog-draft' : 'blog-published';
  } else if (activity.type === 'faq') {
    notificationType = 'user-activity';
  } else if (activity.type === 'user') {
    notificationType = 'user-activity';
  }

  // Determine priority based on action and type
  let priority: 'low' | 'medium' | 'high' = 'medium';
  if (activity.action === 'created' && activity.type === 'blog') {
    priority = 'high';
  } else if (activity.type === 'user') {
    priority = 'high';
  }

  // Create title and message
  const title = `${activity.user} ${activity.action} ${activity.type}`;
  const message = activity.content;

  return {
    _id: `activity_${activity.id}`, // Use activity ID as notification ID
    ...(userId && { userId }),
    type: notificationType,
    title,
    message,
    timestamp: parseTimeAgoToDate(activity.time),
    isRead: false, // Activities are always unread initially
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

// GET - Fetch notifications
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limitParam = searchParams.get('limit');
    const unreadOnly = searchParams.get('unreadOnly') === 'true';

    // Validate limit parameter
    let limit: number | null = null;
    if (limitParam) {
      const parsedLimit = parseInt(limitParam, 10);
      if (isNaN(parsedLimit) || parsedLimit <= 0) {
        return NextResponse.json(
          { error: 'Invalid limit parameter. Must be a positive integer.' },
          { status: 400 }
        );
      }
      limit = Math.min(parsedLimit, 100); // Cap at 100 to prevent abuse
    }

    const db = await getDatabase();
    const notificationsCollection = db.collection<Notification>('notifications');

    // Build query - get notifications for this user or system-wide notifications
    const query: Record<string, unknown> = {
      $or: [
        { userId: session.user.id },
        { userId: null },
        { userId: { $exists: false } }
      ]
    };

    if (unreadOnly) {
      query.isRead = false;
    }

    let notificationsQuery = notificationsCollection
      .find(query)
      .sort({ timestamp: -1 });

    if (limit) {
      notificationsQuery = notificationsQuery.limit(limit);
    }

    const notifications = await notificationsQuery.toArray();

    // Fetch recent activities directly from database and convert them to notifications
    try {
      const userRole = session.user?.role;
      const userName = session.user?.name || '';
      const userEmail = session.user?.email || '';
      const isAdmin = userRole === 'Admin';
      const activityLimit = limit || 20;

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
        .limit(activityLimit)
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
        .limit(activityLimit)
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
          .limit(Math.min(25, activityLimit))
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
        activities.push({
          id: `blog_${blog._id}`,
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
        activities.push({
          id: `faq_${faq._id}`,
          user: faq.author || 'Unknown Author',
          action: isNew ? 'created' : 'updated',
          content: `FAQ: "${firstQuestion.substring(0, 50)}${firstQuestion.length > 50 ? '...' : ''}"`,
          time: formatTimeAgo(faq.updatedAt),
          type: 'faq',
        });
      });

      // Transform user activities
      recentUsers.forEach(user => {
        activities.push({
          id: `user_${user._id}`,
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

      // Merge with existing notifications
      // Create a map to avoid duplicates (by relatedId)
      const notificationMap = new Map<string, Notification>();

      // Add existing notifications first
      notifications.forEach(notif => {
        if (notif._id) {
          notificationMap.set(notif._id.toString(), notif);
        }
      });

      // Add activity notifications (they won't overwrite existing ones with same ID)
      activityNotifications.forEach(activityNotif => {
        const key = activityNotif._id?.toString() || `activity_${activityNotif.relatedId}`;
        // Only add if not already exists
        if (!notificationMap.has(key)) {
          notificationMap.set(key, activityNotif);
        }
      });

      // Convert back to array and sort by timestamp
      const mergedNotifications = Array.from(notificationMap.values()).sort((a, b) => {
        const timeA = a.timestamp instanceof Date ? a.timestamp.getTime() : new Date(a.timestamp).getTime();
        const timeB = b.timestamp instanceof Date ? b.timestamp.getTime() : new Date(b.timestamp).getTime();
        return timeB - timeA; // Most recent first
      });

      // Apply limit if specified
      const finalNotifications = limit
        ? mergedNotifications.slice(0, limit)
        : mergedNotifications;

      return NextResponse.json(finalNotifications, { status: 200 });
    } catch (activityError) {
      // If fetching activities fails, just return existing notifications
      console.error('Error fetching activities for notifications:', activityError);
    }

    // Don't log audit for automatic polling - only log significant actions
    // (Audit logs are created when marking as read, deleting, etc.)

    return NextResponse.json(notifications, { status: 200 });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}

// POST - Create a new notification
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Only admins and editors can create notifications
    if (!['Admin', 'Editor'].includes(session.user.role || '')) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const {
      userId,
      type,
      title,
      message,
      priority,
      category,
      relatedId,
      metadata,
    } = body;

    // Validate required fields
    if (!type || !title || !message || !priority || !category) {
      return NextResponse.json(
        {
          error: 'Missing required fields',
          required: ['type', 'title', 'message', 'priority', 'category']
        },
        { status: 400 }
      );
    }

    // Validate type
    const validTypes = ['blog-scheduled', 'blog-published', 'blog-draft', 'system', 'user-activity'];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        {
          error: 'Invalid notification type',
          validTypes
        },
        { status: 400 }
      );
    }

    // Validate priority
    const validPriorities = ['low', 'medium', 'high'];
    if (!validPriorities.includes(priority)) {
      return NextResponse.json(
        {
          error: 'Invalid priority',
          validPriorities
        },
        { status: 400 }
      );
    }

    // Validate title and message length
    if (title.length > 200 || message.length > 1000) {
      return NextResponse.json(
        { error: 'Title must be ≤200 chars and message must be ≤1000 chars' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const notificationsCollection = db.collection<Notification>('notifications');

    const newNotification: Notification = {
      ...(userId && { userId }),
      type,
      title: title.trim(),
      message: message.trim(),
      timestamp: new Date(),
      isRead: false,
      priority,
      category: category.trim(),
      ...(relatedId && { relatedId }),
      ...(metadata && { metadata }),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await notificationsCollection.insertOne(newNotification);

    // Log audit
    await createAuditLogServer({
      userId: session.user.id!,
      userName: session.user.name || 'Unknown',
      userEmail: session.user.email || 'Unknown',
      action: 'CREATE',
      resourceType: 'SYSTEM',
      resourceId: result.insertedId.toString(),
      resourceName: title,
      details: `Created notification: ${title}`,
      status: 'SUCCESS',
    });

    return NextResponse.json(
      { ...newNotification, _id: result.insertedId },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating notification:', error);
    return NextResponse.json(
      { error: 'Failed to create notification' },
      { status: 500 }
    );
  }
}

