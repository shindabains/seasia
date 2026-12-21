import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Enforce authentication and role-based filtering
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const { searchParams } = new URL(request.url);
    const postType = searchParams.get('postType') || '';

    // Build query
    const baseQuery: Record<string, unknown> = {};

    // Role-based visibility: Admin sees all; Editor/Author see only their own
    const role = session.user?.role;
    if (role !== 'Admin') {
      const currentName = session.user?.name || '';
      const currentEmail = session.user?.email || '';
      // Match either name or email in author (case-insensitive)
      baseQuery.author = {
        $regex: currentName || currentEmail,
        $options: 'i'
      };
    }

    // Add postType filter to baseQuery if specified (before excludeDeleted)
    if (postType === 'News') {
      baseQuery.postType = 'News';
    } else if (postType === 'Press Release') {
      baseQuery.postType = 'Press Release';
    }

    // Apply exclude deleted filter
    const query = excludeDeleted(baseQuery);

    let count = 0;

    if (postType === 'News') {
      count = await newsArticlesCollection.countDocuments(query);
    } else if (postType === 'Press Release') {
      count = await pressReleaseArticlesCollection.countDocuments(query);
    } else {
      // Count all if no specific postType
      const [newsCount, prCount] = await Promise.all([
        newsArticlesCollection.countDocuments(query),
        pressReleaseArticlesCollection.countDocuments(query)
      ]);
      count = newsCount + prCount;
    }

    return NextResponse.json({ count });
  } catch (error) {
    console.error('Error fetching news-pr count:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news & PR count' },
      { status: 500 }
    );
  }
}
