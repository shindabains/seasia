import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { parsePublishDateTime } from '@/lib/utils/publishSchedule';
import type { Filter, Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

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
      const scheduled = await thoughtLeadershipArticlesCollection
        .find(scheduledQuery)
        .project({ _id: 1, publishDate: 1, publishTime: 1 })
        .limit(200)
        .toArray();
      const dueIds = scheduled
        .filter((b) => {
          const publishAt = parsePublishDateTime(b.publishDate, (b as BlogPost).publishTime);
          return publishAt && publishAt.getTime() <= now.getTime();
        })
        .map((b) => b._id)
        .filter(Boolean);
      if (dueIds.length) {
        await thoughtLeadershipArticlesCollection.updateMany(
          { _id: { $in: dueIds } } as Record<string, unknown>,
          { $set: { status: 'Published', updatedAt: now, lastModified: now } }
        );
      }
    } catch {
      // Best-effort only; never block public API.
    }

    // Build query - only published thought leadership for public API
    let query: Record<string, unknown> = { status: 'Published' };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      // Filter by category using tags
      query.tags = { $in: [new RegExp(category, 'i')] };
    }

    if (exclude) {
      // Exclude specific thought leadership by slug
      query.slug = { $ne: exclude };
    }

    // Exclude soft-deleted items
    query = excludeDeleted(query);

    // Build sort
    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const skip = (page - 1) * limit;

    const [thoughtLeadership, total] = await Promise.all([
      thoughtLeadershipArticlesCollection
        .find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .toArray(),
      thoughtLeadershipArticlesCollection.countDocuments(query)
    ]);

    // Convert ObjectIds to strings for JSON serialization
    const thoughtLeadershipWithStringIds = thoughtLeadership.map(item => ({
      ...item,
      _id: item._id?.toString() || '',
      // Add read time calculation (rough estimate: 200 words per minute)
      readTime: Math.max(1, Math.ceil((item.content?.split(' ').length || 0) / 200)),
      // Format date for display
      formattedDate: item.publishDate ?
        new Date(item.publishDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : ''
    }));

    // Guardrail: never expose future-dated items even if marked Published.
    const visibleThoughtLeadership = thoughtLeadershipWithStringIds.filter((item) => {
      const publishAt = parsePublishDateTime(item.publishDate, item.publishTime);
      return !publishAt || publishAt.getTime() <= now.getTime();
    });

    return NextResponse.json({
      thoughtLeadership: visibleThoughtLeadership,
      pagination: {
        page,
        limit,
        total: visibleThoughtLeadership.length < thoughtLeadershipWithStringIds.length ? visibleThoughtLeadership.length : total,
        pages: Math.ceil((visibleThoughtLeadership.length < thoughtLeadershipWithStringIds.length ? visibleThoughtLeadership.length : total) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching public thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to fetch thought leadership' },
      { status: 500 }
    );
  }
}

