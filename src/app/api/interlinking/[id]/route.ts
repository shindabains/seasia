import { getDatabase } from '@/lib/db/connection';
import { InterlinkRule } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDatabase();
    const collection = db.collection<InterlinkRule>('pages_interlinking_data');

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const rule = await collection.findOne({ _id: new ObjectId(id) });
    if (!rule) {
      return NextResponse.json({ error: 'Interlink rule not found' }, { status: 404 });
    }

    return NextResponse.json({
      ...rule,
      _id: rule._id?.toString() || '',
    });
  } catch (error) {
    console.error('Error fetching interlink rule:', error);
    return NextResponse.json({ error: 'Failed to fetch interlink rule' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDatabase();
    const collection = db.collection<InterlinkRule>('pages_interlinking_data');

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const body = await request.json() as Partial<InterlinkRule>;

    const updateData: Partial<InterlinkRule> = {
      updatedAt: new Date(),
    };

    if (body.pagePath !== undefined) {
      updateData.pagePath = body.pagePath.startsWith('/') ? body.pagePath : `/${body.pagePath}`;
    }
    if (body.selectedText !== undefined) updateData.selectedText = body.selectedText.trim();
    if (body.contextBefore !== undefined) updateData.contextBefore = body.contextBefore.trim();
    if (body.contextAfter !== undefined) updateData.contextAfter = body.contextAfter.trim();
    if (body.url !== undefined) updateData.url = body.url.trim();
    if (body.color !== undefined) updateData.color = String(body.color).trim();
    if (body.rel !== undefined) updateData.rel = body.rel; // null = dofollow, 'nofollow' = nofollow
    if (body.isActive !== undefined) updateData.isActive = body.isActive;

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Interlink rule not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Interlink rule updated' });
  } catch (error) {
    console.error('Error updating interlink rule:', error);
    return NextResponse.json({ error: 'Failed to update interlink rule' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDatabase();
    const collection = db.collection<InterlinkRule>('pages_interlinking_data');

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Interlink rule not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Interlink rule deleted' });
  } catch (error) {
    console.error('Error deleting interlink rule:', error);
    return NextResponse.json({ error: 'Failed to delete interlink rule' }, { status: 500 });
  }
}



