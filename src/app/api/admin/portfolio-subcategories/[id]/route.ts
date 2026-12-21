import { getDatabase } from '@/lib/db/connection';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import { PortfolioSubcategory } from '@/lib/db/models';
import { excludeDeleted, softDelete } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioSubcategory>('portfolio_subcategory');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const item = await collection.findOne(excludeDeleted({ _id: new ObjectId(id) }));
    if (!item) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json({
      item: { ...item, _id: item._id?.toString() || '' },
    });
  } catch (error) {
    console.error('Error fetching subcategory:', error);
    return NextResponse.json(
      { error: 'Failed to fetch subcategory' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioSubcategory>('portfolio_subcategory');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const body = (await request.json()) as {
      main_category_id?: string;
      title?: string;
      description?: string;
      live?: boolean;
    };

    const update: Record<string, unknown> = {
      updatedAt: new Date(),
    };
    if (body.main_category_id !== undefined) update.main_category_id = body.main_category_id.trim();
    if (body.title !== undefined) update.title = body.title.trim();
    if (body.description !== undefined) update.description = body.description?.trim() ?? '';
    if (body.live !== undefined) update.live = Boolean(body.live);

    const result = await collection.updateOne(
      excludeDeleted({ _id: new ObjectId(id) }),
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Subcategory updated' });
  } catch (error) {
    console.error('Error updating subcategory:', error);
    return NextResponse.json(
      { error: 'Failed to update subcategory' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioSubcategory>('portfolio_subcategory');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const objectId = new ObjectId(id);
    const existing = await collection.findOne({ _id: objectId });
    if (!existing) {
      return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });
    }
    if (existing.isDeleted) {
      return NextResponse.json(
        { error: 'Subcategory is already deleted' },
        { status: 400 }
      );
    }

    let deletedBy: string | undefined;
    try {
      const { getServerSession } = await import('next-auth');
      const { authOptions } = await import('@/lib/auth/config');
      const session = await getServerSession(authOptions);
      deletedBy = session?.user?.id;
    } catch {
      // ignore
    }

    const result = await softDelete(collection, objectId, deletedBy);
    if (!result.matchedCount) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Subcategory deleted', id });
  } catch (error) {
    console.error('Error deleting subcategory:', error);
    return NextResponse.json(
      { error: 'Failed to delete subcategory' },
      { status: 500 }
    );
  }
}
