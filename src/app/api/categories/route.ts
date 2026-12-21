import { getDatabase } from '@/lib/db/connection';
import { BlogCategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Public API endpoint to fetch active categories for frontend use
 * Returns only active categories, sorted by name
 */
export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'all';

    // Build query - only active categories for public API
    const baseQuery: Record<string, unknown> = { isActive: true };

    if (type !== 'all') {
      baseQuery.type = type;
    }

    // Exclude soft-deleted categories
    const query = excludeDeleted(baseQuery);

    // Fetch all active categories sorted by name
    const categories = await collection
      .find(query)
      .sort({ name: 1 })
      .toArray();

    // Map to return only necessary fields
    const mapped = categories.map(item => ({
      name: item.name,
      slug: item.slug,
      type: item.type,
      _id: item._id?.toString() || ''
    }));

    return NextResponse.json({
      categories: mapped,
      total: mapped.length
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

