import { getDatabase } from '@/lib/db/connection';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import { PortfolioMainCategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioMainCategory>('portfolio_maincategory');

    const { searchParams } = new URL(request.url);
    const statsOnly = searchParams.get('statsOnly') === 'true';

    if (statsOnly) {
      const total = await collection.countDocuments(excludeDeleted({}));
      return NextResponse.json({ stats: { total } });
    }

    const items = await collection
      .find(excludeDeleted({}))
      .sort({ createdAt: -1 })
      .toArray();

    const mapped = items.map((item) => ({
      ...item,
      _id: item._id?.toString() || '',
    }));

    return NextResponse.json({ items: mapped });
  } catch (error) {
    console.error('Error fetching portfolio main categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch main categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioMainCategory>('portfolio_maincategory');

    const body = (await request.json()) as { title: string; description?: string; live?: boolean };

    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: 'title is required' },
        { status: 400 }
      );
    }

    const now = new Date();
    const doc: PortfolioMainCategory = {
      title: body.title.trim(),
      description: body.description?.trim() ?? '',
      live: body.live !== undefined ? Boolean(body.live) : true,
      isDeleted: false,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    };

    const result = await collection.insertOne(doc);

    return NextResponse.json(
      { message: 'Main category created', id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating main category:', error);
    return NextResponse.json(
      { error: 'Failed to create main category' },
      { status: 500 }
    );
  }
}
