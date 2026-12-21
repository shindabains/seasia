import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    // Enforce authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    // Using correct collection names: 'news_articles' and 'press_release_articles'
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const baseQuery = excludeDeleted({});

    // Fetch stats for News (news_articles table)
    const [
      totalNews,
      newsInDrafts,
    ] = await Promise.all([
      newsArticlesCollection.countDocuments(baseQuery),
      newsArticlesCollection.countDocuments({ ...baseQuery, status: 'Draft' }),
    ]);

    // Fetch stats for Press Releases (press_release_articles table)
    const [
      totalPR,
      prInDrafts,
    ] = await Promise.all([
      pressReleaseArticlesCollection.countDocuments(baseQuery),
      pressReleaseArticlesCollection.countDocuments({ ...baseQuery, status: 'Draft' }),
    ]);

    // Combined total content
    const totalContent = totalNews + totalPR;

    return NextResponse.json({
      success: true,
      stats: {
        totalContent: {
          value: String(totalContent),
          change: '+0',
          changeType: 'positive' as const
        },
        totalNews: {
          value: String(totalNews),
          change: '+0',
          changeType: 'positive' as const
        },
        totalPR: {
          value: String(totalPR),
          change: '+0',
          changeType: 'positive' as const
        },
        newsInDrafts: {
          value: String(newsInDrafts),
          change: '+0',
          changeType: 'positive' as const
        },
        prInDrafts: {
          value: String(prInDrafts),
          change: '+0',
          changeType: 'positive' as const
        }
      }
    });
  } catch (error) {
    console.error('Error fetching news-pr stats:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch statistics'
    }, { status: 500 });
  }
}


