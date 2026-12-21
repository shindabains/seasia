import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { FAQ } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Check if FAQs exist for a given blog slug
 * This endpoint does NOT apply role-based filtering so editors/authors
 * can see if ANY FAQs exist for a blog, regardless of who created them
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');

    const { searchParams } = new URL(request.url);
    const blogSlug = searchParams.get('blogSlug') || '';

    if (!blogSlug) {
      return NextResponse.json({ error: 'blogSlug parameter is required' }, { status: 400 });
    }

    // Check if ANY FAQs exist for this blog slug (no role-based filtering)
    // This allows editors/authors to see if FAQs exist, even if they didn't create them
    const count = await faqsCollection.countDocuments({
      $or: [
        { mappedToBlogId: blogSlug },
        { mappedTo: blogSlug }
      ]
    });

    return NextResponse.json({
      success: true,
      hasFAQs: count > 0,
      count
    });
  } catch (error) {
    console.error('Error checking FAQ presence:', error);
    return NextResponse.json(
      { error: 'Failed to check FAQ presence' },
      { status: 500 }
    );
  }
}







