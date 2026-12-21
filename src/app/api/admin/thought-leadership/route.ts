import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import { extractSEOFields, logSEOFields, validateSEOFields } from '@/lib/utils/seoUtils';
import { createActionDetails, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { isPostApproved } from '@/lib/utils/checkPostApproval';
import { escapeRegex } from '@/lib/utils/escapeRegex';
import { normalizeRequestedStatus } from '@/lib/utils/publishSchedule';
import type { Sort } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Enforce authentication and role-based filtering
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const author = searchParams.get('author') || '';
    const dateRange = searchParams.get('dateRange') || '';
    const dateFrom = searchParams.get('dateFrom') || '';
    const dateTo = searchParams.get('dateTo') || '';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    // Build query
    let query: Record<string, unknown> & { $and?: Array<Record<string, unknown>> } = {};
    const andConditions: Array<Record<string, unknown>> = [];

    const searchQuery = search.trim();
    if (searchQuery) {
      const escaped = escapeRegex(searchQuery);
      andConditions.push({
        $or: [
          { slug: { $regex: escaped, $options: 'i' } },
          { title: { $regex: escaped, $options: 'i' } },
          { tags: { $in: [new RegExp(escaped, 'i')] } }
        ]
      });
    }

    if (status) {
      query.status = status;
    }

    if (author) {
      query.author = { $regex: author, $options: 'i' };
    }

    // Exclude soft-deleted items by default
    query = excludeDeleted(query);

    // Handle date range filtering
    if (dateFrom || dateTo || dateRange) {
      const dateQuery: Record<string, unknown> = {};

      if (dateFrom) {
        dateQuery.$gte = new Date(dateFrom);
      }

      if (dateTo) {
        dateQuery.$lte = new Date(dateTo);
      }

      // Handle predefined date ranges
      if (dateRange && !dateFrom && !dateTo) {
        const now = new Date();
        switch (dateRange) {
          case 'Today':
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            dateQuery.$gte = today;
            dateQuery.$lt = new Date(today.getTime() + 24 * 60 * 60 * 1000);
            break;
          case 'This Week':
            const weekStart = new Date(now);
            weekStart.setDate(now.getDate() - now.getDay());
            weekStart.setHours(0, 0, 0, 0);
            dateQuery.$gte = weekStart;
            break;
          case 'This Month':
            const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
            dateQuery.$gte = monthStart;
            break;
          case 'Last 3 Months':
            const threeMonthsAgo = new Date(now);
            threeMonthsAgo.setMonth(now.getMonth() - 3);
            dateQuery.$gte = threeMonthsAgo;
            break;
        }
      }

      if (Object.keys(dateQuery).length > 0) {
        query.createdAt = dateQuery;
      }
    }

    // Role-based visibility: Admin sees all; Editor/Author see only their own
    const role = session.user?.role;
    if (role !== 'Admin') {
      const currentName = session.user?.name || '';
      const currentEmail = session.user?.email || '';
      const nameOrEmail = currentName || currentEmail;

      // For Authors: show posts where they are the author
      // For Editors: show posts where they are the editor OR where they are the author (if they created it)
      if (role === 'Author') {
        // Authors see posts where they are the author
        query.author = {
          $regex: nameOrEmail,
          $options: 'i'
        };
      } else if (role === 'Editor') {
        // Editors see posts where they are the editor OR where they are the author (if they created it)
        andConditions.push({
          $or: [
            { editor: { $regex: nameOrEmail, $options: 'i' } },
            { author: { $regex: nameOrEmail, $options: 'i' } }
          ]
        });
      } else {
        // Fallback: match either author or editor for other roles
        andConditions.push({
          $or: [
            { author: { $regex: nameOrEmail, $options: 'i' } },
            { editor: { $regex: nameOrEmail, $options: 'i' } }
          ]
        });
      }
    }

    if (andConditions.length > 0) {
      query.$and = andConditions;
    }

    // Build sort
    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const skip = (page - 1) * limit;

    const [thoughtLeadership, total] = await Promise.all([
      thoughtLeadershipArticlesCollection
        .find(query)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .toArray(),
      thoughtLeadershipArticlesCollection.countDocuments(query)
    ]);

    // Convert ObjectIds to strings for JSON serialization
    // For published posts, always show the actual indexed status from database
    // For draft/unpublished posts, only show indexed if approved (to prevent false positives)
    const thoughtLeadershipWithStringIds = await Promise.all(
      thoughtLeadership.map(async (item) => {
        const itemId = item._id?.toString() || '';
        const isPublished = item.status === 'Published';

        // For published posts, always show the actual indexed status from database
        // This ensures that posts that are actually indexed show correctly
        if (isPublished) {
          return {
            ...item,
            _id: itemId,
            indexed: item.indexed ?? false
          };
        }

        // For non-published posts, check approval status
        // Only show indexed if the post is approved (to prevent showing indexed for unapproved drafts)
        const createdByAdmin = item.createdByRole === 'Admin';
        const isAdminSession = session.user?.role === 'Admin';
        const isApproved = createdByAdmin || isAdminSession ? true : await isPostApproved(itemId, 'thought');

        // If not approved, force indexed to false (for draft/unpublished posts)
        const finalIndexed = isApproved ? (item.indexed ?? false) : false;

        return {
          ...item,
          _id: itemId,
          indexed: finalIndexed
        };
      })
    );

    return NextResponse.json({
      thoughtLeadership: thoughtLeadershipWithStringIds,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to fetch thought leadership' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const db = await getDatabase();
    const body = await request.json();

    const { title, slug, content, status } = body;
    const now = new Date();
    const sessionRole = session.user?.role;
    let createdByRole: 'Author' | 'Editor' | 'Admin' = 'Admin';
    if (sessionRole === 'Author' || sessionRole === 'Editor' || sessionRole === 'Admin') {
      createdByRole = sessionRole;
    }
    const isAdminCreator = createdByRole === 'Admin';
    const { finalStatus } = normalizeRequestedStatus({
      requestedStatus: body.status || 'Draft',
      publishDate: body.publishDate,
      publishTime: body.publishTime,
      now,
    });
    const isPublishing = finalStatus === 'Published';

    // Only validate required fields when publishing (not for drafts)
    if (status === 'Published') {
      if (!title || !slug || !content) {
        return NextResponse.json(
          { error: 'Title, slug, and content are required for publishing' },
          { status: 400 }
        );
      }
    }

    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    // Check if slug already exists (only if slug is provided)
    if (slug) {
      const existingThoughtLeadership = await thoughtLeadershipArticlesCollection.findOne({ slug });
      if (existingThoughtLeadership) {
        return NextResponse.json(
          { error: 'A thought leadership with this slug already exists' },
          { status: 400 }
        );
      }
    }

    // Extract and validate SEO fields using utility function
    const seoFields = extractSEOFields(body);
    const seoValidation = validateSEOFields(seoFields);

    // Log SEO fields for debugging
    logSEOFields('API POST - Received', seoFields);

    // Log validation warnings (but don't block creation)
    if (!seoValidation.isValid) {
      console.warn('🔍 SEO Validation warnings:', seoValidation.errors);
    }

    const thoughtLeadershipData = {
      title: body.title,
      slug: body.slug,
      content: body.content,
      excerpt: body.excerpt || '',
      featuredImage: body.featuredImage || '',
      featuredImageAlt: body.featuredImageAlt || '',
      // Author from dropdown (selected from authors-offical-data)
      author: body.author || '',
      // Editor is the current session user
      editor: (session.user?.name || session.user?.email || '').toString(),
      tags: body.tags || [],
      status: finalStatus,
      publishDate: body.publishDate || '',
      publishTime: body.publishTime || '',
      views: body.views || 0,
      // Admin-created posts published directly should be indexed immediately
      // All other posts remain no-index until workflow approval
      indexed: finalStatus === 'Scheduled' ? false : (isAdminCreator && isPublishing),
      createdByRole,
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
      createdAt: now,
      updatedAt: now,
      lastModified: now,
    };

    const result = await thoughtLeadershipArticlesCollection.insertOne(thoughtLeadershipData);

    // Newsletter sending is now handled by frontend after redirect with 30-second delay
    // Removed automatic newsletter sending to allow frontend to control timing

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const actionType = body.status === 'Published' ? 'publish' : 'create';
      const actionDetails = createActionDetails(
        actionType,
        body.title || 'Untitled Thought & Leadership',
        'thought',
        undefined,
        body.status
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'thought',
        actionType,
        objectId: result.insertedId.toString(),
        objectTitle: body.title || 'Untitled Thought & Leadership',
        objectSlug: body.slug,
        actionDetails,
        metadata: {
          status: body.status,
        },
        request,
      });
    }

    return NextResponse.json({
      message: 'Thought Leadership created successfully',
      thoughtLeadershipId: result.insertedId.toString()
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating thought leadership:', error);
    return NextResponse.json(
      { error: 'Failed to create thought leadership' },
      { status: 500 }
    );
  }
}

