import { getDatabase } from '@/lib/db/connection';
import { requirePortfolioAdminSession } from '@/lib/auth/portfolioAdminAuth';
import { PortfolioEntry } from '@/lib/db/models';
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
    const collection = db.collection<PortfolioEntry>('portfolio_entries');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const query = excludeDeleted({ _id: new ObjectId(id) });
    const item = await collection.findOne(query);
    if (!item) {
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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requirePortfolioAdminSession();
    if (auth.response) return auth.response;

    const db = await getDatabase();
    const collection = db.collection<PortfolioEntry>('portfolio_entries');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const body = (await request.json()) as Partial<PortfolioEntry>;

    const update: Record<string, unknown> = {
      ...body,
      updatedAt: new Date(),
    };
    if (Array.isArray(body.main_category_ids)) {
      update.main_category_ids = body.main_category_ids;
    }
    if (Array.isArray(body.subcategory_ids)) {
      update.subcategory_ids = body.subcategory_ids;
    }

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Portfolio updated' });
  } catch (error) {
    console.error('Error updating portfolio:', error);
    return NextResponse.json(
      { error: 'Failed to update portfolio' },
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
    const collection = db.collection<PortfolioEntry>('portfolio_entries');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const objectId = new ObjectId(id);

    const existing = await collection.findOne({ _id: objectId });
    if (!existing) {
      return NextResponse.json({ error: 'Portfolio not found' }, { status: 404 });
    }

    if (existing.isDeleted) {
      return NextResponse.json(
        { error: 'Portfolio is already deleted' },
        { status: 400 }
      );
    }

    const deletedBy = auth.session?.user?.id;

    const result = await softDelete(collection, objectId, deletedBy);

    if (!result.matchedCount) {
      return NextResponse.json({ error: 'Portfolio not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Portfolio moved to trash',
      id,
    });
  } catch (error) {
    console.error('Error deleting portfolio:', error);
    return NextResponse.json(
      { error: 'Failed to delete portfolio' },
      { status: 500 }
    );
  }
}

