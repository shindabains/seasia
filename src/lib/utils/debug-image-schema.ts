/**
 * Debug utility to check image schema generation
 * Use this in your page component to see what's happening
 */

import { MediaFile } from '@/lib/db/models';
import { fetchPageImages } from './fetch-page-images';

export interface DebugImageSchemaResult {
  pageUrl: string;
  imagesFound: number;
  images: MediaFile[];
  imageDetails: Array<{
    filename: string;
    url: string;
    pageUrl?: string;
    title?: string;
    caption?: string;
    hasDimensions: boolean;
    type: string;
  }>;
}

/**
 * Debug function to check image fetching and schema generation
 * Call this in your page component to see what images are found
 */
export async function debugImageSchema(
  blogId: string,
  featuredImage: string | undefined,
  content: string | undefined,
  pageUrl: string
): Promise<DebugImageSchemaResult> {
  const pageImageOptions: Parameters<typeof fetchPageImages>[0] = {
    pageUrl,
  };
  if (blogId) pageImageOptions.blogId = blogId;
  if (featuredImage) pageImageOptions.featuredImage = featuredImage;
  if (content) pageImageOptions.content = content;

  const images = await fetchPageImages(pageImageOptions);

  return {
    pageUrl,
    imagesFound: images.length,
    images,
    imageDetails: images.map((img) => {
      const detail: {
        filename: string;
        url: string;
        pageUrl?: string;
        title?: string;
        caption?: string;
        hasDimensions: boolean;
        type: string;
      } = {
        filename: img.filename,
        url: img.url,
        hasDimensions: !!(img.dimensions?.width && img.dimensions?.height),
        type: img.type,
      };
      if (img.pageUrl) detail.pageUrl = img.pageUrl;
      if (img.title) detail.title = img.title;
      if (img.caption) detail.caption = img.caption;
      return detail;
    }),
  };
}

