import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { sendNewsletterToSubscribers } from '@/lib/email/sendgrid';
import { getServerSession } from 'next-auth';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { contentId, contentType } = body;

    if (!contentId || !contentType) {
      return NextResponse.json(
        { error: 'contentId and contentType are required' },
        { status: 400 }
      );
    }

    if (!['blog', 'news', 'press-release', 'thought-leadership'].includes(contentType)) {
      return NextResponse.json(
        { error: 'Invalid contentType. Must be: blog, news, press-release, or thought-leadership' },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(contentId)) {
      return NextResponse.json(
        { error: 'Invalid content ID' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const contentObjectId = new ObjectId(contentId);

    // Fetch content based on type
    let content: BlogPost | null = null;

    switch (contentType) {
      case 'blog':
        const blogsCollection = db.collection<BlogPost>('blogs');
        content = await blogsCollection.findOne({ _id: contentObjectId, status: 'Published' } as Record<string, unknown>);
        break;
      case 'news':
        const newsArticlesCollection = db.collection<BlogPost>('news_articles');
        content = await newsArticlesCollection.findOne({ _id: contentObjectId, status: 'Published' } as Record<string, unknown>);
        break;
      case 'press-release':
        const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');
        content = await pressReleaseArticlesCollection.findOne({ _id: contentObjectId, status: 'Published' } as Record<string, unknown>);
        break;
      case 'thought-leadership':
        const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
        content = await thoughtLeadershipArticlesCollection.findOne({ _id: contentObjectId, status: 'Published' } as Record<string, unknown>);
        break;
    }

    if (!content) {
      return NextResponse.json(
        { error: 'Content not found or not published' },
        { status: 404 }
      );
    }

    // Send newsletter to subscribers
    const newsletterResult = await sendNewsletterToSubscribers({
      title: content.title || '',
      slug: content.slug || '',
      ...(content.excerpt && { excerpt: content.excerpt }),
      ...(content.featuredImage && { featuredImage: content.featuredImage }),
      ...(content.publishDate && { publishDate: content.publishDate }),
      ...(content.author && { author: content.author }),
      ...(content.tags && { tags: content.tags }),
      contentType: contentType as 'blog' | 'news' | 'press-release' | 'thought-leadership',
    });

    if (!newsletterResult.success) {
      return NextResponse.json(
        { error: newsletterResult.error || 'Failed to send newsletter' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Newsletter sent successfully to subscribers',
    });
  } catch (error) {
    console.error('Error sending newsletter:', error);
    return NextResponse.json(
      { error: 'Failed to send newsletter' },
      { status: 500 }
    );
  }
}










