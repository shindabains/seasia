import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { parsePublishDateTime } from '@/lib/utils/publishSchedule';
import type { Filter, Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'publishDate';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const exclude = searchParams.get('exclude') || '';
    const now = new Date();

    // Auto-publish due scheduled posts (lazy publish on request)
    try {
      const scheduledQuery = excludeDeleted({ status: 'Scheduled' as const }) as unknown as Filter<BlogPost>;
      const [schedNews, schedPr] = await Promise.all([
        newsArticlesCollection.find(scheduledQuery).project({ _id: 1, publishDate: 1, publishTime: 1 }).limit(200).toArray(),
        pressReleaseArticlesCollection.find(scheduledQuery).project({ _id: 1, publishDate: 1, publishTime: 1 }).limit(200).toArray(),
      ]);
      const allScheduled = [...schedNews, ...schedPr];
      const dueIds = allScheduled
        .filter((b) => {
          const publishAt = parsePublishDateTime(b.publishDate, (b as BlogPost).publishTime);
          return publishAt && publishAt.getTime() <= now.getTime();
        })
        .map((b) => b._id)
        .filter(Boolean);
      if (dueIds.length) {
        await Promise.all([
          newsArticlesCollection.updateMany(
            { _id: { $in: dueIds } } as Record<string, unknown>,
            { $set: { status: 'Published', updatedAt: now, lastModified: now } }
          ),
          pressReleaseArticlesCollection.updateMany(
            { _id: { $in: dueIds } } as Record<string, unknown>,
            { $set: { status: 'Published', updatedAt: now, lastModified: now } }
          ),
        ]);
      }
    } catch {
      // Best-effort only; never block public API.
    }

    // Build query - only published news-pr for public API (exclude soft-deleted)
    const baseQuery: Record<string, unknown> = { status: 'Published' };

    if (search) {
      baseQuery.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      // This is a simple category filter - you might want to add a categories field to your news-pr model
      baseQuery.tags = { $in: [new RegExp(category, 'i')] };
    }

    if (exclude) {
      // Exclude specific news-pr by slug
      baseQuery.slug = { $ne: exclude };
    }

    // Apply soft delete exclusion - exclude deleted news-pr from public view
    const query = excludeDeleted(baseQuery);

    // Build sort
    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    // Fetch from both collections
    const [newsArticlesItems, pressReleaseItems, newsArticlesTotal, pressReleaseTotal] = await Promise.all([
      newsArticlesCollection.find(query).sort(sort).toArray(),
      pressReleaseArticlesCollection.find(query).sort(sort).toArray(),
      newsArticlesCollection.countDocuments(query),
      pressReleaseArticlesCollection.countDocuments(query)
    ]);

    // Combine results and add postType
    const allItems = [
      ...newsArticlesItems.map(item => ({ ...item, postType: 'News' as const })),
      ...pressReleaseItems.map(item => ({ ...item, postType: 'Press Release' as const }))
    ];

    // Sort combined results
    const sortedItems = allItems.sort((a, b) => {
      const aValue = a[sortBy as keyof BlogPost];
      const bValue = b[sortBy as keyof BlogPost];

      // Handle undefined/null values
      if (aValue === undefined || aValue === null) {
        return sortOrder === 'desc' ? 1 : -1;
      }
      if (bValue === undefined || bValue === null) {
        return sortOrder === 'desc' ? -1 : 1;
      }

      // Handle Date objects
      if (aValue instanceof Date && bValue instanceof Date) {
        return sortOrder === 'desc'
          ? bValue.getTime() - aValue.getTime()
          : aValue.getTime() - bValue.getTime();
      }

      // Handle numeric comparison
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortOrder === 'desc' ? bValue - aValue : aValue - bValue;
      }

      // String comparison (for all other types)
      const aComparable = String(aValue);
      const bComparable = String(bValue);
      const comparison = aComparable.localeCompare(bComparable, undefined, {
        numeric: true,
        sensitivity: 'base'
      });

      return sortOrder === 'desc' ? -comparison : comparison;
    });

    // Apply pagination
    const skip = (page - 1) * limit;
    const paginatedItems = sortedItems.slice(skip, skip + limit);
    const total = newsArticlesTotal + pressReleaseTotal;

    // Convert ObjectIds to strings for JSON serialization
    const newsPrWithStringIds = paginatedItems.map(item => ({
      ...item,
      _id: item._id?.toString() || '',
      readTime: Math.max(1, Math.ceil((item.content?.split(' ').length || 0) / 200)),
      formattedDate: item.publishDate || '',
      postType: item.postType || 'News'
    }));

    // Guardrail: never expose future-dated items even if marked Published.
    const visibleNewsPr = newsPrWithStringIds.filter((item) => {
      const publishAt = parsePublishDateTime(item.publishDate, item.publishTime);
      return !publishAt || publishAt.getTime() <= now.getTime();
    });

    return NextResponse.json({
      newsPr: visibleNewsPr,
      pagination: {
        page,
        limit,
        total: visibleNewsPr.length < newsPrWithStringIds.length ? visibleNewsPr.length : total,
        pages: Math.ceil((visibleNewsPr.length < newsPrWithStringIds.length ? visibleNewsPr.length : total) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching public news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news & PR' },
      { status: 500 }
    );
  }
}

