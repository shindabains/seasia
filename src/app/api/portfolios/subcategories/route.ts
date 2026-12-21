import { getDatabase } from '@/lib/db/connection';
import { PortfolioSubcategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextResponse, type NextRequest } from 'next/server';

/** Public API: list subcategories for portfolio filtering (no auth). Optional mainCategoryId to filter. */
export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<PortfolioSubcategory>('portfolio_subcategory');

    const { searchParams } = new URL(request.url);
    const mainCategoryId = searchParams.get('mainCategoryId') || '';

    const base = mainCategoryId && mainCategoryId !== 'all'
      ? { main_category_id: mainCategoryId }
      : {};
    const query = excludeDeleted({
      ...base,
      $or: [{ live: { $exists: false } }, { live: true }],
    });
    const items = await collection
      .find(query)
      .sort({ title: 1 })
      .toArray();

    const mapped = items.map((item) => ({
      _id: item._id?.toString() || '',
      title: item.title,
      main_category_id: item.main_category_id,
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
