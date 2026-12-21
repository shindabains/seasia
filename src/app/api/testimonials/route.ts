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
    const limit = parseInt(searchParams.get('limit') || '100');
    const featured = searchParams.get('featured') === 'true';

    // Only return active, non-deleted testimonials for public API
    let query = excludeDeleted<Record<string, unknown>>({ isActive: true });
    
    // If featured is requested, only get featured testimonials
    if (featured) {
      query = { ...query, isFeatured: true };
    }

    const sort: Sort = featured 
      ? { updatedAt: -1 } // Most recently updated featured testimonial first
      : { createdAt: -1 }; // Most recent first

    const items = await collection
      .find(query)
      .sort(sort)
      .limit(limit)
      .toArray();

    // Fetch platforms for all items that have platformId
    const platformIds = items
      .filter(item => item.platformId)
      .map(item => new ObjectId(item.platformId as string));
    
    const platforms = platformIds.length > 0
      ? await platformsCollection
          .find({ _id: { $in: platformIds }, isActive: true })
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

    // If featured is requested, return the featured testimonial
    if (featured) {
      return NextResponse.json({
        testimonial: mapped[0] || null,
      });
    }

    return NextResponse.json({
      testimonials: mapped,
      total: mapped.length,
    });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}


