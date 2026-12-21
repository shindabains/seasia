import {  NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/connection';
import { ServiceMeta } from '@/lib/db/models';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  try {
    const { slug } = await context.params;
    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');
    const slugArray = slug || [];
    const normalized = slugArray.join('/');
    const doc = await collection.findOne({ slug: normalized });
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ ...doc, _id: doc._id?.toString() || '' });
  } catch (error) {
    console.error('Error fetching service meta by slug:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}


















