import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const userRole = session.user?.role;
    const userName = session.user?.name || '';
    const userEmail = session.user?.email || '';

    // For Editor and Author, only show their own activities
    // For Admin, show all activities
    const isAdmin = userRole === 'Admin';

    // Read query params
    const { searchParams } = new URL(request.url)
    const limitParam = searchParams.get('limit')
    // Support limit=all or numeric limit, capped to 200
    let resultLimit = 10
    if (limitParam === 'all') {
      resultLimit = 200
    } else if (limitParam && !Number.isNaN(Number.parseInt(limitParam))) {
      const parsed = Number.parseInt(limitParam)
      resultLimit = Math.min(200, Math.max(1, parsed))
    }

    // Get recent activities from multiple collections
    const activities: Array<{
      id: string;
      user: string;
      action: string;
      content: string;
      time: string;
      type: string;
      icon: string;
      color: string;
      bgColor: string;
      role?: string;
    }> = [];

    // Build query filter for non-admin users
    const blogQuery: Record<string, unknown> = {};
    const faqQuery: Record<string, unknown> = {};

    if (!isAdmin) {
      // Filter by author name or email for Editor/Author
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
      .limit(resultLimit)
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
      .limit(resultLimit)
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
      lastLogin?: Date;
    }> = [];

    if (isAdmin) {
      const usersCollection = db.collection('users');
      recentUsers = await usersCollection
        .find({})
        .sort({ createdAt: -1 })
        .limit(Math.min(25, resultLimit))
        .project({
          name: 1,
          email: 1,
          role: 1,
          createdAt: 1,
          lastLogin: 1
        })
        .toArray() as Array<{
          _id: unknown;
          name: string;
          email: string;
          role: string;
          createdAt: Date;
          lastLogin?: Date;
        }>;
    }

    // Resolve actor roles for blog/faq authors
    const authorNames = Array.from(new Set([
      ...recentBlogs.map(b => (b.author || '').toString().trim()).filter(Boolean),
      ...recentFAQs.map(f => (f.author || '').toString().trim()).filter(Boolean),
    ]))

    const authorRoleMap = new Map<string, string>()
    if (authorNames.length > 0) {
      const usersCollection = db.collection('users')
      const nameRegexOr = authorNames.map(n => ({ name: { $regex: `^${escapeRegex(n)}$`, $options: 'i' } }))
      const matchedUsers = await usersCollection
        .find({ $or: nameRegexOr })
        .project({ name: 1, role: 1 })
        .toArray() as Array<{ name: string; role: string }>
      matchedUsers.forEach(u => {
        if (u?.name) authorRoleMap.set(u.name.toLowerCase(), u.role || 'Author')
      })
    }

    // Transform blog activities
    recentBlogs.forEach(blog => {
      const isNew = blog.createdAt.getTime() === blog.updatedAt.getTime();
      const actorRole = (blog.author ? authorRoleMap.get(String(blog.author).toLowerCase()) : undefined) || 'Author'
      activities.push({
        id: `blog_${blog._id}`,
        user: blog.author || 'Unknown Author',
        action: isNew ? 'created' : 'updated',
        content: `Blog: "${blog.title}"`,
        time: formatTimeAgo(blog.updatedAt),
        type: 'blog',
        icon: isNew ? 'Plus' : 'Pencil',
        color: isNew ? 'text-blue-600' : 'text-yellow-600',
        bgColor: isNew ? 'bg-blue-100' : 'bg-yellow-100',
        role: actorRole
      });
    });

    // Transform FAQ activities
    recentFAQs.forEach(faq => {
      const isNew = faq.createdAt.getTime() === faq.updatedAt.getTime();
      const firstQuestion = faq.questions?.[0]?.question || 'FAQ';
      const actorRole = (faq.author ? authorRoleMap.get(String(faq.author).toLowerCase()) : undefined) || 'Author'
      activities.push({
        id: `faq_${faq._id}`,
        user: faq.author || 'Unknown Author',
        action: isNew ? 'created' : 'updated',
        content: `FAQ: "${firstQuestion.substring(0, 50)}${firstQuestion.length > 50 ? '...' : ''}"`,
        time: formatTimeAgo(faq.updatedAt),
        type: 'faq',
        icon: isNew ? 'Plus' : 'Pencil',
        color: isNew ? 'text-green-600' : 'text-yellow-600',
        bgColor: isNew ? 'bg-green-100' : 'bg-yellow-100',
        role: actorRole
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
        icon: 'UserPlus',
        color: 'text-purple-600',
        bgColor: 'bg-purple-100',
        role: user.role || 'Author'
      });
    });

    // Sort all activities by time (most recent first)
    activities.sort((a, b) => {
      const timeA = parseTimeAgo(a.time);
      const timeB = parseTimeAgo(b.time);
      // Descending order so newest entries appear first
      return timeB - timeA;
    });

    // Return most recent activities according to requested limit
    const recentActivities = activities.slice(0, resultLimit);

    return NextResponse.json({
      success: true,
      activities: recentActivities
    });

  } catch (error) {
    console.error('Error fetching recent activities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recent activities' },
      { status: 500 }
    );
  }
}

function formatTimeAgo(date: Date): string {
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
}

function parseTimeAgo(timeString: string): number {
  // Convert time ago string back to timestamp for sorting
  const now = new Date().getTime();

  if (timeString === 'Just now') return now;
  if (timeString.includes('minutes ago')) {
    const mins = parseInt(timeString);
    return now - (mins * 60 * 1000);
  }
  if (timeString.includes('hours ago')) {
    const hours = parseInt(timeString);
    return now - (hours * 60 * 60 * 1000);
  }
  if (timeString.includes('days ago')) {
    const days = parseInt(timeString);
    return now - (days * 24 * 60 * 60 * 1000);
  }

  // For older dates, return a very old timestamp
  return 0;
}

// Escape regex special characters in a string for safe usage
function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}



