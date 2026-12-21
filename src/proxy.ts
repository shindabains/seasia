import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getDatabase } from '@/lib/db/connection';
import { BlogRedirect } from '@/lib/db/models';
import { getCountryHomepageRewrite } from '@/lib/geo/countryHomepage';
import { getPortfolioAliasRedirectPath } from '@/lib/utils/portfolioRouteAliases';
import { handleCaseRedirect } from '@/lib/utils/slug-modify';

const STATIC_ASSET_EXTENSIONS = new Set([
  'css',
  'js',
  'mjs',
  'map',
  'png',
  'jpg',
  'jpeg',
  'gif',
  'webp',
  'svg',
  'ico',
  'bmp',
  'tiff',
  'avif',
  'woff',
  'woff2',
  'ttf',
  'otf',
  'eot',
  'mp4',
  'webm',
  'mov',
  'mp3',
  'wav',
  'ogg',
  'm4a',
  'pdf',
  'zip',
  'rar',
  '7z',
  'tar',
  'gz',
  'tgz',
  'bz2',
  'json',
  'txt',
]);

function isStaticAssetPath(pathname: string) {
  const lastSegment = pathname.split('/').pop() || '';
  const dotIndex = lastSegment.lastIndexOf('.');
  if (dotIndex === -1) return false;
  const extension = lastSegment.slice(dotIndex + 1).toLowerCase();
  return STATIC_ASSET_EXTENSIONS.has(extension);
}

// Normalize URL to extract pathname (handles both full URLs and paths)
function normalizeUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  // If it's already a path starting with /, return as is
  if (trimmed.startsWith('/')) return trimmed;
  // If it's a full URL, extract the pathname
  try {
    const urlObj = new URL(trimmed);
    return urlObj.pathname;
  } catch {
    // If URL parsing fails, assume it's a path and add / if missing
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  }
}

/**
 * Proxy to handle dynamic redirects from the database.
 * Queries MongoDB directly instead of making an HTTP request to avoid
 * race conditions and 404 flashes on cold starts.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const caseRedirect = handleCaseRedirect(request);

  if (caseRedirect) {
    return caseRedirect;
  }

  const portfolioAliasRedirectPath = getPortfolioAliasRedirectPath(pathname);

  if (portfolioAliasRedirectPath) {
    const redirectUrl = new URL(portfolioAliasRedirectPath, request.url);
    request.nextUrl.searchParams.forEach((value, key) => {
      redirectUrl.searchParams.set(key, value);
    });

    return NextResponse.redirect(redirectUrl, 307);
  }

  const countryHomepageRewrite = getCountryHomepageRewrite(
    pathname,
    request.headers,
  );

  if (countryHomepageRewrite) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = countryHomepageRewrite;

    return NextResponse.rewrite(rewriteUrl);
  }

  // Skip proxy work for certain paths
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/static/') ||
    pathname.startsWith('/uploads/') ||
    pathname.startsWith('/admin') ||
    isStaticAssetPath(pathname) ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  if (pathname === "/logistics" || pathname === "/bfsi") {
    return NextResponse.next();
  }

  try {
    // Query MongoDB directly — no HTTP round-trip
    const db = await getDatabase();
    const collection = db.collection<BlogRedirect>('pages_redirects');

    // Normalize the path we're looking for
    const normalizedPath = normalizeUrl(pathname);

    // First try exact match for performance
    let rule = await collection.findOne({
      sourceUrl: normalizedPath,
      isActive: true,
    });

    // If no exact match, try variations (with/without trailing slash)
    if (!rule) {
      const pathWithoutSlash = normalizedPath.replace(/\/$/, '');
      const pathWithSlash = pathWithoutSlash + '/';

      const queryVariations = [pathWithoutSlash, pathWithSlash].filter(
        (p) => p !== normalizedPath
      ); // Exclude already checked

      if (queryVariations.length > 0) {
        rule = await collection.findOne({
          sourceUrl: { $in: queryVariations },
          isActive: true,
        });
      }
    }

    if (rule) {
      // Normalize destination URL to ensure it's a path
      const destination = normalizeUrl(rule.destinationUrl);

      // Don't redirect to the same path (prevent loops)
      if (destination === pathname || destination === pathname + '/') {
        return NextResponse.next();
      }

      // Perform the redirect
      const redirectUrl = new URL(destination, request.url);

      // Preserve query parameters
      request.nextUrl.searchParams.forEach((value, key) => {
        redirectUrl.searchParams.set(key, value);
      });

      const statusCode = rule.type === 302 ? 302 : 301;
      return NextResponse.redirect(redirectUrl, statusCode);
    }
  } catch (error) {
    // Silently handle errors to prevent proxy crashes
    // Log in development for debugging
    if (process.env.NODE_ENV === 'development') {
      console.error('[Proxy Redirect] Error:', error);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip all /_next/* so RSC/chunk requests never hit Mongo redirect lookup (TTFB)
    '/((?!api|_next|uploads|favicon.ico).*)',
  ],
};
