import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, FAQ } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Sync FAQ author and editor with their mapped blog post's author and editor
 * This endpoint updates all existing FAQs to match their mapped blog posts
 */
export async function POST(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Only admins can run this sync
    if (session.user?.role !== 'Admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    // Get all FAQs that are mapped to blog posts
    const faqs = await faqsCollection
      .find({
        $or: [
          {
            mappedToBlogId: {
              $exists: true,
              $type: 'string',
              $ne: ''
            }
          },
          {
            mappedTo: {
              $exists: true,
              $type: 'string',
              $ne: ''
            }
          }
        ]
      })
      .toArray();

    const results = [];
    let updatedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;

    for (const faq of faqs) {
      try {
        let mappedPost: BlogPost | null = null;

        // Try to find the blog post by ID first
        if (faq.mappedToBlogId && ObjectId.isValid(faq.mappedToBlogId)) {
          const contentFilter: Record<string, unknown> = { _id: new ObjectId(faq.mappedToBlogId) };
          const [blog, newsPr, thoughtLeadership] = await Promise.all([
            blogsCollection.findOne(contentFilter),
            newsArticlesCollection.findOne(contentFilter),
            thoughtLeadershipArticlesCollection.findOne(contentFilter)
          ]);

          mappedPost = blog || newsPr || thoughtLeadership || null;
        }

        // If not found by ID, try by slug
        if (!mappedPost && faq.mappedTo) {
          const [blog, newsPr, thoughtLeadership] = await Promise.all([
            blogsCollection.findOne({ slug: faq.mappedTo }),
            newsArticlesCollection.findOne({ slug: faq.mappedTo }),
            thoughtLeadershipArticlesCollection.findOne({ slug: faq.mappedTo })
          ]);

          mappedPost = blog || newsPr || thoughtLeadership || null;
        }

        if (!mappedPost) {
          results.push({
            faqId: faq._id?.toString() || 'unknown',
            status: 'skipped',
            reason: 'Mapped blog post not found'
          });
          skippedCount++;
          continue;
        }

        // Check if update is needed
        const needsUpdate = 
          (mappedPost.author && faq.author !== mappedPost.author) ||
          (mappedPost.editor && faq.editor !== mappedPost.editor);

        if (!needsUpdate) {
          results.push({
            faqId: faq._id?.toString() || 'unknown',
            status: 'skipped',
            reason: 'Already in sync'
          });
          skippedCount++;
          continue;
        }

        // Prepare update data
        const updateData: Partial<FAQ> = {
          updatedAt: new Date()
        };

        // Update author if post has author
        if (mappedPost.author) {
          updateData.author = mappedPost.author;
        }

        // Update editor if post has editor
        if (mappedPost.editor) {
          updateData.editor = mappedPost.editor;
        }

        // Update the FAQ
        const updateResult = await faqsCollection.updateOne(
          { _id: faq._id },
          { $set: updateData }
        );

        if (updateResult.modifiedCount > 0) {
          results.push({
            faqId: faq._id?.toString() || 'unknown',
            status: 'updated',
            previousAuthor: faq.author,
            previousEditor: faq.editor,
            newAuthor: mappedPost.author || faq.author,
            newEditor: mappedPost.editor || faq.editor,
            blogTitle: mappedPost.title || 'Unknown'
          });
          updatedCount++;
        } else {
          results.push({
            faqId: faq._id?.toString() || 'unknown',
            status: 'skipped',
            reason: 'No changes needed'
          });
          skippedCount++;
        }
      } catch (error) {
        results.push({
          faqId: faq._id?.toString() || 'unknown',
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
        errorCount++;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Sync completed. ${updatedCount} FAQs updated, ${skippedCount} skipped, ${errorCount} errors.`,
      summary: {
        total: faqs.length,
        updated: updatedCount,
        skipped: skippedCount,
        errors: errorCount
      },
      results
    });
  } catch (error) {
    console.error('Error syncing FAQ authors:', error);
    return NextResponse.json(
      { error: 'Failed to sync FAQ authors', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}


