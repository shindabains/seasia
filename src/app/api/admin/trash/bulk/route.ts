import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogCategory, BlogPost, TestimonialEntry } from '@/lib/db/models';
import { permanentDelete, restoreSoftDeleted } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Bulk operations for trash items
 * Supports: restore, permanent delete
 * Item types: Categories, Testimonials, Blogs, Thought Leadership, News & PR
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { action, itemIds, itemType } = body;

    if (!action || !itemIds || !Array.isArray(itemIds) || itemIds.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request. action, itemIds (array) are required.' },
        { status: 400 }
      );
    }

    if (!['restore', 'delete'].includes(action)) {
      return NextResponse.json(
        { error: 'Invalid action. Must be "restore" or "delete".' },
        { status: 400 }
      );
    }

    // Only admins can permanently delete
    if (action === 'delete' && session.user?.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Insufficient permissions. Only admins can permanently delete items.' },
        { status: 403 }
      );
    }

    const db = await getDatabase();
    const type = itemType || 'Category';
    const results = {
      success: 0,
      failed: 0,
      errors: [] as string[]
    };

    // Handle Category bulk operations
    if (type === 'Category') {
      const collection = db.collection<BlogCategory>('blog_categories');

      for (const itemId of itemIds) {
        if (!ObjectId.isValid(itemId)) {
          results.failed++;
          results.errors.push(`Invalid ID: ${itemId}`);
          continue;
        }

        try {
          const objectId = new ObjectId(itemId);
          const categoryFilter: Record<string, unknown> = { _id: objectId };
          const category = await collection.findOne(categoryFilter);

          if (!category) {
            results.failed++;
            results.errors.push(`Category ${itemId} not found`);
            continue;
          }

          if (action === 'restore') {
            if (!category.isDeleted) {
              results.failed++;
              results.errors.push(`Category ${itemId} is not deleted`);
              continue;
            }
            const result = await restoreSoftDeleted(collection, objectId);
            if (result.matchedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to restore ${itemId}`);
            }
          } else if (action === 'delete') {
            if (!category.isDeleted) {
              results.failed++;
              results.errors.push(`Category ${itemId} is not deleted`);
              continue;
            }
            const result = await permanentDelete(collection, objectId);
            if (result.deletedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to delete ${itemId}`);
            }
          }
        } catch (error) {
          results.failed++;
          results.errors.push(
            error instanceof Error ? error.message : `Error processing ${itemId}`
          );
        }
      }
    } else if (type === 'Testimonial') {
      const collection = db.collection<TestimonialEntry>('testimonial_entries');

      for (const itemId of itemIds) {
        if (!ObjectId.isValid(itemId)) {
          results.failed++;
          results.errors.push(`Invalid ID: ${itemId}`);
          continue;
        }

        try {
          const objectId = new ObjectId(itemId);
          const testimonialFilter: Record<string, unknown> = { _id: objectId };
          const testimonial = await collection.findOne(testimonialFilter);

          if (!testimonial) {
            results.failed++;
            results.errors.push(`Testimonial ${itemId} not found`);
            continue;
          }

          if (action === 'restore') {
            if (!testimonial.isDeleted) {
              results.failed++;
              results.errors.push(`Testimonial ${itemId} is not deleted`);
              continue;
            }
            const result = await restoreSoftDeleted(collection, objectId);
            if (result.matchedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to restore ${itemId}`);
            }
          } else if (action === 'delete') {
            if (!testimonial.isDeleted) {
              results.failed++;
              results.errors.push(`Testimonial ${itemId} is not deleted`);
              continue;
            }
            const result = await permanentDelete(collection, objectId);
            if (result.deletedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to delete ${itemId}`);
            }
          }
        } catch (error) {
          results.failed++;
          results.errors.push(
            error instanceof Error ? error.message : `Error processing ${itemId}`
          );
        }
      }
    } else if (type === 'Blog') {
      const collection = db.collection<BlogPost>('blogs');

      for (const itemId of itemIds) {
        if (!ObjectId.isValid(itemId)) {
          results.failed++;
          results.errors.push(`Invalid ID: ${itemId}`);
          continue;
        }

        try {
          const objectId = new ObjectId(itemId);
          const blogFilter: Record<string, unknown> = { _id: objectId };
          const blog = await collection.findOne(blogFilter);

          if (!blog) {
            results.failed++;
            results.errors.push(`Blog ${itemId} not found`);
            continue;
          }

          if (action === 'restore') {
            if (!blog.isDeleted) {
              results.failed++;
              results.errors.push(`Blog ${itemId} is not deleted`);
              continue;
            }
            const result = await restoreSoftDeleted(collection, objectId);
            if (result.matchedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to restore ${itemId}`);
            }
          } else if (action === 'delete') {
            if (!blog.isDeleted) {
              results.failed++;
              results.errors.push(`Blog ${itemId} is not deleted`);
              continue;
            }
            const result = await permanentDelete(collection, objectId);
            if (result.deletedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to delete ${itemId}`);
            }
          }
        } catch (error) {
          results.failed++;
          results.errors.push(
            error instanceof Error ? error.message : `Error processing ${itemId}`
          );
        }
      }
    } else if (type === 'Thought Leadership') {
      const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

      for (const itemId of itemIds) {
        if (!ObjectId.isValid(itemId)) {
          results.failed++;
          results.errors.push(`Invalid ID: ${itemId}`);
          continue;
        }

        try {
          const objectId = new ObjectId(itemId);
          const thoughtLeadershipFilter: Record<string, unknown> = { _id: objectId };
          const thoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(thoughtLeadershipFilter);

          if (!thoughtLeadership) {
            results.failed++;
            results.errors.push(`Thought Leadership ${itemId} not found`);
            continue;
          }

          if (action === 'restore') {
            if (!thoughtLeadership.isDeleted) {
              results.failed++;
              results.errors.push(`Thought Leadership ${itemId} is not deleted`);
              continue;
            }
            const result = await restoreSoftDeleted(thoughtLeadershipArticlesCollection, objectId);
            if (result.matchedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to restore ${itemId}`);
            }
          } else if (action === 'delete') {
            if (!thoughtLeadership.isDeleted) {
              results.failed++;
              results.errors.push(`Thought Leadership ${itemId} is not deleted`);
              continue;
            }
            const result = await permanentDelete(thoughtLeadershipArticlesCollection, objectId);
            if (result.deletedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to delete ${itemId}`);
            }
          }
        } catch (error) {
          results.failed++;
          results.errors.push(
            error instanceof Error ? error.message : `Error processing ${itemId}`
          );
        }
      }
    } else if (type === 'News & PR' || type === 'News-PR') {
      const newsArticlesCollection = db.collection<BlogPost>('news_articles');
      const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

      for (const itemId of itemIds) {
        if (!ObjectId.isValid(itemId)) {
          results.failed++;
          results.errors.push(`Invalid ID: ${itemId}`);
          continue;
        }

        try {
          const objectId = new ObjectId(itemId);

          // Check both collections to find the item
          const newsPrFilter: Record<string, unknown> = { _id: objectId };
          const [newsArticle, pressRelease] = await Promise.all([
            newsArticlesCollection.findOne(newsPrFilter),
            pressReleaseArticlesCollection.findOne(newsPrFilter)
          ]);

          const item = newsArticle || pressRelease;

          if (!item) {
            results.failed++;
            results.errors.push(`News & PR ${itemId} not found`);
            continue;
          }

          // Determine target collection
          const targetCollection = newsArticle ? newsArticlesCollection : pressReleaseArticlesCollection;

          if (action === 'restore') {
            if (!item.isDeleted) {
              results.failed++;
              results.errors.push(`News & PR ${itemId} is not deleted`);
              continue;
            }
            const result = await restoreSoftDeleted(targetCollection, objectId);
            if (result.matchedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to restore ${itemId}`);
            }
          } else if (action === 'delete') {
            if (!item.isDeleted) {
              results.failed++;
              results.errors.push(`News & PR ${itemId} is not deleted`);
              continue;
            }
            const result = await permanentDelete(targetCollection, objectId);
            if (result.deletedCount) {
              results.success++;
            } else {
              results.failed++;
              results.errors.push(`Failed to delete ${itemId}`);
            }
          }
        } catch (error) {
          results.failed++;
          results.errors.push(
            error instanceof Error ? error.message : `Error processing ${itemId}`
          );
        }
      }
    } else {
      return NextResponse.json(
        { error: `Bulk operations not implemented for item type: ${type}` },
        { status: 501 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Bulk ${action} completed`,
      results: {
        total: itemIds.length,
        success: results.success,
        failed: results.failed,
        errors: results.errors.slice(0, 10) // Limit error messages
      }
    });
  } catch (error) {
    console.error('Error in bulk operation:', error);
    return NextResponse.json(
      { error: 'Failed to process bulk operation' },
      { status: 500 }
    );
  }
}



