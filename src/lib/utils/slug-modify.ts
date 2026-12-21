/**
 * Slug Modification Utilities
 * 
 * A comprehensive utility module for handling case-insensitive slugs,
 * URL normalization, and redirect functionality.
 * 
 * This module can be used in Next.js projects to ensure consistent
 * slug handling across the application.
 * 
 * Usage:
 *   import { normalizeSlug, handleCaseRedirect, getClientRedirectScript } from '@/lib/utils/slug-modify';
 */

import { type NextRequest, NextResponse } from 'next/server';

// ============================================================================
// URL NORMALIZATION FUNCTIONS
// ============================================================================

/**
 * Normalizes a URL to extract the pathname.
 * Handles both full URLs and relative paths.
 * 
 * @param url - The URL string to normalize (can be full URL or path)
 * @returns The normalized pathname (always starts with /)
 * 
 * @example
 * normalizeUrl('https://example.com/path/to/page') // '/path/to/page'
 * normalizeUrl('/path/to/page') // '/path/to/page'
 * normalizeUrl('path/to/page') // '/path/to/page'
 */
export function normalizeUrl(url: string): string {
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
 * Normalizes a slug by converting to lowercase and trimming whitespace.
 * 
 * @param slug - The slug string to normalize
 * @returns The normalized slug (lowercase, trimmed)
 * 
 * @example
 * normalizeSlug('  My-Blog-Post  ') // 'my-blog-post'
 * normalizeSlug('UPPERCASE-SLUG') // 'uppercase-slug'
 */
export function normalizeSlug(slug: string): string {
  if (!slug || typeof slug !== 'string') return '';
  return slug.toLowerCase().trim();
}

/**
 * Validates if a slug follows the standard format.
 * Standard format: lowercase letters, numbers, and hyphens only, minimum 3 characters.
 * 
 * @param slug - The slug to validate
 * @returns Object with isValid flag and optional error message
 * 
 * @example
 * validateSlug('my-blog-post') // { isValid: true }
 * validateSlug('My-Blog') // { isValid: false, error: 'Slug can only contain lowercase letters, numbers, and hyphens' }
 * validateSlug('ab') // { isValid: false, error: 'Slug must be at least 3 characters long' }
 */
export function validateSlug(slug: string): { isValid: boolean; error?: string } {
  if (!slug || !slug.trim()) {
    return { isValid: false, error: 'Slug is required' };
  }

  const normalized = normalizeSlug(slug);

  if (!/^[a-z0-9-]+$/.test(normalized)) {
    return { isValid: false, error: 'Slug can only contain lowercase letters, numbers, and hyphens' };
  }

  if (normalized.length < 3) {
    return { isValid: false, error: 'Slug must be at least 3 characters long' };
  }

  return { isValid: true };
}

/**
 * Generates a URL-friendly slug from a string (usually a title).
 * Converts to lowercase, replaces spaces with hyphens, removes special characters.
 * 
 * @param input - The input string to slugify
 * @returns The generated slug
 * 
 * @example
 * slugify('My Awesome Blog Post!') // 'my-awesome-blog-post'
 * slugify('  Hello World  ') // 'hello-world'
 */
export function slugify(input: string): string {
  if (!input) return '';

  return input
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

// ============================================================================
// CASE-INSENSITIVE REDIRECT HANDLERS
// ============================================================================

/**
 * Checks if a pathname contains uppercase letters.
 * 
 * @param pathname - The pathname to check
 * @returns True if pathname contains uppercase letters
 */
export function hasUppercase(pathname: string): boolean {
  return /[A-Z]/.test(pathname);
}

/**
 * Checks if a pathname should be skipped for case-insensitive redirect.
 * Skips API routes, Next.js internal routes, and files with extensions.
 * 
 * @param pathname - The pathname to check
 * @returns True if the pathname should be skipped
 */
export function shouldSkipCaseRedirect(pathname: string): boolean {
  return (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    /\.[A-Za-z0-9]+$/.test(pathname)
  );
}

/**
 * Handles case-insensitive redirect for middleware.
 * Converts any uppercase letters in the pathname to lowercase and redirects.
 * 
 * @param req - The Next.js request object
 * @returns NextResponse redirect if uppercase found, null otherwise
 * 
 * @example
 * // In middleware.ts:
 * const caseRedirect = handleCaseRedirect(req);
 * if (caseRedirect) {
 *   return caseRedirect;
 * }
 */
export function handleCaseRedirect(req: NextRequest): NextResponse | null {
  const pathname = req.nextUrl.pathname;

  // Skip API, _next, and files with extensions
  if (shouldSkipCaseRedirect(pathname)) {
    return null;
  }

  // Check for uppercase letters
  if (hasUppercase(pathname)) {
    const lowerCasePath = pathname.toLowerCase();
    if (pathname !== lowerCasePath) {
      const redirectUrl = new URL(req.url);
      redirectUrl.pathname = lowerCasePath;
      redirectUrl.search = req.nextUrl.search;
      redirectUrl.hash = req.nextUrl.hash;
      return NextResponse.redirect(redirectUrl, 301);
    }
  }

  return null;
}

/**
 * Gets the client-side redirect script for immediate case-insensitive redirect.
 * This script runs before React renders to prevent 404 flashes.
 * 
 * @returns HTML script tag content as a string
 * 
 * @example
 * // In layout.tsx or ClientLayout.tsx:
 * <Script
 *   id="case-insensitive-redirect-global"
 *   strategy="beforeInteractive"
 *   dangerouslySetInnerHTML={{
 *     __html: getClientRedirectScript()
 *   }}
 * />
 */
export function getClientRedirectScript(): string {
  return `
    (function() {
      var pageShown = false;
      var showPage = function() {
        if (pageShown) return;
        pageShown = true;
        if (document.body) {
          document.body.classList.add('path-validated');
        } else {
          document.addEventListener('DOMContentLoaded', function() {
            if (document.body) {
              document.body.classList.add('path-validated');
            }
          }, { once: true });
        }
      };
      
      // Safety timeout - show page after 500ms no matter what
      var timeoutId = setTimeout(function() {
        showPage();
      }, 500);
      
      try {
        var pathname = window.location.pathname;
        var search = window.location.search;
        var hash = window.location.hash;
        
        // Skip for API routes, _next routes, admin routes, and files with extensions
        if (!pathname.startsWith('/api') && 
            !pathname.startsWith('/_next') && 
            !pathname.startsWith('/admin') &&
            !/\\.[A-Za-z0-9]+$/.test(pathname) &&
            pathname !== '/') {
          
          // Use async fetch (sync XHR is deprecated and may not work)
          fetch('/api/paths/validate?path=' + encodeURIComponent(pathname) + '&_t=' + Date.now(), {
            cache: 'no-store',
            headers: { 'Cache-Control': 'no-cache' }
          })
          .then(function(response) {
            clearTimeout(timeoutId);
            if (!response.ok) {
              showPage();
              return null;
            }
            return response.json();
          })
          .then(function(data) {
            if (data && data.exists && data.needsRedirect && data.correctPath) {
              // IMMEDIATE redirect - happens before React renders anything
              window.location.replace(data.correctPath + search + hash);
            } else {
              // No redirect needed - show page
              showPage();
            }
          })
          .catch(function(err) {
            clearTimeout(timeoutId);
            // On error, show page
            showPage();
          });
        } else {
          // Not a route we need to validate - show page immediately
          clearTimeout(timeoutId);
          showPage();
        }
      } catch (e) {
        clearTimeout(timeoutId);
        // On any error, show page
        showPage();
      }
    })();
  `;
}

/**
 * Client-side case-insensitive redirect hook for React components.
 * Use this in components that need to handle case-insensitive redirects.
 * 
 * @param pathname - The current pathname from usePathname() hook
 * @returns True if redirect is happening (component should return null)
 * 
 * @example
 * // In a component:
 * const pathname = usePathname();
 * const isRedirecting = useCaseInsensitiveRedirect(pathname);
 * 
 * if (isRedirecting) {
 *   return null;
 * }
 */
export function useCaseInsensitiveRedirect(pathname: string): boolean {
  if (typeof window === 'undefined') return false;

  if (hasUppercase(pathname) && !shouldSkipCaseRedirect(pathname)) {
    const lowerCasePath = pathname.toLowerCase();
    if (pathname !== lowerCasePath) {
      window.location.replace(lowerCasePath + window.location.search + window.location.hash);
      return true;
    }
  }

  return false;
}

// ============================================================================
// DATABASE QUERY HELPERS
// ============================================================================

/**
 * Creates a case-insensitive MongoDB regex query for slug searching.
 * 
 * @param searchTerm - The search term to match
 * @returns MongoDB query object for case-insensitive regex search
 * 
 * @example
 * // In a MongoDB query:
 * const query = {
 *   slug: createCaseInsensitiveSlugQuery('my-blog')
 * };
 * // Results in: { slug: { $regex: 'my-blog', $options: 'i' } }
 */
export function createCaseInsensitiveSlugQuery(searchTerm: string): { $regex: string; $options: string } {
  return {
    $regex: searchTerm,
    $options: 'i'
  };
}

/**
 * Creates a MongoDB query for finding a document by slug (case-insensitive).
 * 
 * @param slug - The slug to search for
 * @returns MongoDB query object
 * 
 * @example
 * // In a MongoDB query:
 * const query = createSlugQuery('my-blog-post');
 * // Results in: { slug: { $regex: '^my-blog-post$', $options: 'i' } }
 */
export function createSlugQuery(slug: string): { slug: { $regex: string; $options: string } } {
  const normalized = normalizeSlug(slug);
  return {
    slug: {
      $regex: `^${normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
      $options: 'i'
    }
  };
}

/**
 * Creates a MongoDB query for finding documents with slugs matching a search term.
 * 
 * @param searchTerm - The search term to match
 * @returns MongoDB query object for $or array
 * 
 * @example
 * // In a MongoDB query:
 * const query = {
 *   $or: [
 *     createSlugSearchQuery('blog'),
 *     { name: { $regex: 'blog', $options: 'i' } }
 *   ]
 * };
 */
export function createSlugSearchQuery(searchTerm: string): { slug: { $regex: string; $options: string } } {
  return {
    slug: createCaseInsensitiveSlugQuery(searchTerm)
  };
}

// ============================================================================
// SLUG ANALYSIS & SUGGESTIONS
// ============================================================================

/**
 * Analyzes a slug and provides information about it.
 * 
 * @param slug - The slug to analyze
 * @returns Analysis object with slug properties
 */
export function analyzeSlug(slug: string): {
  normalized: string;
  length: number;
  wordCount: number;
  hasNumbers: boolean;
  hasSpecialChars: boolean;
  isValid: boolean;
} {
  const normalized = normalizeSlug(slug);
  const validation = validateSlug(normalized);

  return {
    normalized,
    length: normalized.length,
    wordCount: normalized.split('-').length,
    hasNumbers: /\d/.test(normalized),
    hasSpecialChars: /[^a-z0-9-]/.test(normalized),
    isValid: validation.isValid
  };
}

/**
 * Generates slug suggestions based on a base slug and existing slugs.
 * 
 * @param baseSlug - The base slug to generate suggestions from
 * @param existingSlugs - Array of existing slugs to avoid duplicates
 * @param maxSuggestions - Maximum number of suggestions to return (default: 6)
 * @returns Array of suggested slugs
 * 
 * @example
 * generateSlugSuggestions('my-blog', ['my-blog', 'my-blog-2'], 3)
 * // Returns: ['my-blog-guide', 'my-blog-tutorial', 'my-blog-1']
 */
export function generateSlugSuggestions(
  baseSlug: string,
  existingSlugs: string[],
  maxSuggestions = 6
): string[] {
  const suggestions: string[] = [];
  const normalized = normalizeSlug(baseSlug);
  const baseSlugClean = normalized.replace(/-\d+$/, ''); // Remove trailing numbers

  // Add common suffixes
  const suffixes = ['guide', 'tutorial', 'complete-guide', 'overview', 'tips', 'examples'];
  for (const suffix of suffixes) {
    const suggestion = `${baseSlugClean}-${suffix}`;
    if (!existingSlugs.includes(suggestion)) {
      suggestions.push(suggestion);
      if (suggestions.length >= maxSuggestions) break;
    }
  }

  // Add numbered variations
  if (suggestions.length < maxSuggestions) {
    for (let i = 1; i <= 3; i++) {
      const suggestion = `${baseSlugClean}-${i}`;
      if (!existingSlugs.includes(suggestion)) {
        suggestions.push(suggestion);
        if (suggestions.length >= maxSuggestions) break;
      }
    }
  }

  // Add year-based suggestion
  if (suggestions.length < maxSuggestions) {
    const currentYear = new Date().getFullYear();
    const yearSuggestion = `${baseSlugClean}-${currentYear}`;
    if (!existingSlugs.includes(yearSuggestion)) {
      suggestions.push(yearSuggestion);
    }
  }

  return suggestions.slice(0, maxSuggestions);
}

/**
 * Checks if a slug already exists (case-insensitive comparison).
 * 
 * @param slug - The slug to check
 * @param existingSlugs - Array of existing slugs
 * @returns Object with existence info and similar slugs
 */
export function checkSlugAvailability(
  slug: string,
  existingSlugs: string[]
): {
  isAvailable: boolean;
  exactMatches: string[];
  similarSlugs: string[];
} {
  const normalized = normalizeSlug(slug);

  // Check for exact matches (case-insensitive)
  const exactMatches = existingSlugs.filter(
    existing => normalizeSlug(existing) === normalized
  );

  // Check for similar slugs (partial matches)
  const similarSlugs = existingSlugs.filter(
    existing => {
      const normalizedExisting = normalizeSlug(existing);
      return (
        (normalizedExisting.includes(normalized) || normalized.includes(normalizedExisting)) &&
        normalizedExisting !== normalized
      );
    }
  );

  return {
    isAvailable: exactMatches.length === 0,
    exactMatches,
    similarSlugs
  };
}

// ============================================================================
// MIDDLEWARE INTEGRATION HELPER
// ============================================================================

/**
 * Middleware configuration helper for case-insensitive redirects.
 * Use this in your middleware.ts file.
 * 
 * @param req - The Next.js request object
 * @param next - The next middleware function
 * @returns NextResponse or the result of calling next()
 * 
 * @example
 * // In middleware.ts:
 * export default async function middleware(req: NextRequest) {
 *   // Handle case-insensitive redirect FIRST
 *   const caseRedirect = handleCaseRedirect(req);
 *   if (caseRedirect) {
 *     return caseRedirect;
 *   }
 *   
 *   // Your other middleware logic here
 *   return NextResponse.next();
 * }
 */
export function withCaseInsensitiveRedirect(
  req: NextRequest,
  next: () => NextResponse
): NextResponse {
  const caseRedirect = handleCaseRedirect(req);
  if (caseRedirect) {
    return caseRedirect;
  }
  return next();
}

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Slug analysis result type
 */
export interface SlugAnalysis {
  slug: string;
  normalized: string;
  duplicates: string[];
  suggestions: string[];
  isUnique: boolean;
  totalExisting: number;
  analysis: {
    length: number;
    wordCount: number;
    hasNumbers: boolean;
    hasSpecialChars: boolean;
  };
}

/**
 * Complete slug analysis function that combines all checks.
 * 
 * @param slug - The slug to analyze
 * @param existingSlugs - Array of existing slugs to check against
 * @returns Complete analysis object
 */
export function performSlugAnalysis(
  slug: string,
  existingSlugs: string[] = []
): SlugAnalysis {
  const normalized = normalizeSlug(slug);
  const analysis = analyzeSlug(normalized);
  const availability = checkSlugAvailability(normalized, existingSlugs);
  const suggestions = generateSlugSuggestions(normalized, existingSlugs);

  return {
    slug: normalized,
    normalized,
    duplicates: [...availability.exactMatches, ...availability.similarSlugs],
    suggestions,
    isUnique: availability.isAvailable,
    totalExisting: existingSlugs.length,
    analysis: {
      length: analysis.length,
      wordCount: analysis.wordCount,
      hasNumbers: analysis.hasNumbers,
      hasSpecialChars: analysis.hasSpecialChars
    }
  };
}

// ============================================================================
// EXPORT ALL UTILITIES
// ============================================================================

const slugModifyUtils = {
  // URL & Slug Normalization
  normalizeUrl,
  normalizeSlug,
  validateSlug,
  slugify,

  // Case-Insensitive Redirects
  hasUppercase,
  shouldSkipCaseRedirect,
  handleCaseRedirect,
  getClientRedirectScript,
  useCaseInsensitiveRedirect,
  withCaseInsensitiveRedirect,

  // Database Helpers
  createCaseInsensitiveSlugQuery,
  createSlugQuery,
  createSlugSearchQuery,

  // Slug Analysis
  analyzeSlug,
  generateSlugSuggestions,
  checkSlugAvailability,
  performSlugAnalysis
};

export default slugModifyUtils;

