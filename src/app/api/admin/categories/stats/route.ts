import { getDatabase } from '@/lib/db/connection';
import { BlogCategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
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
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Base query excluding soft-deleted categories
    const baseQuery = excludeDeleted({}) as Record<string, unknown>;

    // Total categories (excluding deleted)
    const totalCategories = await collection.countDocuments(baseQuery);

    // Active categories (excluding deleted)
    const activeQuery = excludeDeleted({ isActive: true }) as Record<string, unknown>;
    const activeCategories = await collection.countDocuments(activeQuery);

    // Inactive categories (excluding deleted)
    const inactiveQuery = excludeDeleted({ isActive: false }) as Record<string, unknown>;
    const inactiveCategories = await collection.countDocuments(inactiveQuery);

    // Categories by type (excluding deleted)
    const newsQuery = excludeDeleted({ type: 'news' }) as Record<string, unknown>;
    const newsCategories = await collection.countDocuments(newsQuery);

    const blogsQuery = excludeDeleted({ type: 'blogs' }) as Record<string, unknown>;
    const blogsCategories = await collection.countDocuments(blogsQuery);

    const thoughtLeadershipQuery = excludeDeleted({ type: 'thought & leadership' }) as Record<string, unknown>;
    const thoughtLeadershipCategories = await collection.countDocuments(thoughtLeadershipQuery);

    // Calculate changes from last month (excluding deleted)
    const totalCategoriesLastMonthQuery = excludeDeleted({
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) as Record<string, unknown>;
    const totalCategoriesLastMonth = await collection.countDocuments(totalCategoriesLastMonthQuery);
    const totalCategoriesChange = totalCategoriesLastMonth > 0
      ? (((totalCategories - totalCategoriesLastMonth) / totalCategoriesLastMonth) * 100).toFixed(1)
      : '0.0';

    const activeCategoriesLastMonthQuery = excludeDeleted({
      isActive: true,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) as Record<string, unknown>;
    const activeCategoriesLastMonth = await collection.countDocuments(activeCategoriesLastMonthQuery);
    const activeCategoriesChange = activeCategoriesLastMonth > 0
      ? (((activeCategories - activeCategoriesLastMonth) / activeCategoriesLastMonth) * 100).toFixed(1)
      : '0.0';

    const inactiveCategoriesLastMonthQuery = excludeDeleted({
      isActive: false,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) as Record<string, unknown>;
    const inactiveCategoriesLastMonth = await collection.countDocuments(inactiveCategoriesLastMonthQuery);
    const inactiveCategoriesChange = inactiveCategoriesLastMonth > 0
      ? (((inactiveCategories - inactiveCategoriesLastMonth) / inactiveCategoriesLastMonth) * 100).toFixed(1)
      : '0.0';

    const newsCategoriesLastMonthQuery = excludeDeleted({
      type: 'news',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) as Record<string, unknown>;
    const newsCategoriesLastMonth = await collection.countDocuments(newsCategoriesLastMonthQuery);
    const newsCategoriesChange = newsCategoriesLastMonth > 0
      ? (((newsCategories - newsCategoriesLastMonth) / newsCategoriesLastMonth) * 100).toFixed(1)
      : '0.0';

    const blogsCategoriesLastMonthQuery = excludeDeleted({
      type: 'blogs',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) as Record<string, unknown>;
    const blogsCategoriesLastMonth = await collection.countDocuments(blogsCategoriesLastMonthQuery);
    const blogsCategoriesChange = blogsCategoriesLastMonth > 0
      ? (((blogsCategories - blogsCategoriesLastMonth) / blogsCategoriesLastMonth) * 100).toFixed(1)
      : '0.0';

    const thoughtLeadershipCategoriesLastMonthQuery = excludeDeleted({
      type: 'thought & leadership',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) as Record<string, unknown>;
    const thoughtLeadershipCategoriesLastMonth = await collection.countDocuments(thoughtLeadershipCategoriesLastMonthQuery);
    const thoughtLeadershipCategoriesChange = thoughtLeadershipCategoriesLastMonth > 0
      ? (((thoughtLeadershipCategories - thoughtLeadershipCategoriesLastMonth) / thoughtLeadershipCategoriesLastMonth) * 100).toFixed(1)
      : '0.0';

    const stats = {
      totalCategories: {
        value: formatNumber(totalCategories),
        change: totalCategoriesChange,
        changeType: parseFloat(totalCategoriesChange) >= 0 ? 'positive' : 'negative'
      },
      activeCategories: {
        value: formatNumber(activeCategories),
        change: activeCategoriesChange,
        changeType: parseFloat(activeCategoriesChange) >= 0 ? 'positive' : 'negative'
      },
      inactiveCategories: {
        value: formatNumber(inactiveCategories),
        change: inactiveCategoriesChange,
        changeType: parseFloat(inactiveCategoriesChange) >= 0 ? 'positive' : 'negative'
      },
      newsCategories: {
        value: formatNumber(newsCategories),
        change: newsCategoriesChange,
        changeType: parseFloat(newsCategoriesChange) >= 0 ? 'positive' : 'negative'
      },
      blogsCategories: {
        value: formatNumber(blogsCategories),
        change: blogsCategoriesChange,
        changeType: parseFloat(blogsCategoriesChange) >= 0 ? 'positive' : 'negative'
      },
      thoughtLeadershipCategories: {
        value: formatNumber(thoughtLeadershipCategories),
        change: thoughtLeadershipCategoriesChange,
        changeType: parseFloat(thoughtLeadershipCategoriesChange) >= 0 ? 'positive' : 'negative'
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching category statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch category statistics' },
      { status: 500 }
    );
  }
}

