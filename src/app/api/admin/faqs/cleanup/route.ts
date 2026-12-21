import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, FAQ } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Cleanup endpoint to remove orphaned FAQs (FAQs that reference non-existent blogs)
 * This endpoint can be called manually or scheduled to run periodically
 */
export async function POST(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');

    // Get all FAQs that are mapped to blogs
    const faqsWithBlogMapping = await faqsCollection
      .find({
        $or: [
          {
            $and: [
              { mappedToBlogId: { $exists: true } },
              { mappedToBlogId: { $type: 'string' } },
              { mappedToBlogId: { $ne: '' } }
            ]
          },
          {
            $and: [
              { mappedTo: { $exists: true } },
              { mappedTo: { $type: 'string' } },
              { mappedTo: { $ne: '' } }
            ]
          }
        ]
      })
      .toArray();

    const orphanedFAQs: string[] = [];
    const cleanedFAQs: Array<{ id: string; reason: string }> = [];

    for (const faq of faqsWithBlogMapping) {
      let isOrphaned = false;
      let reason = '';

      // Check if mappedToBlogId references a valid blog
      if (faq.mappedToBlogId) {
        if (ObjectId.isValid(faq.mappedToBlogId)) {
          const blogFilter: Record<string, unknown> = { _id: new ObjectId(faq.mappedToBlogId) };
          const blog = await blogsCollection.findOne(blogFilter);
          if (!blog) {
            isOrphaned = true;
            reason = `Blog ID ${faq.mappedToBlogId} does not exist`;
          }
        } else {
          // Invalid ObjectId format
          isOrphaned = true;
          reason = `Invalid blog ID format: ${faq.mappedToBlogId}`;
        }
      }

      // Check if mappedTo (slug) references a valid blog
      if (faq.mappedTo && !isOrphaned) {
        const blog = await blogsCollection.findOne({ slug: faq.mappedTo });
        if (!blog) {
          isOrphaned = true;
          reason = `Blog slug "${faq.mappedTo}" does not exist`;
        }
      }

      if (isOrphaned) {
        orphanedFAQs.push(faq._id?.toString() || '');
        cleanedFAQs.push({
          id: faq._id?.toString() || '',
          reason
        });
      }
    }

    // Delete orphaned FAQs if any found
    let deletedCount = 0;
    if (orphanedFAQs.length > 0) {
      const objectIds = orphanedFAQs
        .filter(id => ObjectId.isValid(id))
        .map(id => new ObjectId(id));

      if (objectIds.length > 0) {
        const deleteFilter: Record<string, unknown> = {
          _id: { $in: objectIds }
        };
        const deleteResult = await faqsCollection.deleteMany(deleteFilter);
        deletedCount = deleteResult.deletedCount;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Cleanup completed. ${deletedCount} orphaned FAQ(s) removed.`,
      summary: {
        totalFAQsChecked: faqsWithBlogMapping.length,
        orphanedFAQsFound: orphanedFAQs.length,
        deletedFAQs: deletedCount
      },
      cleanedFAQs: cleanedFAQs.slice(0, 100) // Limit response size
    });
  } catch (error) {
    console.error('Error cleaning up orphaned FAQs:', error);
    return NextResponse.json(
      { error: 'Failed to cleanup orphaned FAQs' },
      { status: 500 }
    );
  }
}

/**
 * GET endpoint to check for orphaned FAQs without deleting them
 */
export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');

    // Get all FAQs that are mapped to blogs
    const faqsWithBlogMapping = await faqsCollection
      .find({
        $or: [
          {
            $and: [
              { mappedToBlogId: { $exists: true } },
              { mappedToBlogId: { $type: 'string' } },
              { mappedToBlogId: { $ne: '' } }
            ]
          },
          {
            $and: [
              { mappedTo: { $exists: true } },
              { mappedTo: { $type: 'string' } },
              { mappedTo: { $ne: '' } }
            ]
          }
        ]
      })
      .toArray();

    const orphanedFAQs: Array<{
      id: string;
      mappedToBlogId?: string;
      mappedTo?: string;
      reason: string;
    }> = [];

    for (const faq of faqsWithBlogMapping) {
      let isOrphaned = false;
      let reason = '';

      // Check if mappedToBlogId references a valid blog
      if (faq.mappedToBlogId) {
        if (ObjectId.isValid(faq.mappedToBlogId)) {
          const blogFilter: Record<string, unknown> = { _id: new ObjectId(faq.mappedToBlogId) };
          const blog = await blogsCollection.findOne(blogFilter);
          if (!blog) {
            isOrphaned = true;
            reason = `Blog ID ${faq.mappedToBlogId} does not exist`;
          }
        } else {
          // Invalid ObjectId format
          isOrphaned = true;
          reason = `Invalid blog ID format: ${faq.mappedToBlogId}`;
        }
      }

      // Check if mappedTo (slug) references a valid blog
      if (faq.mappedTo && !isOrphaned) {
        const blog = await blogsCollection.findOne({ slug: faq.mappedTo });
        if (!blog) {
          isOrphaned = true;
          reason = `Blog slug "${faq.mappedTo}" does not exist`;
        }
      }

      if (isOrphaned) {
        orphanedFAQs.push({
          id: faq._id?.toString() || '',
          ...(faq.mappedToBlogId ? { mappedToBlogId: faq.mappedToBlogId } : {}),
          ...(faq.mappedTo ? { mappedTo: faq.mappedTo } : {}),
          reason
        });
      }
    }

    return NextResponse.json({
      success: true,
      summary: {
        totalFAQsChecked: faqsWithBlogMapping.length,
        orphanedFAQsFound: orphanedFAQs.length
      },
      orphanedFAQs: orphanedFAQs.slice(0, 100) // Limit response size
    });
  } catch (error) {
    console.error('Error checking for orphaned FAQs:', error);
    return NextResponse.json(
      { error: 'Failed to check for orphaned FAQs' },
      { status: 500 }
    );
  }
}

