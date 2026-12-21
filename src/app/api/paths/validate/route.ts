// TODO: Fix import path for alphabetItems
// import { alphabetItems } from '@/app/a-to-z-of-branding/data';
const alphabetItems: Array<{ slug: string }> = []; // Temporary empty array until data file is found
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { createSlugQuery, normalizeSlug } from '@/lib/utils/slug-modify';
import fs from 'fs';
import { NextRequest, NextResponse } from 'next/server';
import path from 'path';

/**
 * Generic API route to validate any path and return correct case-insensitive path
 * Used by middleware to check all routes before page rendering
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const inputPath = searchParams.get('path');

    if (!inputPath) {
      return NextResponse.json(
        { error: 'Path parameter is required' },
        { status: 400 }
      );
    }

    // Normalize the input path
    const normalizedInput = inputPath.startsWith('/') ? inputPath : `/${inputPath}`;
    const pathSegments = normalizedInput.split('/').filter(Boolean);

    // Skip admin, api, _next routes
    if (pathSegments[0] === 'admin' || pathSegments[0] === 'api' || pathSegments[0] === '_next') {
      return NextResponse.json({
        exists: false,
        needsRedirect: false
      });
    }

    // Check for exact match first (case-sensitive) - only for static pages
    const staticPages = getStaticPages();
    const exactStaticMatch = staticPages.find(page => page === inputPath);
    if (exactStaticMatch) {
      return NextResponse.json({ exists: true, needsRedirect: false });
    }

    // If exact match not found, try case-insensitive matching
    const caseInsensitiveMatch = await checkCaseInsensitivePath(inputPath, pathSegments, staticPages);

    return NextResponse.json(caseInsensitiveMatch);
  } catch (error) {
    console.error('Error validating path:', error);
    return NextResponse.json(
      { error: 'Failed to validate path' },
      { status: 500 }
    );
  }
}

/**
 * Check path with case-insensitive matching for dynamic routes and static pages
 */
async function checkCaseInsensitivePath(
  inputPath: string,
  pathSegments: string[],
  staticPages: string[]
): Promise<{
  exists: boolean;
  needsRedirect: boolean;
  correctPath?: string;
}> {
  // Handle blog routes: /blog/[slug]
  if (pathSegments[0] === 'blog' && pathSegments.length === 2) {
    const slug = pathSegments[1];
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    // Check exact match first
    const exactBlog = await blogsCollection.findOne({
      slug: slug,
      status: 'Published'
    });

    if (exactBlog) {
      return { exists: true, needsRedirect: false };
    }

    // Try case-insensitive
    const slugQuery = createSlugQuery(slug);
    const caseInsensitiveBlog = await blogsCollection.findOne({
      ...slugQuery,
      status: 'Published'
    });

    if (caseInsensitiveBlog && caseInsensitiveBlog.slug) {
      const needsRedirect = caseInsensitiveBlog.slug !== slug;
      return {
        exists: true,
        needsRedirect,
        ...(needsRedirect && { correctPath: `/blog/${caseInsensitiveBlog.slug}` })
      };
    }
  }

  // Handle news-pr routes: /news-pr/[slug]
  if (pathSegments[0] === 'news-pr' && pathSegments.length === 2) {
    const slug = pathSegments[1];
    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');

    // Check exact match first
    const exactNewsArticle = await newsArticlesCollection.findOne({
      slug: slug,
      status: 'Published'
    });

    if (exactNewsArticle) {
      return { exists: true, needsRedirect: false };
    }

    // Try case-insensitive
    const slugQuery = createSlugQuery(slug);
    const caseInsensitiveNewsArticle = await newsArticlesCollection.findOne({
      ...slugQuery,
      status: 'Published'
    });

    if (caseInsensitiveNewsArticle && caseInsensitiveNewsArticle.slug) {
      const needsRedirect = caseInsensitiveNewsArticle.slug !== slug;
      return {
        exists: true,
        needsRedirect,
        ...(needsRedirect && { correctPath: `/news-pr/${caseInsensitiveNewsArticle.slug}` })
      };
    }
  }

  // Handle A-to-Z routes: /a-to-z-of-branding/[slug]
  if (pathSegments[0] === 'a-to-z-of-branding' && pathSegments.length === 2) {
    const slug = pathSegments[1];
    const normalizedSlug = normalizeSlug(slug);

    // Find matching item (case-insensitive)
    const matchingItem = alphabetItems.find(
      (item: { slug: string }) => normalizeSlug(item.slug) === normalizedSlug
    );

    if (matchingItem) {
      const needsRedirect = matchingItem.slug !== slug;
      return {
        exists: true,
        needsRedirect,
        ...(needsRedirect && { correctPath: `/a-to-z-of-branding/${matchingItem.slug}` })
      };
    }
  }

  // Check static pages with case-insensitive matching
  const normalizedInput = inputPath.toLowerCase();

  for (const page of staticPages) {
    if (page.toLowerCase() === normalizedInput && page !== inputPath) {
      return {
        exists: true,
        needsRedirect: true,
        correctPath: page
      };
    }
  }

  return { exists: false, needsRedirect: false };
}

/**
 * Get all static page paths from file system
 */
function getStaticPages(): string[] {
  const pages: string[] = [];
  const appDir = path.join(process.cwd(), 'src', 'app');

  if (!fs.existsSync(appDir)) {
    return pages;
  }

  function getPages(dir: string, parent = ''): string[] {
    let pageList: string[] = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        // Skip dynamic routes (containing [ or ])
        if (!item.includes('[') && !item.includes(']')) {
          pageList = pageList.concat(getPages(fullPath, path.join(parent, item)));
        }
      } else {
        if (/^page\.(js|ts|tsx|jsx)$/.test(item)) {
          const url = '/' + parent.replace(/\\/g, '/').replace(/\/page\..+$/, '');
          const slug = url === '/' ? '/' : url;
          // Exclude admin, api, uploads, and special routes
          if (
            slug !== '/' &&
            !slug.startsWith('/admin') &&
            !slug.startsWith('/api') &&
            !slug.startsWith('/uploads') &&
            !slug.startsWith('/_next') &&
            !slug.includes('[') &&
            !slug.includes(']')
          ) {
            pageList.push(slug);
          }
        }
      }
    }
    return pageList;
  }

  try {
    return getPages(appDir);
  } catch (error) {
    console.error('Error getting static pages:', error);
    return pages;
  }
}

