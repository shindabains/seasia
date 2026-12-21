import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    // Fetch all three content types in parallel
    const [blogs, newsArticles, thoughtLeadership] = await Promise.all([
      blogsCollection
        .find({ status: 'Published' })
        .sort({ publishDate: -1 })
        .project({
          _id: 1,
          title: 1,
          slug: 1,
          tags: 1,
          publishDate: 1,
          author: 1
        })
        .toArray(),
      newsArticlesCollection
        .find({ status: 'Published' })
        .sort({ publishDate: -1 })
        .project({
          _id: 1,
          title: 1,
          slug: 1,
          tags: 1,
          publishDate: 1,
          author: 1
        })
        .toArray(),
      thoughtLeadershipArticlesCollection
        .find({ status: 'Published' })
        .sort({ publishDate: -1 })
        .project({
          _id: 1,
          title: 1,
          slug: 1,
          tags: 1,
          publishDate: 1,
          author: 1
        })
        .toArray()
    ]);

    // Convert ObjectIds to strings and format for dropdown with content type
    const blogOptions = blogs.map(blog => ({
      id: blog._id?.toString() || '',
      title: blog.title,
      slug: blog.slug,
      tags: blog.tags,
      publishDate: blog.publishDate,
      author: blog.author,
      contentType: 'blog' as const
    }));

    const newsOptions = newsArticles.map(news => ({
      id: news._id?.toString() || '',
      title: news.title,
      slug: news.slug,
      tags: news.tags,
      publishDate: news.publishDate,
      author: news.author,
      contentType: 'news' as const
    }));

    const thoughtOptions = thoughtLeadership.map(thought => ({
      id: thought._id?.toString() || '',
      title: thought.title,
      slug: thought.slug,
      tags: thought.tags,
      publishDate: thought.publishDate,
      author: thought.author,
      contentType: 'thought-leadership' as const
    }));

    // Combine all content types
    const allContent = [...blogOptions, ...newsOptions, ...thoughtOptions];

    return NextResponse.json({
      success: true,
      blogs: allContent // Keep the name 'blogs' for backward compatibility
    });
  } catch (error) {
    console.error('Error fetching content for FAQ mapping:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}
