import { getDatabase } from '@/lib/db/connection';
import { PortfolioEntry } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { createSlugQuery } from '@/lib/utils/slug-modify';
import type { Filter } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

function isPortfolioDownDueToCategories(
  item: { main_category_ids?: string[]; subcategory_ids?: string[] },
  mainLive: Map<string, boolean | undefined>,
  subLive: Map<string, boolean | undefined>,
): boolean {
  const mainIds = item.main_category_ids ?? [];
  const subIds = item.subcategory_ids ?? [];
  const hasMain = mainIds.length > 0;
  const hasSub = subIds.length > 0;
  const allMainDown =
    !hasMain || mainIds.every((id) => mainLive.get(id) === false);
  const allSubDown =
    !hasSub || subIds.every((id) => subLive.get(id) === false);

  return (hasMain && allMainDown) || (hasSub && allSubDown);
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<PortfolioEntry>('portfolio_entries');
    const { id } = await params;

    // Public detail only exposes published, visible, non-deleted entries.
    // Use case-insensitive slug matching and also support numeric projectId lookup.
    const slugQuery = createSlugQuery(id);

    const orConditions: Record<string, unknown>[] = [slugQuery];
    const numericId = Number(id);
    if (!Number.isNaN(numericId)) {
      orConditions.push({ projectId: numericId });
    }

    const query = excludeDeleted({
      status: 'Published',
      isVisible: { $ne: false },
      $or: orConditions,
    }) as Filter<PortfolioEntry>;

    const item = await collection.findOne(query);
    if (!item) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const [mainCats, subCats] = await Promise.all([
      db.collection('portfolio_maincategory').find(excludeDeleted({})).toArray(),
      db.collection('portfolio_subcategory').find(excludeDeleted({})).toArray(),
    ]);
    const mainLive = new Map(
      mainCats.map((cat) => [cat._id!.toString(), cat.live as boolean | undefined]),
    );
    const subLive = new Map(
      subCats.map((cat) => [cat._id!.toString(), cat.live as boolean | undefined]),
    );

    if (isPortfolioDownDueToCategories(item, mainLive, subLive)) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json({
      project: {
        ...item,
        _id: item._id?.toString() || '',
      },
    });
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return NextResponse.json(
      { error: 'Failed to fetch portfolio' },
      { status: 500 }
    );
  }
}

