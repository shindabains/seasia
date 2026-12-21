import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { sendNewsletterToSubscribers } from '@/lib/email/sendgrid';
import { softDelete } from '@/lib/db/softDelete';
import { parsePublishDateTime } from '@/lib/utils/publishSchedule';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

function toObjectId(id: unknown): ObjectId | null {
  if (id instanceof ObjectId) return id;
  if (typeof id === 'string' && ObjectId.isValid(id)) return new ObjectId(id);
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    const body = await request.json();
    const { action, blogIds } = body;

    if (!action || !blogIds || !Array.isArray(blogIds)) {
      return NextResponse.json(
        { error: 'Action and blogIds array are required' },
        { status: 400 }
      );
    }

    // Validate blog IDs
    const validIds = blogIds.filter(id => ObjectId.isValid(id));
    if (validIds.length === 0) {
      return NextResponse.json(
        { error: 'No valid blog IDs provided' },
        { status: 400 }
      );
    }

    const objectIds = validIds.map(id => new ObjectId(id));
    const now = new Date();

    let updateData: Partial<BlogPost> = {};

    switch (action) {
      case 'publish':
        updateData = {
          status: 'Published',
          updatedAt: now,
          lastModified: now
        };
        break;
      case 'unpublish':
        updateData = {
          status: 'Draft',
          updatedAt: now,
          lastModified: now
        };
        break;
      case 'delete': {
        // Soft delete blogs (move to trash) instead of permanent delete
        let totalSoftDeleted = 0;

        for (const objectId of objectIds) {
          const result = await softDelete(blogsCollection, objectId);
          if (result.matchedCount > 0) {
            totalSoftDeleted++;
          }
        }

        // Note: We intentionally do NOT delete related FAQs here.
        // FAQs stay intact and are only removed on permanent delete from trash.

        return NextResponse.json({
          message: `${totalSoftDeleted} blogs moved to trash successfully`,
          modifiedCount: totalSoftDeleted
        });
      }
      default:
        return NextResponse.json(
          { error: 'Invalid action. Supported actions: publish, unpublish, delete' },
          { status: 400 }
        );
    }

    // For publish action, check which items are newly published and send newsletters
    if (action === 'publish') {
      // Get items before update to check their current status
      const findFilter: Record<string, unknown> = { _id: { $in: objectIds } };
      const itemsBeforeUpdate = await blogsCollection.find(findFilter).toArray();
      const dueIds: ObjectId[] = [];
      const futureIds: ObjectId[] = [];
      for (const item of itemsBeforeUpdate) {
        const publishAt = parsePublishDateTime(item.publishDate, item.publishTime);
        if (publishAt && publishAt.getTime() > now.getTime()) {
          const oid = toObjectId(item._id);
          if (oid) futureIds.push(oid);
        } else {
          const oid = toObjectId(item._id);
          if (oid) dueIds.push(oid);
        }
      }
      
      // Filter items that are newly being published (not already Published)
      const newlyPublishedItems = itemsBeforeUpdate.filter(
        item => item.status !== 'Published' && !(parsePublishDateTime(item.publishDate, item.publishTime)?.getTime() > now.getTime())
      );
      
      // Update: due items -> Published, future items -> Scheduled (never publish early)
      const [dueResult, futureResult] = await Promise.all([
        dueIds.length
          ? blogsCollection.updateMany({ _id: { $in: dueIds } } as Record<string, unknown>, { $set: updateData })
          : Promise.resolve({ modifiedCount: 0 } as { modifiedCount: number }),
        futureIds.length
          ? blogsCollection.updateMany(
              { _id: { $in: futureIds } } as Record<string, unknown>,
              { $set: { status: 'Scheduled', indexed: false, updatedAt: now, lastModified: now } }
            )
          : Promise.resolve({ modifiedCount: 0 } as { modifiedCount: number }),
      ]);
      
      // Send newsletters for newly published items (don't block response)
      if (newlyPublishedItems.length > 0) {
        const updatedItemsFilter: Record<string, unknown> = { 
          _id: { $in: newlyPublishedItems.map(item => item._id) } 
        };
        const updatedItems = await blogsCollection.find(updatedItemsFilter).toArray();
        
        // Send newsletters in background (don't await)
        updatedItems.forEach(item => {
          sendNewsletterToSubscribers({
            title: item.title || '',
            slug: item.slug || '',
            ...(item.excerpt && { excerpt: item.excerpt }),
            ...(item.featuredImage && { featuredImage: item.featuredImage }),
            ...(item.publishDate && { publishDate: item.publishDate }),
            ...(item.author && { author: item.author }),
            ...(item.tags && { tags: item.tags }),
            contentType: 'blog',
          }).catch(err => {
            console.error(`Failed to send newsletter for blog ${item._id}:`, err);
          });
        });
      }
      
      const totalModified = (dueResult.modifiedCount || 0) + (futureResult.modifiedCount || 0);
      return NextResponse.json({
        message: `${totalModified} blogs updated successfully`,
        modifiedCount: totalModified
      });
    }

    const updateFilter: Record<string, unknown> = { _id: { $in: objectIds } };
    const result = await blogsCollection.updateMany(
      updateFilter,
      { $set: updateData }
    );

    return NextResponse.json({
      message: `${result.modifiedCount} blogs updated successfully`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error('Error performing bulk operation:', error);
    return NextResponse.json(
      { error: 'Failed to perform bulk operation' },
      { status: 500 }
    );
  }
}
