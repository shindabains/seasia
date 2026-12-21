/**
 * Utility functions for generating JSON-LD image schema markup
 */

import { MediaFile } from '@/lib/db/models';
import { getPublicImageUrl } from './image-url';

export interface ImageSchemaOptions {
  imageUrl: string;
  pageUrl: string;
  title?: string;
  caption?: string;
  description?: string;
  width?: number;
  height?: number;
  author?: string;
  datePublished?: string;
  dateModified?: string;
}

/**
 * Generates JSON-LD ImageObject schema for a single image
 * @param options - Image schema options
 * @returns JSON-LD schema object
 */
export function generateImageSchema(options: ImageSchemaOptions) {
  const {
    imageUrl,
    pageUrl,
    title,
    caption,
    description,
    width,
    height,
    author,
    datePublished,
    dateModified,
  } = options;

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.makemybrandlabs.com';
  const absoluteImageUrl = getPublicImageUrl(imageUrl);
  const absolutePageUrl = pageUrl.startsWith('http')
    ? pageUrl
    : `${baseUrl}${pageUrl.startsWith('/') ? pageUrl : `/${pageUrl}`}`;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: absoluteImageUrl,
    url: absoluteImageUrl,
    license: `${baseUrl}${pageUrl}`,
    acquireLicensePage: absolutePageUrl,
  };

  if (title) {
    schema.name = title;
  }

  if (caption) {
    schema.caption = caption;
  }

  if (description) {
    schema.description = description;
  }

  if (width && height) {
    schema.width = width;
    schema.height = height;
  }

  if (author) {
    schema.creator = {
      '@type': 'Person',
      name: author,
    };
  }

  if (datePublished) {
    schema.datePublished = datePublished;
  }

  if (dateModified) {
    schema.dateModified = dateModified;
  }

  // Add copyright holder
  schema.copyrightHolder = {
    '@type': 'Organization',
    name: 'Make My Brand Labs',
    url: baseUrl,
  };

  return schema;
}

/**
 * Generates JSON-LD schema for multiple images on a page
 * @param images - Array of MediaFile objects
 * @param pageUrl - URL of the page where images are used
 * @param author - Author of the page (optional)
 * @param datePublished - Publication date (optional)
 * @param dateModified - Last modified date (optional)
 * @returns Array of JSON-LD schema objects
 */
export function generateImageSchemas(
  images: MediaFile[],
  pageUrl: string,
  author?: string,
  datePublished?: string,
  dateModified?: string
) {
  return images
    .filter((img) => img.type === 'image' && img.url)
    .map((img) => {
      const schemaOptions: ImageSchemaOptions = {
        imageUrl: img.url,
        pageUrl: img.pageUrl || pageUrl,
      };

      if (author) {
        schemaOptions.author = author;
      }
      if (datePublished) {
        schemaOptions.datePublished = datePublished;
      }
      if (dateModified) {
        schemaOptions.dateModified = dateModified;
      }
      if (img.title) {
        schemaOptions.title = img.title;
      }
      if (img.caption) {
        schemaOptions.caption = img.caption;
      }
      if (img.description) {
        schemaOptions.description = img.description;
      }
      if (img.dimensions?.width && img.dimensions?.height) {
        schemaOptions.width = img.dimensions.width;
        schemaOptions.height = img.dimensions.height;
      }

      return generateImageSchema(schemaOptions);
    });
}

/**
 * Generates a combined JSON-LD schema with ImageObject and Article relationship
 * @param options - Image schema options
 * @param articleTitle - Title of the article/page
 * @param articleUrl - URL of the article/page
 * @returns Combined JSON-LD schema object
 */
export function generateImageWithArticleSchema(
  options: ImageSchemaOptions,
  articleTitle: string,
  articleUrl: string
) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.makemybrandlabs.com';
  const absoluteArticleUrl = articleUrl.startsWith('http')
    ? articleUrl
    : `${baseUrl}${articleUrl.startsWith('/') ? articleUrl : `/${articleUrl}`}`;

  const imageSchema = generateImageSchema(options);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: articleTitle,
    url: absoluteArticleUrl,
    image: {
      '@type': 'ImageObject',
      ...imageSchema,
    },
  };
}

