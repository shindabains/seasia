import { getDatabase } from '@/lib/db/connection';
import { BlogCategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import type { Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || 'all';
    const type = searchParams.get('type') || 'all';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    const baseQuery: Record<string, unknown> = {};
    if (search) {
      baseQuery.$or = [
        { name: { $regex: search, $options: 'i' } },
        { slug: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (status !== 'all') {
      baseQuery.isActive = status === 'active';
    }
    if (type !== 'all') {
      baseQuery.type = type;
    }

    // Exclude soft-deleted categories
    const query = excludeDeleted(baseQuery);

    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      collection.find(query).sort(sort).skip(skip).limit(limit).toArray(),
      collection.countDocuments(query)
    ]);

    const mapped = items.map(item => ({ ...item, _id: item._id?.toString() || '' }));

    return NextResponse.json({
      categories: mapped,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

function slugify(input: string) {
  return input
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');

    const body = await request.json();
    const { name, slug, description = '', type, isActive = true } = body as Partial<BlogCategory>;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const finalSlug = (slug && slug.length > 0) ? slug : slugify(name);

    const exists = await collection.findOne({ $or: [{ name }, { slug: finalSlug }] });
    if (exists) {
      return NextResponse.json({ error: 'Category with same name or slug exists' }, { status: 400 });
    }

    const now = new Date();
    const doc: BlogCategory = {
      name,
      slug: finalSlug,
      description,
      ...(type ? { type } : {}),
      isActive,
      isDeleted: false, // Explicitly set for consistency
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    };

    const result = await collection.insertOne(doc);

    return NextResponse.json({ message: 'Category created', id: result.insertedId.toString() }, { status: 201 });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}


