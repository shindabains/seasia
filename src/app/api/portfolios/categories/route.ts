import { getDatabase } from '@/lib/db/connection';
import { PortfolioMainCategory } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextResponse } from 'next/server';

/** Public API: list main categories for portfolio filtering (no auth) */
export async function GET() {
  try {
    const db = await getDatabase();
    const collection = db.collection<PortfolioMainCategory>('portfolio_maincategory');
    const items = await collection
      .find(excludeDeleted({ $or: [{ live: { $exists: false } }, { live: true }] }))
      .sort({ title: 1 })
      .toArray();
    const mapped = items.map((item) => ({
      _id: item._id?.toString() || '',
      title: item.title,
    }));
    return NextResponse.json({ items: mapped });
  } catch (error) {
    console.error('Error fetching portfolio categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
