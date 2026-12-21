import { getDatabase } from '@/lib/db/connection';
import { TestimonialEntry } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Toggle featured status of a testimonial
 * PUT /api/admin/testimonials/[id]/featured
 * Body: { isFeatured: boolean }
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');
    const { id } = await params;
    
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const body = await request.json();
    const { isFeatured } = body;

    if (typeof isFeatured !== 'boolean') {
      return NextResponse.json({ 
        error: 'isFeatured must be a boolean' 
      }, { status: 400 });
    }

    // Check if testimonial exists
    const testimonial = await collection.findOne({ _id: new ObjectId(id) });
    if (!testimonial) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    // If setting as featured, unset all other featured testimonials
    if (isFeatured === true) {
      await collection.updateMany(
        { _id: { $ne: new ObjectId(id) }, isFeatured: true },
        { $set: { isFeatured: false, updatedAt: new Date() } }
      );
    }

    // Update the testimonial
    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { isFeatured, updatedAt: new Date() } }
    );

    if (!result.matchedCount) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      message: `Testimonial ${isFeatured ? 'set as' : 'removed from'} featured`,
      isFeatured 
    });
  } catch (error) {
    console.error('Error updating featured status:', error);
    return NextResponse.json({ 
      error: 'Failed to update featured status' 
    }, { status: 500 });
  }
}






































