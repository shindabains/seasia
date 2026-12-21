import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted, onlyDeleted } from '@/lib/db/softDelete';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogPost>('blogs');

    const baseQuery = excludeDeleted({});
    const deletedQuery = onlyDeleted();

    const [total, published, draft, scheduled, deleted] = await Promise.all([
      collection.countDocuments(baseQuery),
      collection.countDocuments({ ...baseQuery, status: 'Published' }),
      collection.countDocuments({ ...baseQuery, status: 'Draft' }),
      collection.countDocuments({ ...baseQuery, status: 'Scheduled' }),
      collection.countDocuments(deletedQuery),
    ]);

    // Calculate total views
    const blogItems = await collection.find(baseQuery).toArray();
    const totalViews = blogItems.reduce((sum, item) => sum + (item.views || 0), 0);

    return NextResponse.json({
      success: true,
      stats: {
        totalBlogs: {
          value: String(total),
          change: '+0',
          changeType: 'positive' as const
        },
        publishedBlogs: {
          value: String(published),
          change: '+0',
          changeType: 'positive' as const
        },
        draftBlogs: {
          value: String(draft),
          change: '+0',
          changeType: 'positive' as const
        },
        scheduledBlogs: {
          value: String(scheduled),
          change: '+0',
          changeType: 'positive' as const
        },
        totalViews: {
          value: String(totalViews),
          change: '+0',
          changeType: 'positive' as const
        },
        deletedBlogs: {
          value: String(deleted),
          change: '+0',
          changeType: 'positive' as const
        }
      }
    });
  } catch (error) {
    console.error('Error fetching blog stats:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch statistics'
    }, { status: 500 });
  }
}


