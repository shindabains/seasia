import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { softDelete } from '@/lib/db/softDelete';
import { extractSEOFields, logSEOFields, validateSEOFields } from '@/lib/utils/seoUtils';
import { isPostApproved } from '@/lib/utils/checkPostApproval';
import { normalizeRequestedStatus } from '@/lib/utils/publishSchedule';
import { getServerSession } from 'next-auth';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const resolvedParams = await params;
    const newsPrId = resolvedParams.id;

    if (!ObjectId.isValid(newsPrId)) {
      return NextResponse.json(
        { error: 'Invalid news & PR ID' },
        { status: 400 }
      );
    }

    const getFilter: Record<string, unknown> = { _id: new ObjectId(newsPrId) };

    // Check both collections
    const [newsArticle, pressRelease] = await Promise.all([
      newsArticlesCollection.findOne(getFilter),
      pressReleaseArticlesCollection.findOne(getFilter)
    ]);

    const item = newsArticle || pressRelease;

    if (!item) {
      return NextResponse.json(
        { error: 'News & PR not found' },
        { status: 404 }
      );
    }

    // Convert ObjectId to string for JSON serialization
    const newsPrWithStringId = {
      ...item,
      _id: item._id?.toString() || '',
    };

    return NextResponse.json({ newsPr: newsPrWithStringId });
  } catch (error) {
    console.error('Error fetching news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news & PR' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const resolvedParams = await params;
    const newsPrId = resolvedParams.id;

    if (!ObjectId.isValid(newsPrId)) {
      return NextResponse.json(
        { error: 'Invalid news & PR ID' },
        { status: 400 }
      );
    }

    const body = await request.json() as Partial<BlogPost & { excerpt?: string; featuredImage?: string; featuredImageAlt?: string; tags?: string[]; postType?: string }>;

    const { title, slug, content, status, postType } = body;
    const newPostType = postType || 'News';
    const isPressRelease = newPostType === 'Press Release';

    // Only validate required fields when publishing (not for drafts)
    if (status === 'Published') {
      if (!title || !slug || !content) {
        return NextResponse.json(
          { error: 'Title, slug, and content are required for publishing' },
          { status: 400 }
        );
      }
    }

    const newsPrObjectId = new ObjectId(newsPrId);
    const existingFilter: Record<string, unknown> = { _id: newsPrObjectId };

    // Find which collection the item is currently in
    const [existingNewsArticle, existingPressRelease] = await Promise.all([
      newsArticlesCollection.findOne(existingFilter),
      pressReleaseArticlesCollection.findOne(existingFilter)
    ]);

    const existingItem = existingNewsArticle || existingPressRelease;
    if (!existingItem) {
      return NextResponse.json(
        { error: 'News & PR not found' },
        { status: 404 }
      );
    }

    const wasPressRelease = (existingItem as unknown as { postType?: string }).postType === 'Press Release';
    const needsCollectionChange = wasPressRelease !== isPressRelease;

    // Check if slug already exists in either collection (excluding current item)
    if (slug) {
      const uniqueFilter: Record<string, unknown> = {
        slug,
        _id: { $ne: newsPrObjectId }
      };
      const [existingSlugNewsArticle, existingSlugPressRelease] = await Promise.all([
        newsArticlesCollection.findOne(uniqueFilter),
        pressReleaseArticlesCollection.findOne(uniqueFilter)
      ]);

      if (existingSlugNewsArticle || existingSlugPressRelease) {
        return NextResponse.json(
          { error: 'A news & PR with this slug already exists' },
          { status: 400 }
        );
      }
    }

    const now = new Date();

    // Only Admin can bypass workflow. Authors/Editors require approval even for Admin-created or legacy posts.
    const createdByAdmin = (existingItem as BlogPost).createdByRole === 'Admin';
    const isEditingAsAdmin = session.user?.role === 'Admin';
    const postApproved = isEditingAsAdmin ? true : await isPostApproved(newsPrId, 'news-pr');
    
    // If not approved, enforce rules: no-index and draft status
    let finalStatus = body.status!;
    const existingIndexed = (existingItem as unknown as { indexed?: boolean }).indexed ?? false;
    let finalIndexed = body.indexed ?? existingIndexed;
    
    if (!postApproved) {
      // Unapproved posts must be draft and no-index
      if (finalStatus !== 'Draft') {
        finalStatus = 'Draft';
      }
      finalIndexed = false;
    } else {
      // Approved posts can use the provided status and indexed value
      // But only admin can change indexed status
      if (session.user?.role !== 'Admin') {
        // Non-admins preserve existing indexed status
        finalIndexed = existingIndexed;
      }
    }

    // If Admin publishes (either creator or current editor), index immediately
    if ((createdByAdmin || isEditingAsAdmin) && finalStatus === 'Published') {
      finalIndexed = true;
    }

    // Scheduling guard: future publish date must never be Published.
    if (postApproved) {
      const normalized = normalizeRequestedStatus({
        requestedStatus: finalStatus,
        publishDate: (body.publishDate && String(body.publishDate).trim()) ? body.publishDate : (existingItem.publishDate || ''),
        publishTime: (body.publishTime && String(body.publishTime).trim()) ? body.publishTime : (existingItem.publishTime || ''), 
        now,
      });
      finalStatus = normalized.finalStatus;
      if (finalStatus === 'Scheduled') {
        finalIndexed = false;
      }
    }


    const normalizeDate = (date: unknown) => {
      if (typeof date !== 'string') return '';
      const match = date.match(/(\d{4})-(\d{2})-(\d{2})/);
      return match ? `${match[1]}-${match[2]}-${match[3]}` : '';
    };
    const normalizeTime = (time: unknown) => {
      if (typeof time !== 'string') return '';
      const match = time.match(/(\d{2}):(\d{2})/);
      return match ? `${match[1]}:${match[2]}` : '';
    };
    // Extract and validate SEO fields using utility function
    const seoFields = extractSEOFields(body);
    const seoValidation = validateSEOFields(seoFields);

    // Log SEO fields for debugging
    logSEOFields('API PUT - Received', seoFields);

    // Log validation warnings (but don't block update)
    if (!seoValidation.isValid) {
      console.warn('🔍 SEO Validation warnings:', seoValidation.errors);
    }

    const updateData: Omit<BlogPost, '_id' | 'createdAt'> = {
      title: body.title!,
      slug: body.slug!,
      content: body.content!,
      excerpt: body.excerpt || '',
      featuredImage: body.featuredImage || '',
      featuredImageAlt: body.featuredImageAlt || '',
      // Preserve existing author unless explicitly changed through ownership management
      author: body.author !== undefined ? body.author : ((existingItem as unknown as { author?: string }).author || ''),
      // Always preserve existing editor - never update from request body
      // Editor can only be changed through post ownership management feature
      editor: (existingItem as unknown as { editor?: string }).editor || '',
      tags: body.tags || [],
      status: finalStatus,
      // Preserve original publish date when editing - only update if explicitly provided
      publishDate: normalizeDate(body.publishDate) || normalizeDate(existingItem.publishDate) || '',
      publishTime: normalizeTime(body.publishTime) || normalizeTime(existingItem.publishTime) || '',
      indexed: finalIndexed,
      // Preserve existing views count instead of using body.views (which may be undefined)
      views: existingItem.views || 0,
      postType: newPostType,
      metaTitle: seoFields.metaTitle,
      metaDescription: seoFields.metaDescription,
      focusKeywords: seoFields.focusKeywords,
      canonicalUrl: seoFields.canonicalUrl,
      ogTitle: seoFields.ogTitle,
      ogDescription: seoFields.ogDescription,
      ogImage: seoFields.ogImage,
      twitterTitle: seoFields.twitterTitle,
      twitterDescription: seoFields.twitterDescription,
      twitterImage: seoFields.twitterImage,
      schemaMarkup: seoFields.schemaMarkup,
      enableSchema: seoFields.enableSchema ?? true,
      updatedAt: now,
      lastModified: now,
    };

    // Determine target collection
    const targetCollection = isPressRelease ? pressReleaseArticlesCollection : newsArticlesCollection;
    const sourceCollection = wasPressRelease ? pressReleaseArticlesCollection : newsArticlesCollection;

    if (needsCollectionChange) {
      // Move item to different collection
      // First, insert into new collection with updated data
      const insertData = {
        ...updateData,
        _id: newsPrObjectId,
        createdAt: existingItem.createdAt || now
      };
      await targetCollection.insertOne(insertData as unknown as BlogPost);

      // Then delete from old collection
      await sourceCollection.deleteOne(existingFilter);
    } else {
      // Update in same collection
      const updateFilter: Record<string, unknown> = { _id: newsPrObjectId };
      const result = await targetCollection.updateOne(updateFilter, { $set: updateData });

      if (result.matchedCount === 0) {
        return NextResponse.json(
          { error: 'News & PR not found' },
          { status: 404 }
        );
      }
    }

    // Newsletter sending is now handled by frontend after redirect with 30-second delay
    // Removed automatic newsletter sending to allow frontend to control timing

    return NextResponse.json({
      message: isPressRelease ? 'Press Release updated successfully' : 'News & PR updated successfully',
      newsPrId: newsPrId // Include newsPrId in response for consistency
    });
  } catch (error) {
    console.error('Error updating news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to update news & PR' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    const resolvedParams = await params;
    const newsPrId = resolvedParams.id;

    if (!ObjectId.isValid(newsPrId)) {
      return NextResponse.json(
        { error: 'Invalid news & PR ID' },
        { status: 400 }
      );
    }

    // Get the item first to determine which collection it belongs to
    const newsPrObjectId = new ObjectId(newsPrId);
    const itemFilter: Record<string, unknown> = { _id: newsPrObjectId };

    // Check both collections
    const [newsArticle, pressRelease] = await Promise.all([
      newsArticlesCollection.findOne(itemFilter),
      pressReleaseArticlesCollection.findOne(itemFilter)
    ]);

    const item = newsArticle || pressRelease;

    if (!item) {
      return NextResponse.json(
        { error: 'News & PR not found' },
        { status: 404 }
      );
    }

    // Check if already deleted
    if (item.isDeleted) {
      return NextResponse.json(
        { error: 'News & PR is already deleted' },
        { status: 400 }
      );
    }

    // Soft delete from the appropriate collection
    const targetCollection = newsArticle ? newsArticlesCollection : pressReleaseArticlesCollection;
    const deletedBy = session.user?.id || session.user?.email || session.user?.name || undefined;
    const result = await softDelete(targetCollection, newsPrObjectId, deletedBy);

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'News & PR not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'News & PR moved to trash successfully'
    });
  } catch (error) {
    console.error('Error deleting news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to delete news & PR' },
      { status: 500 }
    );
  }
}

