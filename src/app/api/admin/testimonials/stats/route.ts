import { getDatabase } from '@/lib/db/connection';
import { TestimonialEntry, TestimonialPlatform } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<TestimonialEntry>('testimonial_entries');

    const baseQuery = excludeDeleted({});

    const [total, active, inactive] = await Promise.all([
      collection.countDocuments(baseQuery),
      collection.countDocuments({ ...baseQuery, isActive: true }),
      collection.countDocuments({ ...baseQuery, isActive: false }),
    ]);

    // Calculate average rating
    const testimonials = await collection.find(baseQuery).toArray();
    const avgRating = testimonials.length > 0
      ? testimonials.reduce((sum, t) => sum + (t.rating || 0), 0) / testimonials.length
      : 0;

    // Count by rating ranges
    const highRating = await collection.countDocuments({ ...baseQuery, rating: { $gte: 4.5 } });
    const mediumRating = await collection.countDocuments({
      ...baseQuery,
      rating: { $gte: 3.5, $lt: 4.5 }
    });
    // Note: lowRating is not currently used in the response, but can be added if needed
    // const lowRating = await collection.countDocuments({ rating: { $lt: 3.5 } });

    // Platform statistics - group by platformId
    const platformStats = await collection.aggregate<{ _id: string | null; count: number }>([
      {
        $match: {
          isDeleted: { $ne: true }
        }
      },
      {
        $group: {
          _id: '$platformId',
          count: { $sum: 1 }
        }
      },
      {
        $match: {
          _id: { $ne: null, $exists: true }
        }
      }
    ]).toArray();

    const withPlatform = await collection.countDocuments({
      ...baseQuery,
      platformId: { $exists: true, $ne: null }
    });
    const withoutPlatform = total - withPlatform;

    // Fetch all platforms from database
    const platformsCollection = db.collection<TestimonialPlatform>('testimonial_platforms');
    const allPlatforms = await platformsCollection
      .find(excludeDeleted({ isActive: true }))
      .sort({ createdAt: -1 })
      .toArray();

    // Create a map of platformId to count
    const platformCountMap = new Map<string, number>();
    platformStats.forEach((stat) => {
      const platformId = stat._id?.toString() || '';
      if (platformId) {
        platformCountMap.set(platformId, stat.count);
      }
    });

    // Return all platforms with their counts (0 if not in database)
    const platformDistribution = allPlatforms.map(platform => ({
      platform: platform.name,
      logo: platform.logo,
      count: platformCountMap.get(platform._id?.toString() || '') || 0
    }));

    // Count how many platforms are actually being used (have testimonials)
    const usingPlatformsCount = platformDistribution.filter(p => p.count > 0).length;
    const totalPlatformsCount = allPlatforms.length;

    return NextResponse.json({
      success: true,
      stats: {
        totalTestimonials: {
          value: String(total),
          change: '+0',
          changeType: 'positive' as const
        },
        activeTestimonials: {
          value: String(active),
          change: '+0',
          changeType: 'positive' as const
        },
        inactiveTestimonials: {
          value: String(inactive),
          change: '+0',
          changeType: 'negative' as const
        },
        averageRating: {
          value: avgRating.toFixed(1),
          change: '+0',
          changeType: 'positive' as const
        },
        highRating: {
          value: String(highRating),
          change: '+0',
          changeType: 'positive' as const
        },
        mediumRating: {
          value: String(mediumRating),
          change: '+0',
          changeType: 'positive' as const
        },
        totalPlatforms: {
          value: String(totalPlatformsCount),
          change: '+0',
          changeType: 'positive' as const
        },
        usingPlatforms: {
          value: String(usingPlatformsCount),
          change: '+0',
          changeType: 'positive' as const
        },
        withPlatform: {
          value: String(withPlatform),
          change: '+0',
          changeType: 'positive' as const
        },
        withoutPlatform: {
          value: String(withoutPlatform),
          change: '+0',
          changeType: 'negative' as const
        },
        platformDistribution
      }
    });
  } catch (error) {
    console.error('Error fetching testimonial stats:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch statistics'
    }, { status: 500 });
  }
}


