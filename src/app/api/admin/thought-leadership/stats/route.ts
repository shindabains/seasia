import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    const db = await getDatabase();
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const baseQuery = excludeDeleted({});

    const [total, published, draft, scheduled] = await Promise.all([
      thoughtLeadershipArticlesCollection.countDocuments(baseQuery),
      thoughtLeadershipArticlesCollection.countDocuments({ ...baseQuery, status: 'Published' }),
      thoughtLeadershipArticlesCollection.countDocuments({ ...baseQuery, status: 'Draft' }),
      thoughtLeadershipArticlesCollection.countDocuments({ ...baseQuery, status: 'Scheduled' }),
    ]);

    // Calculate total views
    const thoughtLeadershipItems = await thoughtLeadershipArticlesCollection.find(baseQuery).toArray();
    const totalViews = thoughtLeadershipItems.reduce((sum, item) => sum + (item.views || 0), 0);

    return NextResponse.json({
      success: true,
      stats: {
        totalThoughtLeadership: {
          value: String(total),
          change: '+0',
          changeType: 'positive' as const
        },
        publishedThoughtLeadership: {
          value: String(published),
          change: '+0',
          changeType: 'positive' as const
        },
        draftThoughtLeadership: {
          value: String(draft),
          change: '+0',
          changeType: 'positive' as const
        },
        scheduledThoughtLeadership: {
          value: String(scheduled),
          change: '+0',
          changeType: 'positive' as const
        },
        totalViews: {
          value: String(totalViews),
          change: '+0',
          changeType: 'positive' as const
        }
      }
    });
  } catch (error) {
    console.error('Error fetching thought leadership stats:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch statistics'
    }, { status: 500 });
  }
}
