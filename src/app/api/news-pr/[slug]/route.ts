import { getDatabase } from '@/lib/db/connection';
import { BlogPost, MediaFile } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { enrichBlogPost, incrementViewCount, type BlogPost as BlogPostUtil } from '@/lib/utils/blog-content-reader';
import { createSlugQuery } from '@/lib/utils/slug-modify';
import type { Collection } from 'mongodb';
import { NextResponse } from 'next/server';

// ✅ NEW: in-memory dedupe store (resets on server restart)
const viewDedup = new Map<string, number>();

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const { slug } = await params;

    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded?.split(',')[0]?.trim() || '';

    if (ip.startsWith('10.18.')) {
      return NextResponse.json({ blocked: true }, { status: 403 });
    }

    const url = new URL(request.url);
    const skipIncrement = url.searchParams.get('skipIncrement') === 'true';

    const slugQuery = createSlugQuery(slug);

    const baseQuery = excludeDeleted({
      ...slugQuery,
      status: 'Published' as const
    }) as Record<string, unknown>;

    const [newsArticle, pressRelease] = await Promise.all([
      newsArticlesCollection.findOne(baseQuery as Record<string, unknown>),
      pressReleaseArticlesCollection.findOne(baseQuery as Record<string, unknown>)
    ]);

    const item = newsArticle || pressRelease;

    if (!item) {
      return NextResponse.json(
        { error: 'News & PR not found' },
        { status: 404 }
      );
    }

    const targetCollection = newsArticle ? newsArticlesCollection : pressReleaseArticlesCollection;

    // ✅ NEW: dedupe key (prevents multiple increments per load/request spam)
    const dedupeKey = `${slug}-${ip}`;
    const now = Date.now();
    const lastHit = viewDedup.get(dedupeKey);

    const isBlockedIp = ip.startsWith('10.18.');

    if (
      !isBlockedIp &&
      !skipIncrement &&
      (!lastHit || now - lastHit > 60 * 1000) // 1 minute window
    ) {
      viewDedup.set(dedupeKey, now);

      await incrementViewCount({
        collection: targetCollection as unknown as Collection<BlogPostUtil>,
        blogId: item._id,
        currentViews: item.views ?? null,
        skipIncrement: false
      });
    }

    let processedContent = item.content || '';

    if (processedContent) {
      try {
        const mediaCollection = db.collection<MediaFile>('media');

        const imageUrlRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
        const imageMatches = Array.from(processedContent.matchAll(imageUrlRegex));

        for (let i = imageMatches.length - 1; i >= 0; i--) {
          const match = imageMatches[i];
          const imgTag = match[0];
          const imgSrc = match[1];

          const filenameMatch = imgSrc.match(/\/(?:api\/)?uploads\/(?:news-pr|blogs)\/([^\/\s"'\?]+)/);

          if (filenameMatch) {
            const filename = decodeURIComponent(filenameMatch[1]);

            const mediaFile = await mediaCollection.findOne({ filename });

            if (mediaFile && mediaFile.altText) {
              const escapedAltText = mediaFile.altText
                .replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');

              const hasAlt = /alt=["'][^"']*["']/i.test(imgTag);

              if (!hasAlt) {
                const newImgTag = imgTag.replace(
                  /(<img[^>]+)(>)/i,
                  `$1 alt="${escapedAltText}"$2`
                );

                processedContent =
                  processedContent.substring(0, match.index) +
                  newImgTag +
                  processedContent.substring(match.index! + imgTag.length);
              } else {
                const newImgTag = imgTag.replace(
                  /alt=["'][^"']*["']/i,
                  `alt="${escapedAltText}"`
                );

                processedContent =
                  processedContent.substring(0, match.index) +
                  newImgTag +
                  processedContent.substring(match.index! + imgTag.length);
              }
            }
          }
        }
      } catch (error) {
        console.error('Error processing news-pr content images:', error);
      }
    }

    const newsPrWithProcessedContent = {
      ...item,
      content: processedContent,
      postType: newsArticle ? 'News' : 'Press Release'
    };

    const enriched = enrichBlogPost(newsPrWithProcessedContent, {
      readTimeOptions: { wordsPerMinute: 200 },
      dateFormatOptions: { locale: 'en-US' }
    });

    return NextResponse.json({ blog: enriched });
  } catch (error) {
    console.error('Error fetching news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news & PR' },
      { status: 500 }
    );
  }
}