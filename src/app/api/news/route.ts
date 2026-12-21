import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import type { Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'publishDate';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const exclude = searchParams.get('exclude') || '';

    // Build query - only published news for public API (exclude soft-deleted)
    const baseQuery: Record<string, unknown> = {
      status: 'Published',
      blogType: 'News' // Filter for news type posts
    };

    if (search) {
      baseQuery.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      // This is a simple category filter - you might want to add a categories field to your news model
      baseQuery.category = { $regex: category, $options: 'i' };
    }

    if (exclude) {
      // Exclude specific news by slug
      baseQuery.slug = { $ne: exclude };
    }

    // Apply soft delete exclusion - exclude deleted news from public view
    const query = excludeDeleted(baseQuery);

    // Build sort
    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const skip = (page - 1) * limit;

    const [news, total] = await Promise.all([
      blogsCollection
        .find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .toArray(),
      blogsCollection.countDocuments(query)
    ]);

    // Convert ObjectIds to strings for JSON serialization
    const newsWithStringIds = news.map(item => ({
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

    return NextResponse.json({
      news: newsWithStringIds,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching public news:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news' },
      { status: 500 }
    );
  }
}