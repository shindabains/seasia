import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ServiceMeta } from '@/lib/db/models';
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
      return NextResponse.json({ error: 'Unauthorized. Only Admin users can view service meta statistics.' }, { status: 403 });
    }

    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Total service metas
    const totalServiceMetas = await collection.countDocuments({});

    // Published service metas
    const publishedServiceMetas = await collection.countDocuments({ status: 'Published' });

    // Draft service metas
    const draftServiceMetas = await collection.countDocuments({ status: 'Draft' });

    // Calculate changes from last month
    const totalServiceMetasLastMonth = await collection.countDocuments({
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalServiceMetasChange = totalServiceMetasLastMonth > 0
      ? (((totalServiceMetas - totalServiceMetasLastMonth) / totalServiceMetasLastMonth) * 100).toFixed(1)
      : '0.0';

    const publishedServiceMetasLastMonth = await collection.countDocuments({
      status: 'Published',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const publishedServiceMetasChange = publishedServiceMetasLastMonth > 0
      ? (((publishedServiceMetas - publishedServiceMetasLastMonth) / publishedServiceMetasLastMonth) * 100).toFixed(1)
      : '0.0';

    const draftServiceMetasLastMonth = await collection.countDocuments({
      status: 'Draft',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const draftServiceMetasChange = draftServiceMetasLastMonth > 0
      ? (((draftServiceMetas - draftServiceMetasLastMonth) / draftServiceMetasLastMonth) * 100).toFixed(1)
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
      totalServiceMetas: {
        value: formatNumber(totalServiceMetas),
        change: totalServiceMetasChange,
        changeType: parseFloat(totalServiceMetasChange) >= 0 ? 'positive' : 'negative'
      },
      publishedServiceMetas: {
        value: formatNumber(publishedServiceMetas),
        change: publishedServiceMetasChange,
        changeType: parseFloat(publishedServiceMetasChange) >= 0 ? 'positive' : 'negative'
      },
      draftServiceMetas: {
        value: formatNumber(draftServiceMetas),
        change: draftServiceMetasChange,
        changeType: parseFloat(draftServiceMetasChange) >= 0 ? 'positive' : 'negative'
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
    console.error('Error fetching service meta statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch service meta statistics' },
      { status: 500 }
    );
  }
}

























































