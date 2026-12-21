import { getDatabase } from '@/lib/db/connection';
import { MediaFile } from '@/lib/db/models';
import { extractFilenameFromUrl } from './image-url';

export interface PageImageOptions {
  blogId?: string;
  featuredImage?: string;
  content?: string;
  pageUrl: string;
}

/**
 * Fetches all images associated with a page (blog, news, thought-leadership, press-release)
 * @param options - Page image options
 * @returns Array of MediaFile objects
 */
export async function fetchPageImages(
  options: PageImageOptions
): Promise<MediaFile[]> {
  try {
    const db = await getDatabase();
    const mediaCollection = db.collection<MediaFile>('media');
    const images: MediaFile[] = [];

    // 1. Fetch images that have pageUrl matching this page
    if (options.pageUrl) {
      const imagesByPageUrl = await mediaCollection
        .find({
          type: 'image',
          pageUrl: options.pageUrl,
        })
        .toArray();
      images.push(...imagesByPageUrl);
    }

    // 2. Fetch images that are used in this blog post (via usedIn)
    if (options.blogId) {
      const imagesByUsedIn = await mediaCollection
        .find({
          type: 'image',
          'usedIn.id': options.blogId,
        })
        .toArray();
      images.push(...imagesByUsedIn);
    }

    // 3. Fetch featured image if it exists
    if (options.featuredImage) {
      const featuredImageFilename = extractFilenameFromUrl(options.featuredImage);
      if (featuredImageFilename) {
        const featuredImageFile = await mediaCollection.findOne({
          filename: featuredImageFilename,
          type: 'image',
        });
        if (featuredImageFile && !images.find((img) => img._id?.toString() === featuredImageFile._id?.toString())) {
          images.push(featuredImageFile);
        }
      }
    }

    // 4. Extract images from content HTML
    if (options.content) {
      const imageUrlRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
      const imageMatches = Array.from(options.content.matchAll(imageUrlRegex));

      for (const match of imageMatches) {
        const imgSrc = match[1];
        const filename = extractFilenameFromUrl(imgSrc);

        if (filename) {
          // Try to find in database
          const contentImage = await mediaCollection.findOne({
            filename,
            type: 'image',
          });

          if (
            contentImage &&
            !images.find((img) => img._id?.toString() === contentImage._id?.toString())
          ) {
            images.push(contentImage);
          }
        }
      }
    }

    // Ensure pageUrl is set for all images
    return images.map((img) => ({
      ...img,
      pageUrl: img.pageUrl || options.pageUrl,
    }));
  } catch (error) {
    console.error('Error fetching page images:', error);
    return [];
  }
}

