import { getDatabase } from '@/lib/db/connection';
import { TestimonialEntry, TestimonialPlatform } from '@/lib/db/models';
import { excludeDeleted, softDelete } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');
    const platformsCollection = db.collection<TestimonialPlatform>('testimonial_platforms');
    const { id } = await params;
    if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

    // Exclude soft-deleted items
    const query = excludeDeleted({ _id: new ObjectId(id) });
    const item = await collection.findOne(query);
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // Fetch platform if platformId exists
    let platform = null;
    if (item.platformId) {
      platform = await platformsCollection.findOne({ 
        _id: new ObjectId(item.platformId as string) 
      });
    }

    return NextResponse.json({ 
      testimonial: { 
        ...item, 
        _id: item._id?.toString() || '',
        platformId: item.platformId?.toString() || null,
        platformLogo: platform?.logo || null, // Include platform logo for backward compatibility
        platform: platform ? {
          _id: platform._id?.toString(),
          name: platform.name,
          logo: platform.logo,
          description: platform.description
        } : null
      } 
    });
  } catch (error) {
    console.error('Error fetching testimonial:', error);
    return NextResponse.json({ error: 'Failed to fetch testimonial' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');
    const platformsCollection = db.collection<TestimonialPlatform>('testimonial_platforms');
    const { id } = await params;
    if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

    const oldTestimonial = await collection.findOne({ _id: new ObjectId(id) });
    if (!oldTestimonial) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    const body = (await request.json()) as Partial<TestimonialEntry & { platformLogo?: string }>;
    const { clientName, clientCompany, clientCompanyLogo, rating, review, platformId, platformLogo, isFeatured } = body;

    if (!clientName || !clientCompany || !clientCompanyLogo || !rating || !review) {
      return NextResponse.json({
        error: 'Client name, company, company logo, rating, and review are required'
      }, { status: 400 });
    }

    if (rating < 0 || rating > 5) {
      return NextResponse.json({
        error: 'Rating must be between 0 and 5'
      }, { status: 400 });
    }

    // Handle platform: prefer platformId, but support platformLogo for backward compatibility
    let finalPlatformId: ObjectId | null = null;
    if (platformId !== undefined) {
      if (platformId === null || platformId === '') {
        finalPlatformId = null;
      } else {
        if (!ObjectId.isValid(platformId)) {
          return NextResponse.json({
            error: 'Invalid platform ID'
          }, { status: 400 });
        }
        finalPlatformId = new ObjectId(platformId);
      }
    } else if (platformLogo !== undefined) {
      // Backward compatibility: try to find platform by logo URL
      if (platformLogo) {
        const platform = await platformsCollection.findOne({ logo: platformLogo, isActive: true });
        if (platform && platform._id) {
          finalPlatformId = typeof platform._id === 'string' ? new ObjectId(platform._id) : platform._id;
        }
      } else {
        finalPlatformId = null;
      }
    }

    const update: Record<string, unknown> = {
      clientName,
      clientDesignation: body.clientDesignation || '',
      clientCompany,
      clientCompanyLogo,
      rating: Number(rating),
      review,
      isActive: body.isActive ?? true,
      updatedAt: new Date(),
    };

    // Handle platformId
    if (finalPlatformId !== undefined) {
      update.platformId = finalPlatformId;
    }

    // Handle isFeatured: if setting to true, unset all other featured testimonials
    if (isFeatured !== undefined) {
      if (isFeatured === true) {
        // Unset all other featured testimonials
        await collection.updateMany(
          { _id: { $ne: new ObjectId(id) }, isFeatured: true },
          { $set: { isFeatured: false, updatedAt: new Date() } }
        );
        update.isFeatured = true;
      } else {
        update.isFeatured = false;
      }
    }

    // Handle hasProjectLink and projectLink
    if (body.hasProjectLink !== undefined) {
      update.hasProjectLink = Boolean(body.hasProjectLink);

      if (body.hasProjectLink) {
        // If hasProjectLink is true, set projectLink if provided
        if (body.projectLink !== undefined) {
          update.projectLink = body.projectLink || null;
        }
      } else {
        // If hasProjectLink is false, always clear projectLink
        update.projectLink = null;
      }
    } else if (body.projectLink !== undefined) {
      // If hasProjectLink is not provided but projectLink is, update it
      update.projectLink = body.projectLink || null;
    }

    if (body.avatar !== undefined) {
      if (body.avatar) {
        update.avatar = body.avatar;
      } else {
        update.avatar = null;
      }
    }

    const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: update });
    if (!result.matchedCount) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    return NextResponse.json({ message: 'Testimonial updated' });
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return NextResponse.json({ error: 'Failed to update testimonial' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const objectId = new ObjectId(id);

    // Check if testimonial exists and is not already deleted
    const testimonial = await collection.findOne({ _id: objectId });
    if (!testimonial) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    if (testimonial.isDeleted) {
      return NextResponse.json({ error: 'Testimonial is already deleted' }, { status: 400 });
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
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Testimonial moved to trash',
      id: id
    });
  } catch (error) {
    console.error('Error soft deleting testimonial:', error);
    return NextResponse.json({ error: 'Failed to delete testimonial' }, { status: 500 });
  }
}


