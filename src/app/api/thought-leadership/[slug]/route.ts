import { getDatabase } from '@/lib/db/connection';
import { BlogPost, MediaFile } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { enrichBlogPost, incrementViewCount, type BlogPost as BlogPostUtil } from '@/lib/utils/blog-content-reader';
import { createSlugQuery } from '@/lib/utils/slug-modify';
import type { Collection } from 'mongodb';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const db = await getDatabase();
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const { slug } = await params;

    // Check if we should skip incrementing views (for metadata/server-side fetches)
    const url = new URL(request.url);
    const skipIncrement = url.searchParams.get('skipIncrement') === 'true';

    // Use case-insensitive slug query
    const slugQuery = createSlugQuery(slug);
    const query = excludeDeleted({
      ...slugQuery,
      status: 'Published' as const // Only return published thought leadership
    });
    const thoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(query);

    if (!thoughtLeadership) {
      return NextResponse.json(
        { error: 'Thought leadership not found' },
        { status: 404 }
      );
    }

    // Increment view count using utility function
    await incrementViewCount({
      collection: thoughtLeadershipArticlesCollection as unknown as Collection<BlogPostUtil>,
      blogId: thoughtLeadership._id,
      currentViews: thoughtLeadership.views ?? null,
      skipIncrement
    });

    // Process thought leadership content to add alt text to images
    let processedContent = thoughtLeadership.content || '';
    if (processedContent) {
      try {
        const mediaCollection = db.collection<MediaFile>('media');

        // Extract all image URLs from content
        const imageUrlRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
        const imageMatches = Array.from(processedContent.matchAll(imageUrlRegex));

        // Process each image (process in reverse to avoid index shifting)
        for (let i = imageMatches.length - 1; i >= 0; i--) {
          const match = imageMatches[i];
          const imgTag = match[0];
          const imgSrc = match[1];

          // Extract filename from URL (handle both /uploads/blogs/ and /api/uploads/blogs/)
          // Also handle thought-leadership specific paths
          const filenameMatch = imgSrc.match(/\/(?:api\/)?uploads\/(?:blogs|thought-leadership)\/([^\/\s"'\?]+)/);
          if (filenameMatch) {
            const filename = decodeURIComponent(filenameMatch[1]); // Decode URL-encoded filenames

            // Fetch media metadata
            const mediaFile = await mediaCollection.findOne({ filename });

            if (mediaFile && mediaFile.altText) {
              // Escape HTML entities in alt text
              const escapedAltText = mediaFile.altText
                .replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');

              // Check if img tag already has alt attribute
              const hasAlt = /alt=["'][^"']*["']/i.test(imgTag);

              if (!hasAlt) {
                // Add alt text to img tag
                const newImgTag = imgTag.replace(
                  /(<img[^>]+)(>)/i,
                  `$1 alt="${escapedAltText}"$2`
                );
                processedContent = processedContent.substring(0, match.index) +
                  newImgTag +
                  processedContent.substring(match.index! + imgTag.length);
              } else {
                // Update existing alt text
                const newImgTag = imgTag.replace(
                  /alt=["'][^"']*["']/i,
                  `alt="${escapedAltText}"`
                );
                processedContent = processedContent.substring(0, match.index) +
                  newImgTag +
                  processedContent.substring(match.index! + imgTag.length);
              }
            }
          }
        }
      } catch (error) {
        console.error('Error processing thought leadership content images:', error);
        // Continue with original content if processing fails
      }
    }

    // Create thought leadership object with processed content
    const thoughtLeadershipWithProcessedContent = {
      ...thoughtLeadership,
      content: processedContent // Use processed content with alt text
    };

    // Enrich thought leadership with calculated fields (readTime, formattedDate, etc.)
    const enriched = enrichBlogPost(thoughtLeadershipWithProcessedContent, {
      readTimeOptions: { wordsPerMinute: 200 },
      dateFormatOptions: { locale: 'en-US' }
    });

    return NextResponse.json({ thoughtLeadership: enriched });
  } catch (error) {
    console.error('Error fetching thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to fetch thought leadership' },
      { status: 500 }
    );
  }
}

