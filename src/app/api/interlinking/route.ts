import { getDatabase } from '@/lib/db/connection';
import { InterlinkRule } from '@/lib/db/models';
import type { Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<InterlinkRule>('pages_interlinking_data');

    const { searchParams } = new URL(request.url);
    const pagePath = searchParams.get('path');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || 'all';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    const query: Record<string, unknown> = {};

    // Filter by page path if provided
    if (pagePath) {
      query.pagePath = pagePath;
    }

    // Search filter
    if (search) {
      query.$or = [
        { pagePath: { $regex: search, $options: 'i' } },
        { selectedText: { $regex: search, $options: 'i' } },
        { url: { $regex: search, $options: 'i' } },
      ];
    }

    // Status filter
    if (status !== 'all') {
      query.isActive = status === 'active';
    }

    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      collection.find(query).sort(sort).skip(skip).limit(limit).toArray(),
      collection.countDocuments(query),
    ]);

    const mapped = items.map(item => ({
      ...item,
      _id: item._id?.toString() || '',
    }));

    // If pagePath is provided, return only active rules for that page (for frontend injection)
    if (pagePath) {
      const activeRules = mapped.filter(rule => rule.isActive);
      return NextResponse.json(
        { rules: activeRules },
        {
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate',
            'Pragma': 'no-cache',
          },
        }
      );
    }

    return NextResponse.json({
      rules: mapped,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('Error fetching interlink rules:', error);
    return NextResponse.json({ error: 'Failed to fetch interlink rules' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<InterlinkRule>('pages_interlinking_data');

    const body = await request.json() as Partial<InterlinkRule>;

    if (!body.pagePath) {
      return NextResponse.json({ error: 'Page path is required' }, { status: 400 });
    }
    if (!body.selectedText || !body.selectedText.trim()) {
      return NextResponse.json({ error: 'Selected text is required' }, { status: 400 });
    }
    if (!body.url || !body.url.trim()) {
      return NextResponse.json({ error: 'Target URL is required' }, { status: 400 });
    }

    // Normalize page path
    const normalizedPagePath = body.pagePath.startsWith('/') ? body.pagePath : `/${body.pagePath}`;

    const now = new Date();
    const doc: InterlinkRule = {
      pagePath: normalizedPagePath,
      selectedText: body.selectedText.trim(),
      contextBefore: body.contextBefore?.trim() || '',
      contextAfter: body.contextAfter?.trim() || '',
      url: body.url.trim(),
      color: (body.color && String(body.color).trim()) ? String(body.color).trim() : '#2563eb',
      rel: body.rel ?? null, // null = dofollow, 'nofollow' = nofollow
      isActive: body.isActive ?? true,
      createdAt: now,
      updatedAt: now,
      ...(body.createdBy && { createdBy: body.createdBy }),
    };

    const result = await collection.insertOne(doc);
    return NextResponse.json(
      { message: 'Interlink rule created', id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating interlink rule:', error);
    return NextResponse.json({ error: 'Failed to create interlink rule' }, { status: 500 });
  }
}



