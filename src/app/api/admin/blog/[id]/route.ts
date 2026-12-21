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
import { revalidatePath } from 'next/cache';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    const resolvedParams = await params;
    const blogId = resolvedParams.id;

    if (!ObjectId.isValid(blogId)) {
      return NextResponse.json(
        { error: 'Invalid blog ID' },
        { status: 400 }
      );
    }

    const getFilter: Record<string, unknown> = { _id: new ObjectId(blogId) };
    const blog = await blogsCollection.findOne(getFilter);

    if (!blog) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    // Convert ObjectId to string for JSON serialization
    const blogWithStringId = {
      ...blog,
      _id: blog._id?.toString() || '',
    };

    return NextResponse.json({ blog: blogWithStringId });
  } catch (error) {
    console.error('Error fetching blog:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog' },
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
    const blogsCollection = db.collection<BlogPost>('blogs');

    const resolvedParams = await params;
    const blogId = resolvedParams.id;

    if (!ObjectId.isValid(blogId)) {
      return NextResponse.json(
        { error: 'Invalid blog ID' },
        { status: 400 }
      );
    }

    const body = await request.json() as Partial<BlogPost & { excerpt?: string; featuredImage?: string; featuredImageAlt?: string; tags?: string[] }>;

    const { title, slug, content, author, blogType, status } = body;

    // Only validate required fields when publishing (not for drafts)
    if (status === 'Published') {
      if (!title || !slug || !content) {
        return NextResponse.json(
          { error: 'Title, slug, and content are required for publishing' },
          { status: 400 }
        );
      }

      // Author is required only for blog posts, not for news
      if (!author && blogType === 'Post') {
        return NextResponse.json(
          { error: 'Author is required for blog posts' },
          { status: 400 }
        );
      }
    }

    // Check if another blog with this slug already exists (only if slug is provided)
    if (slug) {
      const uniqueFilter: Record<string, unknown> = {
        slug,
        _id: { $ne: new ObjectId(blogId) }
      };
      const existingBlog = await blogsCollection.findOne(uniqueFilter);
      if (existingBlog) {
        return NextResponse.json(
          { error: 'A blog with this slug already exists' },
          { status: 400 }
        );
      }
    }

    // Get the existing blog to preserve the views count
    const existingBlogFilter: Record<string, unknown> = { _id: new ObjectId(blogId) };
    const existingBlog = await blogsCollection.findOne(existingBlogFilter);
    if (!existingBlog) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    const now = new Date();

    // Only Admin can bypass workflow. Authors/Editors require approval even for Admin-created or legacy posts.
    const createdByAdmin = (existingBlog as BlogPost).createdByRole === 'Admin';
    const isEditingAsAdmin = session.user?.role === 'Admin';
    const postApproved = isEditingAsAdmin ? true : await isPostApproved(blogId, 'blog');
    
    // If not approved, enforce rules: no-index and draft status
    let finalStatus = body.status!;
    let finalIndexed = body.indexed ?? existingBlog.indexed ?? false;
    
    if (!postApproved) {
      // Unapproved posts must be draft and no-index
      if (finalStatus !== 'Draft') {
        finalStatus = 'Draft';
      }
      finalIndexed = false;
    } else {
      // Approved posts can use the provided status and indexed value
      // Admins can always change indexed status
      // Editors can change indexed status for all published posts (published = already approved)
      const isAdmin = session.user?.role === 'Admin';
      const isEditor = session.user?.role === 'Editor';
      const isPublished = finalStatus === 'Published';
      
      if (!isAdmin) {
        if (isEditor && isPublished) {
          // Editor can change indexed status for all published posts
          // If a post is published, it's considered approved (otherwise it wouldn't be published)
          finalIndexed = body.indexed ?? existingBlog.indexed ?? false;
        } else {
          // Non-admins (non-editors or editors editing non-published posts) preserve existing indexed status
          finalIndexed = existingBlog.indexed ?? false;
        }
      }
    }

    // If Admin publishes (either creator or current editor), index immediately
    if ((createdByAdmin || isEditingAsAdmin) && finalStatus === 'Published') {
      finalIndexed = true;
    }

    // Scheduling guard: future publish date must never be Published.
    // Only apply scheduling when the post is approved (or edited by Admin).
    if (postApproved) {
      const normalized = normalizeRequestedStatus({
        requestedStatus: finalStatus,
        publishDate: (body.publishDate && String(body.publishDate).trim()) ? body.publishDate : (existingBlog.publishDate || ''),
        publishTime: (body.publishTime && String(body.publishTime).trim()) ? body.publishTime : (existingBlog.publishTime || ''),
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
      author: body.author !== undefined ? body.author : (existingBlog.author || ''),
      tags: body.tags || [],
      status: finalStatus,
      // Preserve original publish date when editing - only update if explicitly provided
      publishDate: (body.publishDate && String(body.publishDate).trim()) ? body.publishDate : (existingBlog.publishDate || ''),
      publishTime: (body.publishTime && String(body.publishTime).trim()) ? body.publishTime : (existingBlog.publishTime || ''),
      blogType: body.blogType || 'Post',
      // Always preserve existing editor - never update from request body
      // Editor can only be changed through post ownership management feature
      editor: existingBlog.editor || '',
      // Preserve existing views count instead of using body.views (which may be undefined)
      views: existingBlog.views || 0,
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



    const updateFilter: Record<string, unknown> = { _id: new ObjectId(blogId) };
    const result = await blogsCollection.updateOne(updateFilter, { $set: updateData });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    // Verify the update by reading back the document
    const findFilter: Record<string, unknown> = { _id: new ObjectId(blogId) };
    const updatedBlog = await blogsCollection.findOne(findFilter);
    console.warn('🔍 API PUT - Verification - Retrieved after update:', {
      seoFields: {
        metaTitle: updatedBlog?.metaTitle,
        metaDescription: updatedBlog?.metaDescription,
        focusKeywords: updatedBlog?.focusKeywords,
        canonicalUrl: updatedBlog?.canonicalUrl,
        ogTitle: updatedBlog?.ogTitle,
        ogDescription: updatedBlog?.ogDescription,
        ogImage: updatedBlog?.ogImage,
        twitterTitle: updatedBlog?.twitterTitle,
        twitterDescription: updatedBlog?.twitterDescription,
        twitterImage: updatedBlog?.twitterImage,
        schemaMarkup: updatedBlog?.schemaMarkup,
        enableSchema: updatedBlog?.enableSchema
      }
    });

    // Newsletter sending is now handled by frontend after redirect with 30-second delay
    // Removed automatic newsletter sending to allow frontend to control timing

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email && updatedBlog) {
      const previousStatus = existingBlog.status;
      const newStatus = body.status || existingBlog.status;
      const statusChange = previousStatus !== newStatus ? `${previousStatus} → ${newStatus}` : undefined;

      // Determine action type
      let actionType: 'update' | 'publish' | 'draft' = 'update';
      if (statusChange) {
        if (newStatus === 'Published') actionType = 'publish';
        else if (newStatus === 'Draft') actionType = 'draft';
      }

      const fieldsChanged = extractChangedFields(
        existingBlog as unknown as Record<string, unknown>,
        body as Record<string, unknown>
      );

      const actionDetails = createActionDetails(
        actionType,
        updatedBlog.title || 'Untitled Blog',
        'blog',
        fieldsChanged.length > 0 ? fieldsChanged : undefined,
        statusChange
      );

      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'blog',
        actionType,
        objectId: blogId,
        objectTitle: updatedBlog.title || 'Untitled Blog',
        ...(updatedBlog.slug && { objectSlug: updatedBlog.slug }),
        actionDetails,
        metadata: {
          ...(fieldsChanged.length > 0 && { fieldsChanged }),
          ...(statusChange && { status: statusChange }),
        },
        request,
      });
    }

    // Revalidate the blog detail page to show updated content immediately
    if (updatedBlog?.slug) {
      revalidatePath(`/blog/${updatedBlog.slug}`);
      revalidatePath('/blog'); // Also revalidate the blog listing page
    }

    return NextResponse.json({
      message: 'Blog updated successfully',
      blogId: blogId // Include blogId in response for consistency
    });
  } catch (error) {
    console.error('Error updating blog:', error);
    return NextResponse.json(
      { error: 'Failed to update blog' },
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
    const blogsCollection = db.collection<BlogPost>('blogs');

    const resolvedParams = await params;
    const blogId = resolvedParams.id;

    if (!ObjectId.isValid(blogId)) {
      return NextResponse.json(
        { error: 'Invalid blog ID' },
        { status: 400 }
      );
    }

    // Get the blog first to retrieve its slug for FAQ cleanup
    const blogObjectId = new ObjectId(blogId);
    const blogFilter: Record<string, unknown> = { _id: blogObjectId };
    const blog = await blogsCollection.findOne(blogFilter);

    if (!blog) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }



    // Soft delete the blog
    const result = await softDelete(blogsCollection, blogObjectId);

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    // Note: We don't delete related FAQs when soft deleting - they remain accessible
    // FAQs will only be permanently deleted when the blog is permanently deleted from trash

    // Revalidate to remove deleted blog from frontend immediately
    if (blog?.slug) {
      revalidatePath(`/blog/${blog.slug}`);
      revalidatePath('/blog'); // Also revalidate the blog listing page
    }

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email && blog) {
      const actionDetails = createActionDetails(
        'delete',
        blog.title || 'Untitled Blog',
        'blog',
        undefined,
        undefined
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'blog',
        actionType: 'delete',
        objectId: blogId,
        objectTitle: blog.title || 'Untitled Blog',
        ...(blog.slug && { objectSlug: blog.slug }),
        actionDetails,
        request,
      });
    }

    return NextResponse.json({
      message: 'Blog moved to trash successfully'
    });
  } catch (error) {
    console.error('Error deleting blog:', error);
    return NextResponse.json(
      { error: 'Failed to delete blog' },
      { status: 500 }
    );
  }
}
