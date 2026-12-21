import { getDatabase } from '@/lib/db/connection';
import { TestimonialEntry, TestimonialPlatform } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { ObjectId, type Sort } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');
    const platformsCollection = db.collection<TestimonialPlatform>('testimonial_platforms');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || 'all';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    const baseQuery: Record<string, unknown> = {};
    if (search) {
      baseQuery.$or = [
        { clientName: { $regex: search, $options: 'i' } },
        { clientCompany: { $regex: search, $options: 'i' } },
        { clientDesignation: { $regex: search, $options: 'i' } },
        { review: { $regex: search, $options: 'i' } },
      ];
    }
    if (status !== 'all') {
      baseQuery.isActive = status === 'active';
    }

    // Exclude soft-deleted items
    const query = excludeDeleted(baseQuery);

    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      collection.find(query).sort(sort).skip(skip).limit(limit).toArray(),
      collection.countDocuments(query)
    ]);

    // Fetch platforms for all items that have platformId
    const platformIds = items
      .filter(item => item.platformId)
      .map(item => new ObjectId(item.platformId as string));
    
    const platforms = platformIds.length > 0
      ? await platformsCollection
          .find({ _id: { $in: platformIds } })
          .toArray()
      : [];

    const platformMap = new Map(
      platforms.map(p => [p._id?.toString(), p])
    );

    // Convert ObjectIds to strings and populate platform data
    const mapped = items.map(item => {
      const platformId = item.platformId?.toString();
      const platform = platformId ? platformMap.get(platformId) : null;
      
      return {
        ...item,
        _id: item._id?.toString() || '',
        platformId: platformId || null,
        platformLogo: platform?.logo || null, // Include platform logo for backward compatibility
        platform: platform ? {
          _id: platform._id?.toString(),
          name: platform.name,
          logo: platform.logo,
          description: platform.description
        } : null
      };
    });

    return NextResponse.json({
      testimonials: mapped,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');

    const body = await request.json();
    const {
      clientName,
      clientDesignation,
      clientCompany,
      clientCompanyLogo,
      rating,
      platformId,
      platformLogo, // Backward compatibility: accept platformLogo and convert to platformId
      review,
      projectLink,
      hasProjectLink,
      avatar,
      isActive = true,
      isFeatured = false
    } = body as Partial<TestimonialEntry & { platformLogo?: string }>;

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
    let finalPlatformId: string | ObjectId | null = null;
    if (platformId) {
      if (!ObjectId.isValid(platformId)) {
        return NextResponse.json({
          error: 'Invalid platform ID'
        }, { status: 400 });
      }
      finalPlatformId = new ObjectId(platformId);
    } else if (platformLogo) {
      // Try to find platform by logo URL (backward compatibility)
      const platformsCollection = db.collection<TestimonialPlatform>('testimonial_platforms');
      const platform = await platformsCollection.findOne({ logo: platformLogo, isActive: true });
      if (platform) {
        finalPlatformId = platform._id!;
      }
    }

    // If setting as featured, unset all other featured testimonials
    if (isFeatured === true) {
      await collection.updateMany(
        { isFeatured: true },
        { $set: { isFeatured: false, updatedAt: new Date() } }
      );
    }

    const now = new Date();
    const doc: TestimonialEntry = {
      clientName,
      clientDesignation: clientDesignation || '',
      clientCompany,
      clientCompanyLogo,
      rating: Number(rating),
      review,
      isActive: Boolean(isActive),
      isFeatured: Boolean(isFeatured),
      createdAt: now,
      updatedAt: now,
      ...(finalPlatformId && { platformId: finalPlatformId }),
      ...(hasProjectLink !== undefined && { hasProjectLink: Boolean(hasProjectLink) }),
      ...(hasProjectLink && projectLink && { projectLink }),
      ...(avatar && { avatar }),
    };

    const result = await collection.insertOne(doc);

    return NextResponse.json({
      message: 'Testimonial created',
      id: result.insertedId.toString()
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return NextResponse.json({ error: 'Failed to create testimonial' }, { status: 500 });
  }
}


