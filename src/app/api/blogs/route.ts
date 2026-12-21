import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { parsePublishDateTime } from '@/lib/utils/publishSchedule';
import type { Filter, Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '13');
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'publishDate';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const exclude = searchParams.get('exclude') || '';
    const now = new Date();

    // Auto-publish due scheduled posts (lazy publish on request)
    try {
      const scheduledQuery = excludeDeleted({ status: 'Scheduled' as const }) as unknown as Filter<BlogPost>;
      const scheduled = await blogsCollection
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
        await blogsCollection.updateMany(
          { _id: { $in: dueIds } } as Record<string, unknown>,
          { $set: { status: 'Published', updatedAt: now, lastModified: now } }
        );
      }
    } catch {
      // Best-effort only; never block public API.
    }

    // Build query - only published blogs for public API (exclude soft-deleted)
    const baseQuery: Record<string, unknown> & {
      $and: Array<Record<string, unknown>>;
    } = {
      status: 'Published',
      // Filter for blog posts only (blogType: 'Post' or missing for legacy blogs)
      $and: [
        {
          $or: [
            { blogType: 'Post' },
            { blogType: { $exists: false } },
            { blogType: null }
          ]
        }
      ]
    };

    if (search) {
      const andConditions = baseQuery.$and as Array<Record<string, unknown>>;
      andConditions.push({
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { content: { $regex: search, $options: 'i' } },
          { tags: { $in: [new RegExp(search, 'i')] } },
          { excerpt: { $regex: search, $options: 'i' } }
        ]
      });
    }

    if (category) {
      // This is a simple category filter - you might want to add a categories field to your blog model
      baseQuery.tags = { $in: [new RegExp(category, 'i')] };
    }

    if (exclude) {
      // Exclude specific blog by slug
      baseQuery.slug = { $ne: exclude };
    }

    // Apply soft delete exclusion - exclude deleted blogs from public view
    const query = excludeDeleted(baseQuery);

    // Build sort
    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const skip = (page - 1) * limit;

    const [blogs, total] = await Promise.all([
      blogsCollection
        .find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .toArray(),
      blogsCollection.countDocuments(query)
    ]);

    // Guardrail: never expose future-dated items even if marked Published.
    const visibleBlogs = blogs.filter((b) => {
      const publishAt = parsePublishDateTime(b.publishDate, b.publishTime);
      return !publishAt || publishAt.getTime() <= now.getTime();
    });

    // Convert ObjectIds to strings for JSON serialization
    const blogsWithStringIds = visibleBlogs.map(blog => ({
      ...blog,
      _id: blog._id?.toString() || '',
      // Add read time calculation (rough estimate: 200 words per minute)
      readTime: Math.max(1, Math.ceil((blog.content?.split(' ').length || 0) / 200)),
      // Format date for display
      formattedDate: blog.publishDate ?
        new Date(blog.publishDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : ''
    }));

    return NextResponse.json({
      blogs: blogsWithStringIds,
      pagination: {
        page,
        limit,
        total: visibleBlogs.length < blogs.length ? visibleBlogs.length : total,
        pages: Math.ceil((visibleBlogs.length < blogs.length ? visibleBlogs.length : total) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching public blogs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}




