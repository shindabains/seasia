import { getDatabase } from '@/lib/db/connection';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import { PortfolioSubcategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioSubcategory>('portfolio_subcategory');

    const { searchParams } = new URL(request.url);
    const statsOnly = searchParams.get('statsOnly') === 'true';
    const mainCategoryId = searchParams.get('mainCategoryId') || '';

    if (statsOnly) {
      const query = excludeDeleted({});
      const total = await collection.countDocuments(query);
      return NextResponse.json({ stats: { total } });
    }

    const query = excludeDeleted(mainCategoryId ? { main_category_id: mainCategoryId } : {});
    const items = await collection
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    const mapped = items.map((item) => ({
      ...item,
      _id: item._id?.toString() || '',
    }));

    return NextResponse.json({ items: mapped });
  } catch (error) {
    console.error('Error fetching portfolio subcategories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch subcategories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioSubcategory>('portfolio_subcategory');

    const body = (await request.json()) as {
      main_category_id: string;
      title: string;
      description?: string;
      live?: boolean;
    };

    if (!body.main_category_id?.trim() || !body.title?.trim()) {
      return NextResponse.json(
        { error: 'main_category_id and title are required' },
        { status: 400 }
      );
    }

    const now = new Date();
    const doc: PortfolioSubcategory = {
      main_category_id: body.main_category_id.trim(),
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
      { message: 'Subcategory created', id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating subcategory:', error);
    return NextResponse.json(
      { error: 'Failed to create subcategory' },
      { status: 500 }
    );
  }
}
