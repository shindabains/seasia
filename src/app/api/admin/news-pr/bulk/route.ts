import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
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
    // Use correct collection names matching the GET route
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const body = await request.json();
    const { action, newsPrIds } = body;

    if (!action || !newsPrIds || !Array.isArray(newsPrIds)) {
      return NextResponse.json(
        { error: 'Action and newsPrIds array are required' },
        { status: 400 }
      );
    }

    // Validate news-pr IDs
    const validIds = newsPrIds.filter(id => ObjectId.isValid(id));
    if (validIds.length === 0) {
      return NextResponse.json(
        { error: 'No valid news & PR IDs provided' },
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
      case 'delete':
        // Soft delete items from their respective collections
        let totalSoftDeleted = 0;

        // Find all items in both collections in parallel
        const deleteFilter: Record<string, unknown> = { _id: { $in: objectIds } };
        const [newsItems, pressReleaseItems] = await Promise.all([
          newsArticlesCollection.find(deleteFilter).toArray(),
          pressReleaseArticlesCollection.find(deleteFilter).toArray()
        ]);

        // Create sets of IDs found in each collection for efficient lookup
        const newsIds = new Set(newsItems.map(item => item._id.toString()));
        const pressReleaseIds = new Set(pressReleaseItems.map(item => item._id.toString()));

        // Soft delete items from their respective collections in parallel
        const softDeletePromises: Promise<unknown>[] = [];

        for (const objectId of objectIds) {
          const idString = objectId.toString();
          if (newsIds.has(idString)) {
            softDeletePromises.push(softDelete(newsArticlesCollection, objectId));
            totalSoftDeleted++;
          } else if (pressReleaseIds.has(idString)) {
            softDeletePromises.push(softDelete(pressReleaseArticlesCollection, objectId));
            totalSoftDeleted++;
          }
        }

        // Wait for all soft deletes to complete
        await Promise.all(softDeletePromises);

        return NextResponse.json({
          message: `${totalSoftDeleted} news & PR moved to trash successfully`
        });
      default:
        return NextResponse.json(
          { error: 'Invalid action. Supported actions: publish, unpublish, delete' },
          { status: 400 }
        );
    }

    // For publish: never publish future-dated items; move them to Scheduled instead.
    if (action === 'publish') {
      const filter: Record<string, unknown> = { _id: { $in: objectIds } };
      const [newsItems, prItems] = await Promise.all([
        newsArticlesCollection.find(filter).toArray(),
        pressReleaseArticlesCollection.find(filter).toArray()
      ]);

      const allItems = [...newsItems, ...prItems];
      const dueIds: ObjectId[] = [];
      const futureIds: ObjectId[] = [];
      for (const item of allItems) {
        const publishAt = parsePublishDateTime(item.publishDate, item.publishTime);
        if (publishAt && publishAt.getTime() > now.getTime()) {
          const oid = toObjectId(item._id);
          if (oid) futureIds.push(oid);
        } else {
          const oid = toObjectId(item._id);
          if (oid) dueIds.push(oid);
        }
      }

      const [dueNewsResult, duePrResult, futureNewsResult, futurePrResult] = await Promise.all([
        dueIds.length ? newsArticlesCollection.updateMany({ _id: { $in: dueIds } } as Record<string, unknown>, { $set: updateData }) : Promise.resolve({ modifiedCount: 0 } as { modifiedCount: number }),
        dueIds.length ? pressReleaseArticlesCollection.updateMany({ _id: { $in: dueIds } } as Record<string, unknown>, { $set: updateData }) : Promise.resolve({ modifiedCount: 0 } as { modifiedCount: number }),
        futureIds.length ? newsArticlesCollection.updateMany({ _id: { $in: futureIds } } as Record<string, unknown>, { $set: { status: 'Scheduled', indexed: false, updatedAt: now, lastModified: now } }) : Promise.resolve({ modifiedCount: 0 } as { modifiedCount: number }),
        futureIds.length ? pressReleaseArticlesCollection.updateMany({ _id: { $in: futureIds } } as Record<string, unknown>, { $set: { status: 'Scheduled', indexed: false, updatedAt: now, lastModified: now } }) : Promise.resolve({ modifiedCount: 0 } as { modifiedCount: number }),
      ]);

      const totalModified =
        (dueNewsResult.modifiedCount || 0) +
        (duePrResult.modifiedCount || 0) +
        (futureNewsResult.modifiedCount || 0) +
        (futurePrResult.modifiedCount || 0);

      return NextResponse.json({
        message: `${totalModified} news & PR updated successfully`,
        modifiedCount: totalModified
      });
    }

    // Update in both collections
    const updateFilter: Record<string, unknown> = { _id: { $in: objectIds } };
    const [newsPrResult, pressReleaseResult] = await Promise.all([
      newsArticlesCollection.updateMany(updateFilter, { $set: updateData }),
      pressReleaseArticlesCollection.updateMany(updateFilter, { $set: updateData })
    ]);

    const totalModified = newsPrResult.modifiedCount + pressReleaseResult.modifiedCount;

    return NextResponse.json({
      message: `${totalModified} news & PR updated successfully`,
      modifiedCount: totalModified
    });
  } catch (error) {
    console.error('Error performing bulk operation:', error);
    return NextResponse.json(
      { error: 'Failed to perform bulk operation' },
      { status: 500 }
    );
  }
}

