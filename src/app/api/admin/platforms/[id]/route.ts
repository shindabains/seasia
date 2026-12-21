import { getDatabase } from '@/lib/db/connection';
import { TestimonialPlatform } from '@/lib/db/models';
import { excludeDeleted, softDelete } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDatabase();
    const collection = db.collection<TestimonialPlatform>('testimonial_platforms');

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid platform ID' },
        { status: 400 }
      );
    }

    // Exclude soft-deleted items
    const query = excludeDeleted({ _id: new ObjectId(id) });
    const platform = await collection.findOne(query);

    if (!platform) {
      return NextResponse.json(
        { success: false, error: 'Platform not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      platform: {
        ...platform,
        _id: platform._id?.toString() || ''
      }
    });
  } catch (error) {
    console.error('Error fetching platform:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch platform' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDatabase();
    const collection = db.collection<TestimonialPlatform>('testimonial_platforms');

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid platform ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { name, logo, description, isActive } = body as Partial<TestimonialPlatform>;

    if (!name || !logo) {
      return NextResponse.json(
        {
          success: false,
          error: 'Platform name and logo are required'
        },
        { status: 400 }
      );
    }

    // Check if another platform with same name exists (excluding soft-deleted and current)
    const baseQuery = excludeDeleted({
      name: { $regex: new RegExp(`^${name}$`, 'i') },
      _id: { $ne: new ObjectId(id) }
    });
    const existing = await collection.findOne(baseQuery);
    if (existing) {
      return NextResponse.json(
        {
          success: false,
          error: 'Platform with this name already exists'
        },
        { status: 409 }
      );
    }

    const updateData: Partial<TestimonialPlatform> = {
      name,
      logo,
      description: description || '',
      isActive: Boolean(isActive),
      updatedAt: new Date()
    };

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Platform not found' },
        { status: 404 }
      );
    }

    const updated = await collection.findOne({ _id: new ObjectId(id) });

    return NextResponse.json({
      success: true,
      message: 'Platform updated successfully',
      platform: {
        ...updated!,
        _id: updated!._id?.toString() || ''
      }
    });
  } catch (error) {
    console.error('Error updating platform:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update platform' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDatabase();
    const collection = db.collection<TestimonialPlatform>('testimonial_platforms');
    const testimonialsCollection = db.collection('testimonial_entries');

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid platform ID' },
        { status: 400 }
      );
    }

    const objectId = new ObjectId(id);

    // Check if platform exists and is not already deleted
    const platform = await collection.findOne({ _id: objectId });
    if (!platform) {
      return NextResponse.json(
        { success: false, error: 'Platform not found' },
        { status: 404 }
      );
    }

    if (platform.isDeleted) {
      return NextResponse.json(
        { success: false, error: 'Platform is already deleted' },
        { status: 400 }
      );
    }

    // Check if platform is being used by any testimonials
    const testimonialUsingPlatform = await testimonialsCollection.findOne({
      platformId: objectId,
      isDeleted: { $ne: true }
    });
    if (testimonialUsingPlatform) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete platform that is in use by testimonials' },
        { status: 409 }
      );
    }

    // Get user ID from session if available (optional)
    let deletedBy: string | undefined;
    try {
      const { getServerSession } = await import('next-auth');
      const { authOptions } = await import('@/lib/auth/config');
      const session = await getServerSession(authOptions);
      deletedBy = session?.user?.id;
    } catch {
      // Session not available, continue without deletedBy
    }

    // Perform soft delete
    const result = await softDelete(collection, objectId, deletedBy);

    if (!result.matchedCount) {
      return NextResponse.json(
        { success: false, error: 'Platform not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Platform moved to trash'
    });
  } catch (error) {
    console.error('Error deleting platform:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete platform' },
      { status: 500 }
    );
  }
}

