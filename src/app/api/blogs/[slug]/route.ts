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
    const blogsCollection = db.collection<BlogPost>('blogs');

    const { slug } = await params;

    // Check if we should skip incrementing views (for metadata/server-side fetches)
    const url = new URL(request.url);
    const skipIncrement = url.searchParams.get('skipIncrement') === 'true';

    // Use case-insensitive slug query
    const slugQuery = createSlugQuery(slug);
    const baseQuery: Record<string, unknown> = {
      ...slugQuery,
      status: 'Published' as const, // Only return published blogs
      // Filter for blog posts only (blogType: 'Post' or missing for legacy blogs)
      $or: [
        { blogType: 'Post' },
        { blogType: { $exists: false } },
        { blogType: null }
      ]
    };
    // Apply soft delete exclusion - exclude deleted blogs from public view
    const query = excludeDeleted(baseQuery);
    const blog = await blogsCollection.findOne(query);

    if (!blog) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    // Increment view count using utility function
    await incrementViewCount({
      collection: blogsCollection as unknown as Collection<BlogPostUtil>,
      blogId: blog._id,
      currentViews: blog.views ?? null,
      skipIncrement
    });

    // Process blog content to add alt text to images
    let processedContent = blog.content || '';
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
          const filenameMatch = imgSrc.match(/\/(?:api\/)?uploads\/blogs\/([^\/\s"'\?]+)/);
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
        console.error('Error processing blog content images:', error);
        // Continue with original content if processing fails
      }
    }

    // Create blog object with processed content
    const blogWithProcessedContent = {
      ...blog,
      content: processedContent // Use processed content with alt text
    };

    // Enrich blog with calculated fields (readTime, formattedDate, etc.)
    const enriched = enrichBlogPost(blogWithProcessedContent, {
      readTimeOptions: { wordsPerMinute: 200 },
      dateFormatOptions: { locale: 'en-US' }
    });

    return NextResponse.json({ blog: enriched });
  } catch (error) {
    console.error('Error fetching blog:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog' },
      { status: 500 }
    );
  }
}
