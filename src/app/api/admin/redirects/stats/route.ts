import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogRedirect } from '@/lib/db/models';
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
      return NextResponse.json({ error: 'Unauthorized. Only Admin users can view redirect statistics.' }, { status: 403 });
    }

    const db = await getDatabase();
    const collection = db.collection<BlogRedirect>('pages_redirects');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Total redirects
    const totalRedirects = await collection.countDocuments({});

    // Active redirects
    const activeRedirects = await collection.countDocuments({ isActive: true });

    // Inactive redirects
    const inactiveRedirects = await collection.countDocuments({ isActive: false });

    // Calculate changes from last month
    const totalRedirectsLastMonth = await collection.countDocuments({
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalRedirectsChange = totalRedirectsLastMonth > 0
      ? (((totalRedirects - totalRedirectsLastMonth) / totalRedirectsLastMonth) * 100).toFixed(1)
      : '0.0';

    const activeRedirectsLastMonth = await collection.countDocuments({
      isActive: true,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const activeRedirectsChange = activeRedirectsLastMonth > 0
      ? (((activeRedirects - activeRedirectsLastMonth) / activeRedirectsLastMonth) * 100).toFixed(1)
      : '0.0';

    const inactiveRedirectsLastMonth = await collection.countDocuments({
      isActive: false,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const inactiveRedirectsChange = inactiveRedirectsLastMonth > 0
      ? (((inactiveRedirects - inactiveRedirectsLastMonth) / inactiveRedirectsLastMonth) * 100).toFixed(1)
      : '0.0';

    // Recently updated (last 7 days)
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentlyUpdated = await collection.countDocuments({
      updatedAt: { $gte: sevenDaysAgo }
    });
    const recentlyUpdatedLastMonth = await collection.countDocuments({
      updatedAt: { $gte: new Date(lastMonth.getTime() - 7 * 24 * 60 * 60 * 1000), $lt: new Date(thisMonth.getTime() - 7 * 24 * 60 * 60 * 1000) }
    });
    const recentlyUpdatedChange = recentlyUpdatedLastMonth > 0
      ? (((recentlyUpdated - recentlyUpdatedLastMonth) / recentlyUpdatedLastMonth) * 100).toFixed(1)
      : '0.0';

    const stats = {
      totalRedirects: {
        value: formatNumber(totalRedirects),
        change: totalRedirectsChange,
        changeType: parseFloat(totalRedirectsChange) >= 0 ? 'positive' : 'negative'
      },
      activeRedirects: {
        value: formatNumber(activeRedirects),
        change: activeRedirectsChange,
        changeType: parseFloat(activeRedirectsChange) >= 0 ? 'positive' : 'negative'
      },
      inactiveRedirects: {
        value: formatNumber(inactiveRedirects),
        change: inactiveRedirectsChange,
        changeType: parseFloat(inactiveRedirectsChange) >= 0 ? 'positive' : 'negative'
      },
      recentlyUpdated: {
        value: formatNumber(recentlyUpdated),
        change: recentlyUpdatedChange,
        changeType: parseFloat(recentlyUpdatedChange) >= 0 ? 'positive' : 'negative'
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching redirect statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch redirect statistics' },
      { status: 500 }
    );
  }
}













