import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ServiceMeta } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin only)
    const userRole = session.user?.role;
    if (userRole !== 'Admin') {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }
    const { id } = await context.params;
    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');
    const getFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const doc = await collection.findOne(getFilter);
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ ...doc, _id: doc._id?.toString() || '' });
  } catch (error) {
    console.error('Error fetching service meta by id:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin only)
    const userRole = session.user?.role;
    if (userRole !== 'Admin') {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }

    const { id } = await context.params;
    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');
    const body = await request.json();

    const update: Partial<ServiceMeta> = { ...body };
    if (update.slug) {
      update.slug = String(update.slug).trim().replace(/^\/+/, '');
      const uniqueFilter: Record<string, unknown> = { slug: update.slug, _id: { $ne: new ObjectId(id) } };
      const existing = await collection.findOne(uniqueFilter);
      if (existing) {
        return NextResponse.json({ error: 'Slug already in use' }, { status: 400 });
      }
    }

    update.updatedAt = new Date();

    const updateFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const result = await collection.updateOne(
      updateFilter,
      { $set: update }
    );
    if (result.matchedCount === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
    // Revalidate the frontend page to reflect updated SEO meta
    // Get the current document to find the slug for revalidation
    const updatedDoc = await collection.findOne(updateFilter);
    if (updatedDoc?.slug) {
      // Revalidate the specific service page
      revalidatePath(`/${updatedDoc.slug}`);
      // Also revalidate the homepage and common pages that might use service meta
      revalidatePath('/');
    }
    
    return NextResponse.json({ message: 'Updated' });
  } catch (error) {
    console.error('Error updating service meta:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin only)
    const userRole = session.user?.role;
    if (userRole !== 'Admin') {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }

    const { id } = await context.params;
    const db = await getDatabase();
    const collection = db.collection<ServiceMeta>('service_meta');
    const deleteFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    
    // Get the document before deletion to find the slug for revalidation
    const docToDelete = await collection.findOne(deleteFilter);
    
    const result = await collection.deleteOne(deleteFilter);
    if (result.deletedCount === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
    // Revalidate the frontend page after deletion
    if (docToDelete?.slug) {
      revalidatePath(`/${docToDelete.slug}`);
      revalidatePath('/');
    }
    
    return NextResponse.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Error deleting service meta:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}


