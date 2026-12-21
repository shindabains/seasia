import { getDatabase } from '@/lib/db/connection';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import { PortfolioEntry } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { buildAdminPortfolioListSearchOr } from '@/lib/utils/adminListSearch';
import type { Document } from 'mongodb';
import { NextResponse, type NextRequest } from 'next/server';

function isPortfolioDownDueToCategories(
  item: { main_category_ids?: string[]; subcategory_ids?: string[] },
  mainLive: Map<string, boolean | undefined>,
  subLive: Map<string, boolean | undefined>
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

export async function GET(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioEntry>('portfolio_entries');

    const { searchParams } = new URL(request.url);

    // When called with statsOnly, return aggregate stats for dashboard header
    const statsOnly = searchParams.get('statsOnly') === 'true';

    if (statsOnly) {
      const baseQuery = excludeDeleted({});

      const visibleFilter = {
        $or: [{ isVisible: { $exists: false } }, { isVisible: true }],
      };

      const [total, publishedLive, draft, hidden] = await Promise.all([
        collection.countDocuments(baseQuery),
        collection.countDocuments({
          ...baseQuery,
          status: 'Published',
          ...visibleFilter,
        }),
        collection.countDocuments({
          ...baseQuery,
          status: 'Draft',
        }),
        collection.countDocuments({
          ...baseQuery,
          isVisible: false,
        }),
      ]);

      return NextResponse.json({
        stats: {
          total,
          live: publishedLive,
          draft,
          hidden,
        },
      });
    }

    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || 'all';
    const mainCategoryId = searchParams.get('mainCategoryId') || '';
    const subcategoryId = searchParams.get('subcategoryId') || '';

    const baseQuery: Record<string, unknown> = {};

    if (status !== 'all') {
      baseQuery.status = status === 'published' ? 'Published' : 'Draft';
    }

    if (mainCategoryId && mainCategoryId !== 'all') {
      baseQuery.main_category_ids = mainCategoryId;
    }
    if (subcategoryId && subcategoryId !== 'all') {
      baseQuery.subcategory_ids = subcategoryId;
    }

    const portfolioSearch = buildAdminPortfolioListSearchOr(search);
    if (portfolioSearch) {
      Object.assign(baseQuery, portfolioSearch);
    }

    const query = excludeDeleted(baseQuery);

    const siteVisibility = searchParams.get('siteVisibility') || 'all';

    let items: Document[];
    let total: number;

    if (siteVisibility === 'all') {
      const skip = (page - 1) * limit;
      [items, total] = await Promise.all([
        collection
          .find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .toArray(),
        collection.countDocuments(query),
      ]);
    } else {
      const mainCol = db.collection('portfolio_maincategory');
      const subCol = db.collection('portfolio_subcategory');
      const [mainCats, subCats] = await Promise.all([
        mainCol.find(excludeDeleted({})).toArray(),
        subCol.find(excludeDeleted({})).toArray(),
      ]);
      const mainLive = new Map(
        mainCats.map((c) => [c._id!.toString(), c.live as boolean | undefined])
      );
      const subLive = new Map(
        subCats.map((c) => [c._id!.toString(), c.live as boolean | undefined])
      );

      const meta = await collection
        .find(query, {
          projection: { main_category_ids: 1, subcategory_ids: 1, createdAt: 1 },
        })
        .sort({ createdAt: -1 })
        .toArray();

      const visibilityFiltered = meta.filter((m) => {
        const down = isPortfolioDownDueToCategories(
          m as { main_category_ids?: string[]; subcategory_ids?: string[] },
          mainLive,
          subLive
        );
        return siteVisibility === 'down' ? down : !down;
      });

      total = visibilityFiltered.length;
      const skip = (page - 1) * limit;
      const pageMeta = visibilityFiltered.slice(skip, skip + limit);
      const oidList = pageMeta.map((m) => m._id).filter(Boolean);

      if (oidList.length === 0) {
        items = [];
      } else {
        const fullDocs = await collection.find({ _id: { $in: oidList } }).toArray();
        const order = new Map(
          pageMeta.map((m, i) => [m._id!.toString(), i])
        );
        items = fullDocs.sort(
          (a, b) =>
            (order.get(a._id!.toString()) ?? 0) -
            (order.get(b._id!.toString()) ?? 0)
        );
      }
    }

    const mapped = items.map((item) => ({
      ...item,
      _id: item._id?.toString() || '',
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
    console.error('Error fetching admin portfolios:', error);
    return NextResponse.json(
      { error: 'Failed to fetch portfolios' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioEntry>('portfolio_entries');

    const body = (await request.json()) as Partial<PortfolioEntry>;

    if (!body.slug || !body.title || !body.description || !body.image) {
      return NextResponse.json(
        { error: 'slug, title, description, and image are required' },
        { status: 400 }
      );
    }

    const now = new Date();

    const projectId =
      body.projectId && body.projectId > 0
        ? body.projectId
        : Math.floor(Date.now() / 1000);

    const doc: PortfolioEntry = {
      projectId,
      slug: body.slug,
      title: body.title,
      description: body.description,
      category: (body.category as PortfolioEntry['category']) ?? 'web', // keep for backward compat
      main_category_ids: Array.isArray(body.main_category_ids) ? body.main_category_ids : [],
      subcategory_ids: Array.isArray(body.subcategory_ids) ? body.subcategory_ids : [],
      image: body.image,
      // Normalize to an empty array so we never store `undefined`
      screenshots: body.screenshots ?? [],
      client: body.client,
      projectDuration: body.projectDuration,
      overview: body.overview,
      gallery: body.gallery,
      scope: body.scope,
      result: body.result,
      relatedImages: body.relatedImages,
      status: body.status || 'Draft',
      indexed: body.indexed ?? true,
      isVisible: body.isVisible ?? true,
      isDeleted: false,
      deletedAt: null,
      deletedBy: undefined,
      createdAt: now,
      updatedAt: now,
    };

    if (body.industry) {
      doc.industry = body.industry;
    }
    if (body.laptopImage) {
      doc.laptopImage = body.laptopImage;
    }

    const result = await collection.insertOne(doc);

    return NextResponse.json(
      {
        message: 'Portfolio created',
        id: result.insertedId.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating portfolio:', error);
    return NextResponse.json(
      { error: 'Failed to create portfolio' },
      { status: 500 }
    );
  }
}

