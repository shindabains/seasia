import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { createSlugQuery } from '@/lib/utils/slug-modify';
import { NextRequest, NextResponse } from 'next/server';

/**
 * API route to validate blog slug and return correct slug if case mismatch
 * Used by middleware to check blog slugs before page rendering
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json(
        { error: 'Slug parameter is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    // First, check if blog exists with exact slug match
    const exactBlog = await blogsCollection.findOne({
      slug: slug,
      status: 'Published'
    });

    if (exactBlog) {
      // Blog exists with exact match - no redirect needed
      return NextResponse.json({
        exists: true,
        slug: exactBlog.slug,
        needsRedirect: false
      });
    }

    // If exact match not found, try case-insensitive search
    const slugQuery = createSlugQuery(slug);
    const caseInsensitiveBlog = await blogsCollection.findOne({
      ...slugQuery,
      status: 'Published'
    });

    if (caseInsensitiveBlog && caseInsensitiveBlog.slug) {
      // Blog exists but with different case - needs redirect
      return NextResponse.json({
        exists: true,
        slug: caseInsensitiveBlog.slug,
        needsRedirect: caseInsensitiveBlog.slug !== slug,
        correctPath: `/blog/${caseInsensitiveBlog.slug}`
      });
    }

    // Blog doesn't exist
    return NextResponse.json({
      exists: false,
      needsRedirect: false
    });
  } catch (error) {
    console.error('Error validating blog slug:', error);
    return NextResponse.json(
      { error: 'Failed to validate slug' },
      { status: 500 }
    );
  }
}

