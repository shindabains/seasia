import { getDatabase } from '@/lib/db/connection';
import { BlogPost, FAQ } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { createSlugQuery } from '@/lib/utils/slug-modify';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');

    const resolvedParams = await params;
    const slug = resolvedParams.slug;

    const slugQuery = createSlugQuery(slug);
    const blog = await blogsCollection.findOne(
      excludeDeleted({
        ...slugQuery,
        status: 'Published' as const,
      }),
      { projection: { _id: 1 } },
    );
    const blogIdStr = blog?._id?.toString();

    const mapOr: Record<string, unknown>[] = [
      { mappedTo: slug },
      ...(blogIdStr ? [{ mappedToBlogId: blogIdStr }] : []),
    ];

    // Find FAQs mapped to this blog slug or blog MongoDB id
    const faqs = await faqsCollection
      .find({
        $or: mapOr,
        status: 'Active'
      })
      .sort({ createdAt: 1 })
      .toArray();

    // Convert ObjectIds to strings for JSON serialization
    const faqsWithStringIds = faqs.map(faq => ({
      ...faq,
      id: faq._id?.toString() || '',
      _id: undefined,
      createdAt: faq.createdAt.toISOString(),
      updatedAt: faq.updatedAt.toISOString()
    }));

    return NextResponse.json({
      success: true,
      faqs: faqsWithStringIds
    });
  } catch (error) {
    console.error('Error fetching FAQs for blog:', error);
    return NextResponse.json(
      { error: 'Failed to fetch FAQs' },
      { status: 500 }
    );
  }
}
