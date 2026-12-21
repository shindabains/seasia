import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { softDelete } from '@/lib/db/softDelete';
import { extractSEOFields, logSEOFields, validateSEOFields } from '@/lib/utils/seoUtils';
import { createActionDetails, extractChangedFields, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { isPostApproved } from '@/lib/utils/checkPostApproval';
import { normalizeRequestedStatus } from '@/lib/utils/publishSchedule';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const resolvedParams = await params;
    const thoughtLeadershipId = resolvedParams.id;

    if (!ObjectId.isValid(thoughtLeadershipId)) {
      return NextResponse.json(
        { error: 'Invalid thought leadership ID' },
        { status: 400 }
      );
    }

    const getFilter: Record<string, unknown> = { _id: new ObjectId(thoughtLeadershipId) };
    const thoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(getFilter);

    if (!thoughtLeadership) {
      return NextResponse.json(
        { error: 'Thought Leadership not found' },
        { status: 404 }
      );
    }

    // Convert ObjectId to string for JSON serialization
    const thoughtLeadershipWithStringId = {
      ...thoughtLeadership,
      _id: thoughtLeadership._id?.toString() || '',
    };

    return NextResponse.json({ thoughtLeadership: thoughtLeadershipWithStringId });
  } catch (error) {
    console.error('Error fetching thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to fetch thought leadership' },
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
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const resolvedParams = await params;
    const thoughtLeadershipId = resolvedParams.id;

    if (!ObjectId.isValid(thoughtLeadershipId)) {
      return NextResponse.json(
        { error: 'Invalid thought leadership ID' },
        { status: 400 }
      );
    }

    const body = await request.json() as Partial<BlogPost & { excerpt?: string; featuredImage?: string; featuredImageAlt?: string; tags?: string[] }>;

    const { title, slug, content, status } = body;

    // Only validate required fields when publishing (not for drafts)
    if (status === 'Published') {
      if (!title || !slug || !content) {
        return NextResponse.json(
          { error: 'Title, slug, and content are required for publishing' },
          { status: 400 }
        );
      }
    }

    // Check if another thought leadership with this slug already exists (only if slug is provided)
    if (slug) {
      const uniqueFilter: Record<string, unknown> = {
        slug,
        _id: { $ne: new ObjectId(thoughtLeadershipId) },
        isDeleted: { $ne: true } // Exclude soft-deleted items
      };
      const existingThoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(uniqueFilter);
      if (existingThoughtLeadership) {
        return NextResponse.json(
          { error: 'A thought leadership with this slug already exists' },
          { status: 400 }
        );
      }
    }

    // Get the existing thought leadership to preserve the views count
    const existingFilter: Record<string, unknown> = { _id: new ObjectId(thoughtLeadershipId) };
    const existingThoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(existingFilter);
    if (!existingThoughtLeadership) {
      return NextResponse.json(
        { error: 'Thought Leadership not found' },
        { status: 404 }
      );
    }

    const now = new Date();

    // Only Admin can bypass workflow. Authors/Editors require approval even for Admin-created or legacy posts.
    const createdByAdmin = (existingThoughtLeadership as BlogPost).createdByRole === 'Admin';
    const isEditingAsAdmin = session.user?.role === 'Admin';
    const postApproved = isEditingAsAdmin ? true : await isPostApproved(thoughtLeadershipId, 'thought');
    
    // If not approved, enforce rules: no-index and draft status
    let finalStatus = body.status!;
    const existingIndexed = existingThoughtLeadership.indexed ?? false;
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
        publishDate: (body.publishDate && String(body.publishDate).trim()) ? body.publishDate : (existingThoughtLeadership.publishDate || ''),
        publishTime: (body.publishTime && String(body.publishTime).trim()) ? body.publishTime : (existingThoughtLeadership.publishTime || ''),
        now,
      });
      finalStatus = normalized.finalStatus;
      if (finalStatus === 'Scheduled') {
        finalIndexed = false;
      }
    }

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
      author: body.author !== undefined ? body.author : (existingThoughtLeadership.author || ''),
      // Always preserve existing editor - never update from request body
      // Editor can only be changed through post ownership management feature
      editor: existingThoughtLeadership.editor || '',
      tags: body.tags || [],
      status: finalStatus,
      // Preserve original publish date when editing - only update if explicitly provided
      publishDate: (body.publishDate && String(body.publishDate).trim()) ? body.publishDate : (existingThoughtLeadership.publishDate || ''),
      publishTime: (body.publishTime && String(body.publishTime).trim()) ? body.publishTime : (existingThoughtLeadership.publishTime || ''),
      // Preserve existing views count instead of using body.views (which may be undefined)
      views: existingThoughtLeadership.views || 0,
      indexed: finalIndexed,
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

    const updateFilter: Record<string, unknown> = { _id: new ObjectId(thoughtLeadershipId) };
    const result = await thoughtLeadershipArticlesCollection.updateOne(updateFilter, { $set: updateData });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Thought Leadership not found' },
        { status: 404 }
      );
    }

    // Newsletter sending is now handled by frontend after redirect with 30-second delay
    // Removed automatic newsletter sending to allow frontend to control timing

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const filter: Record<string, unknown> = { _id: new ObjectId(thoughtLeadershipId) };
      const updatedThoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(filter);
      if (updatedThoughtLeadership) {
        const previousStatus = existingThoughtLeadership.status;
        const newStatus = body.status || existingThoughtLeadership.status;
        const statusChange = previousStatus !== newStatus ? `${previousStatus} → ${newStatus}` : undefined;

        let actionType: 'update' | 'publish' | 'draft' = 'update';
        if (statusChange) {
          if (newStatus === 'Published') actionType = 'publish';
          else if (newStatus === 'Draft') actionType = 'draft';
        }

        const fieldsChanged = extractChangedFields(
          existingThoughtLeadership as unknown as Record<string, unknown>,
          body as Record<string, unknown>
        );

        const actionDetails = createActionDetails(
          actionType,
          updatedThoughtLeadership.title || 'Untitled Thought & Leadership',
          'thought',
          fieldsChanged.length > 0 ? fieldsChanged : undefined,
          statusChange
        );

        await logWorkRecord({
          userId: session.user.id,
          userName: session.user.name,
          userEmail: session.user.email,
          moduleType: 'thought',
          actionType,
          objectId: thoughtLeadershipId,
          objectTitle: updatedThoughtLeadership.title || 'Untitled Thought & Leadership',
          ...(updatedThoughtLeadership.slug && { objectSlug: updatedThoughtLeadership.slug }),
          actionDetails,
          metadata: {
            ...(fieldsChanged.length > 0 && { fieldsChanged }),
            ...(statusChange && { status: statusChange }),
          },
          request,
        });
      }
    }

    return NextResponse.json({
      message: 'Thought Leadership updated successfully',
      thoughtLeadershipId: thoughtLeadershipId // Include thoughtLeadershipId in response for consistency
    });
  } catch (error) {
    console.error('Error updating thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to update thought leadership' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const resolvedParams = await params;
    const thoughtLeadershipId = resolvedParams.id;

    if (!ObjectId.isValid(thoughtLeadershipId)) {
      return NextResponse.json(
        { error: 'Invalid thought leadership ID' },
        { status: 400 }
      );
    }

    const thoughtLeadershipObjectId = new ObjectId(thoughtLeadershipId);

    // Soft delete the thought leadership
    const result = await softDelete(thoughtLeadershipArticlesCollection, thoughtLeadershipObjectId);

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Thought Leadership not found' },
        { status: 404 }
      );
    }

    // Get the thought leadership before deletion for logging
    const deleteFilter: Record<string, unknown> = { _id: thoughtLeadershipObjectId };
    const thoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(deleteFilter);

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email && thoughtLeadership) {
      const actionDetails = createActionDetails(
        'delete',
        thoughtLeadership.title || 'Untitled Thought & Leadership',
        'thought',
        undefined,
        undefined
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'thought',
        actionType: 'delete',
        objectId: thoughtLeadershipId,
        objectTitle: thoughtLeadership.title || 'Untitled Thought & Leadership',
        ...(thoughtLeadership.slug && { objectSlug: thoughtLeadership.slug }),
        actionDetails,
        request,
      });
    }

    return NextResponse.json({
      message: 'Thought Leadership moved to trash successfully'
    });
  } catch (error) {
    console.error('Error deleting thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to delete thought leadership' },
      { status: 500 }
    );
  }
}

