
import type { Metadata } from 'next';
import { unstable_noStore as noStore } from 'next/cache';
import { getDatabase } from '@/lib/db/connection';
import type { ServiceMeta } from '@/lib/db/models';

export interface ServiceMetadataResult {
  metadata: Metadata;
  schemaMarkup?: string;
  isVisible?: boolean;
}

// Helper to add timeout to a promise
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), ms)
    )
  ]);
}

export async function buildServiceMetadataBySlug(slug: string): Promise<ServiceMetadataResult> {
  // Opt out of caching to ensure fresh data is always fetched from DB
  // This is critical for SEO meta updates to reflect immediately on frontend
  noStore();
  
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.seasiainfotech.com';
  const normalized = String(slug).trim().replace(/^\/+/, '');
  
  // Store the original slug for canonical URL (should match the actual route)
  const canonicalSlug = normalized;

  try {
    // Query the database directly instead of making HTTP requests
    // This allows metadata generation to work during build without a running server
    // Use a 2-second timeout to fail fast during build if DB is not accessible
    const db = await withTimeout(getDatabase(), 2000);
    const collection = db.collection<ServiceMeta>('service_meta');
    
    // Try fetching with the exact slug first
    let data = await withTimeout(collection.findOne({ slug: normalized }), 2000);

    // If not found and slug starts with 'industries/', try without the prefix as fallback
    if (!data && normalized.startsWith('industries/')) {
      const slugWithoutPrefix = normalized.replace(/^industries\//, '');
      data = await withTimeout(collection.findOne({ slug: slugWithoutPrefix }), 2000);
    }

    if (!data) {
      throw new Error('not found');
    }

    const title = data.metaTitle || data.serviceName;
    const description = data.metaDescription || '';
    // Use canonicalUrl from data if provided, otherwise use the original slug (which matches the route)
    const canonicalUrl = data.canonicalUrl || `${baseUrl}/${canonicalSlug}`;
    const ogTitle = data.ogTitle || title;
    const ogDescription = data.ogDescription || description;
    const ogImage = data.ogImage;
    const twitterTitle = data.twitterTitle || ogTitle;
    const twitterDescription = data.twitterDescription || ogDescription;
    const twitterImage = data.twitterImage || ogImage;

    // Determine robots directive based on `indexed` flag from service_meta
    // - true / undefined => index,follow (default)
    // - false            => noindex,nofollow
    const shouldIndex = !(
      data.indexed === false ||
      (data.indexed as unknown) === 'false' ||
      (data.indexed as unknown) === 'noindex'
    );

    // Helper function to convert relative URLs to absolute URLs
    const makeAbsoluteUrl = (url: string | undefined): string | undefined => {
      if (!url) return undefined;
      // If URL is already absolute (starts with http:// or https://), return as is
      if (url.startsWith('http://') || url.startsWith('https://')) return url;
      // If URL is relative (starts with /), prepend base URL
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      // Otherwise return as is
      return url;
    };

    const metadata: Metadata = {
      title,
      description,
      openGraph: {
        title: ogTitle,
        description: ogDescription,
        url: canonicalUrl,
        images: ogImage ? [makeAbsoluteUrl(ogImage)!] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: twitterTitle,
        description: twitterDescription,
        images: twitterImage ? [makeAbsoluteUrl(twitterImage)!] : [],
      },
      alternates: { canonical: canonicalUrl },
      robots: shouldIndex ? 'index,follow' : 'noindex,nofollow',
    };



    return {
      metadata,
      schemaMarkup: data.schemaMarkup,
      isVisible: data.isVisible !== false,
    };
  } catch {
    // Fallback metadata when no service meta is found in database
    // Use the original slug for canonical URL to match the actual route
    const fallbackCanonicalUrl = `${baseUrl}/${canonicalSlug}`;

    return {
      metadata: {
        alternates: { canonical: fallbackCanonicalUrl },
      } as Metadata,
    };
  }
}
