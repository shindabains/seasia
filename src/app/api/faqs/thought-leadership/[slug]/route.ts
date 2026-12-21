import { getDatabase } from '@/lib/db/connection';
import { FAQ } from '@/lib/db/models';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');

    const resolvedParams = await params;
    const slug = resolvedParams.slug;

    // Find FAQs mapped to this thought leadership slug
    const faqs = await faqsCollection
      .find({
        $or: [
          { mappedTo: slug },
          { mappedToBlogId: slug }
        ],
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
    console.error('Error fetching FAQs for thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to fetch FAQs' },
      { status: 500 }
    );
  }
}

