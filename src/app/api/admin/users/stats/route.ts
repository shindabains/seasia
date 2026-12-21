import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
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

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.user.role !== 'Admin') {
      return NextResponse.json({ error: 'Unauthorized. Only Admin users can view user statistics.' }, { status: 403 });
    }

    const db = await getDatabase();
    const collection = db.collection('users');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Total users
    const totalUsers = await collection.countDocuments({});

    // Active users (users with refreshToken)
    const activeUsers = await collection.countDocuments({ refreshToken: { $exists: true, $ne: null } });

    // Inactive users (users without refreshToken)
    const inactiveUsers = await collection.countDocuments({
      $or: [
        { refreshToken: { $exists: false } },
        { refreshToken: null }
      ]
    });

    // Users by role
    const adminUsers = await collection.countDocuments({ role: 'Admin' });
    const editorUsers = await collection.countDocuments({ role: 'Editor' });
    const authorUsers = await collection.countDocuments({ role: 'Author' });

    // Calculate changes from last month
    const totalUsersLastMonth = await collection.countDocuments({
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalUsersChange = totalUsersLastMonth > 0
      ? (((totalUsers - totalUsersLastMonth) / totalUsersLastMonth) * 100).toFixed(1)
      : '0.0';

    const activeUsersLastMonth = await collection.countDocuments({
      refreshToken: { $exists: true, $ne: null },
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const activeUsersChange = activeUsersLastMonth > 0
      ? (((activeUsers - activeUsersLastMonth) / activeUsersLastMonth) * 100).toFixed(1)
      : '0.0';

    const inactiveUsersLastMonth = await collection.countDocuments({
      $or: [
        { refreshToken: { $exists: false } },
        { refreshToken: null }
      ],
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const inactiveUsersChange = inactiveUsersLastMonth > 0
      ? (((inactiveUsers - inactiveUsersLastMonth) / inactiveUsersLastMonth) * 100).toFixed(1)
      : '0.0';

    const adminUsersLastMonth = await collection.countDocuments({
      role: 'Admin',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const adminUsersChange = adminUsersLastMonth > 0
      ? (((adminUsers - adminUsersLastMonth) / adminUsersLastMonth) * 100).toFixed(1)
      : '0.0';

    const editorUsersLastMonth = await collection.countDocuments({
      role: 'Editor',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const editorUsersChange = editorUsersLastMonth > 0
      ? (((editorUsers - editorUsersLastMonth) / editorUsersLastMonth) * 100).toFixed(1)
      : '0.0';

    const authorUsersLastMonth = await collection.countDocuments({
      role: 'Author',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const authorUsersChange = authorUsersLastMonth > 0
      ? (((authorUsers - authorUsersLastMonth) / authorUsersLastMonth) * 100).toFixed(1)
      : '0.0';

    const stats = {
      totalUsers: {
        value: formatNumber(totalUsers),
        change: totalUsersChange,
        changeType: parseFloat(totalUsersChange) >= 0 ? 'positive' : 'negative'
      },
      activeUsers: {
        value: formatNumber(activeUsers),
        change: activeUsersChange,
        changeType: parseFloat(activeUsersChange) >= 0 ? 'positive' : 'negative'
      },
      inactiveUsers: {
        value: formatNumber(inactiveUsers),
        change: inactiveUsersChange,
        changeType: parseFloat(inactiveUsersChange) >= 0 ? 'positive' : 'negative'
      },
      adminUsers: {
        value: formatNumber(adminUsers),
        change: adminUsersChange,
        changeType: parseFloat(adminUsersChange) >= 0 ? 'positive' : 'negative'
      },
      editorUsers: {
        value: formatNumber(editorUsers),
        change: editorUsersChange,
        changeType: parseFloat(editorUsersChange) >= 0 ? 'positive' : 'negative'
      },
      authorUsers: {
        value: formatNumber(authorUsers),
        change: authorUsersChange,
        changeType: parseFloat(authorUsersChange) >= 0 ? 'positive' : 'negative'
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching user statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user statistics' },
      { status: 500 }
    );
  }
}

