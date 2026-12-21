import { getDatabase } from '@/lib/db/connection';
import type { PortfolioEntry } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { escapeRegex } from '@/lib/utils/adminListSearch';
import type { Document } from 'mongodb';
import { NextResponse, type NextRequest } from 'next/server';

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

function buildPublicPortfolioSearch(searchRaw: string) {
  const trimmed = searchRaw.trim();
  if (!trimmed) return null;
  const safe = escapeRegex(trimmed);

  return {
    $or: [
      { title: { $regex: safe, $options: 'i' } },
      { description: { $regex: safe, $options: 'i' } },
      { client: { $regex: safe, $options: 'i' } },
      { industry: { $regex: safe, $options: 'i' } },
    ],
  };
}

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<PortfolioEntry>('portfolio_entries');
    const { searchParams } = new URL(request.url);

    const page = Math.max(parseInt(searchParams.get('page') || '1', 10), 1);
    const limit = Math.min(
      Math.max(parseInt(searchParams.get('limit') || '16', 10), 1),
      500,
    );
    const mainCategoryId = searchParams.get('mainCategoryId') || '';
    const subcategoryId = searchParams.get('subcategoryId') || '';
    const search = searchParams.get('search') || '';

    const baseQuery: Record<string, unknown> = {
      status: 'Published',
      $and: [
        {
          $or: [{ isVisible: { $exists: false } }, { isVisible: true }],
        },
      ],
    };

    if (mainCategoryId && mainCategoryId !== 'all') {
      baseQuery.main_category_ids = mainCategoryId;
    }
    if (subcategoryId && subcategoryId !== 'all') {
      baseQuery.subcategory_ids = subcategoryId;
    }

    const portfolioSearch = buildPublicPortfolioSearch(search);
    if (portfolioSearch) {
      (baseQuery.$and as Record<string, unknown>[]).push(portfolioSearch);
    }

    const query = excludeDeleted(baseQuery);
    const [items, mainCats, subCats] = await Promise.all([
      collection.find(query).sort({ createdAt: -1 }).toArray(),
      db.collection('portfolio_maincategory').find(excludeDeleted({})).toArray(),
      db.collection('portfolio_subcategory').find(excludeDeleted({})).toArray(),
    ]);

    const mainLive = new Map(
      mainCats.map((cat) => [cat._id!.toString(), cat.live as boolean | undefined]),
    );
    const subLive = new Map(
      subCats.map((cat) => [cat._id!.toString(), cat.live as boolean | undefined]),
    );

    const visibleItems = items.filter(
      (item) => !isPortfolioDownDueToCategories(item, mainLive, subLive),
    );
    const total = visibleItems.length;
    const start = (page - 1) * limit;
    const pagedItems = visibleItems.slice(start, start + limit);

    const mapped = pagedItems.map((item: PortfolioEntry & Document) => ({
      ...item,
      _id: item._id?.toString() || '',
      id: item.projectId,
    }));

    return NextResponse.json({
      projects: mapped,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching portfolios:', error);
    return NextResponse.json(
      { error: 'Failed to fetch portfolios' },
      { status: 500 },
    );
  }
}
