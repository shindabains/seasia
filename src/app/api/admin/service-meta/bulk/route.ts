import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { ServiceMeta } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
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
    const db = await getDatabase();
    type ServiceMetaDoc = Omit<ServiceMeta, '_id'> & { _id: ObjectId };
    const collection = db.collection<ServiceMetaDoc>('service_meta');
    const body = await request.json();
    const { action, serviceIds } = body;

    if (!action || !serviceIds || !Array.isArray(serviceIds)) {
      return NextResponse.json(
        { error: 'action and serviceIds array are required' },
        { status: 400 }
      );
    }

    const objectIds = serviceIds.map(id => new ObjectId(id));
    
    // Get slugs before performing operations for revalidation
    const docsToUpdate = await collection.find({ _id: { $in: objectIds } }).toArray();
    const slugsToRevalidate = docsToUpdate.map(doc => doc.slug).filter(Boolean);

    let result;
    let affectedCount = 0;
    switch (action) {
      case 'publish':
        result = await collection.updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'Published', updatedAt: new Date() } }
        );
        affectedCount = result.modifiedCount;
        break;

      case 'unpublish':
        result = await collection.updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'Draft', updatedAt: new Date() } }
        );
        affectedCount = result.modifiedCount;
        break;

      case 'delete':
        result = await collection.deleteMany({ _id: { $in: objectIds } });
        affectedCount = result.deletedCount ?? 0;
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid action. Must be publish, unpublish, or delete' },
          { status: 400 }
        );
    }

    // Revalidate affected pages after bulk operations
    for (const slug of slugsToRevalidate) {
      revalidatePath(`/${slug}`);
    }
    revalidatePath('/');

    return NextResponse.json({
      message: `Successfully ${action}d ${affectedCount} service meta entries`,
      affected: affectedCount
    });
  } catch (error) {
    console.error('Error performing bulk service meta operation:', error);
    return NextResponse.json(
      { error: 'Failed to perform bulk operation' },
      { status: 500 }
    );
  }
}
















