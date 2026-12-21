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
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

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
    const postType = searchParams.get('postType') || '';

    // Build base query
    const baseQuery: Record<string, unknown> & { $and?: Array<Record<string, unknown>> } = {};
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
      baseQuery.status = status;
    }

    if (author) {
      baseQuery.author = { $regex: author, $options: 'i' };
    }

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
        baseQuery.createdAt = dateQuery;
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
        baseQuery.author = {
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
      baseQuery.$and = andConditions;
    }

    // Add postType filter to baseQuery if specified (before excludeDeleted to avoid query conflicts)
    if (postType === 'News') {
      baseQuery.postType = 'News';
    } else if (postType === 'Press Release') {
      baseQuery.postType = 'Press Release';
    }

    // Apply exclude deleted filter
    const query = excludeDeleted(baseQuery);

    // Build sort
    const sort: Sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    let items: BlogPost[] = [];
    let total = 0;

    // Filter by postType if specified - query the appropriate collection
    if (postType === 'News') {
      // Fetch from news collection with postType filter already in query
      const [newsItems, newsCount] = await Promise.all([
        newsArticlesCollection.find(query).sort(sort).toArray(),
        newsArticlesCollection.countDocuments(query)
      ]);
      items = newsItems;
      total = newsCount;
    } else if (postType === 'Press Release') {
      // Fetch from press releases collection with postType filter already in query
      const [pressReleaseItems, pressReleaseCount] = await Promise.all([
        pressReleaseArticlesCollection.find(query).sort(sort).toArray(),
        pressReleaseArticlesCollection.countDocuments(query)
      ]);
      items = pressReleaseItems;
      total = pressReleaseCount;
    } else {
      // No postType filter - fetch from both collections (backward compatibility)
      const [newsArticlesItems, pressReleaseItems, newsArticlesTotal, pressReleaseTotal] = await Promise.all([
        newsArticlesCollection.find(query).sort(sort).toArray(),
        pressReleaseArticlesCollection.find(query).sort(sort).toArray(),
        newsArticlesCollection.countDocuments(query),
        pressReleaseArticlesCollection.countDocuments(query)
      ]);

      // Combine results
      const allItems = [...newsArticlesItems, ...pressReleaseItems];

      // Sort combined results
      const sortedItems = allItems.sort((a, b) => {
        const aValue = a[sortBy as keyof BlogPost];
        const bValue = b[sortBy as keyof BlogPost];

        // Handle undefined/null values
        if (aValue === undefined || aValue === null) {
          return sortOrder === 'desc' ? 1 : -1;
        }
        if (bValue === undefined || bValue === null) {
          return sortOrder === 'desc' ? -1 : 1;
        }

        // Handle Date objects
        if (aValue instanceof Date && bValue instanceof Date) {
          return sortOrder === 'desc'
            ? bValue.getTime() - aValue.getTime()
            : aValue.getTime() - bValue.getTime();
        }

        // Handle numeric comparison
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortOrder === 'desc' ? bValue - aValue : aValue - bValue;
        }

        // String comparison (for all other types)
        const aComparable = String(aValue);
        const bComparable = String(bValue);
        const comparison = aComparable.localeCompare(bComparable, undefined, {
          numeric: true,
          sensitivity: 'base'
        });

        return sortOrder === 'desc' ? -comparison : comparison;
      });

      items = sortedItems;
      total = newsArticlesTotal + pressReleaseTotal;
    }

    // Apply pagination
    const skip = (page - 1) * limit;
    const paginatedItems = items.slice(skip, skip + limit);

    // Convert ObjectIds to strings for JSON serialization
    // For published posts, always show the actual indexed status from database
    // For draft/unpublished posts, only show indexed if approved (to prevent false positives)
    const newsPrWithStringIds = await Promise.all(
      paginatedItems.map(async (item) => {
        const itemId = item._id?.toString() || '';
        const itemWithExtras = item as BlogPost & { createdByRole?: 'Author' | 'Editor' | 'Admin'; indexed?: boolean };
        const isPublished = itemWithExtras.status === 'Published';

        // For published posts, always show the actual indexed status from database
        // This ensures that posts that are actually indexed show correctly
        if (isPublished) {
          return {
            ...item,
            _id: itemId,
            indexed: itemWithExtras.indexed ?? false
          };
        }

        // For non-published posts, check approval status
        // Only show indexed if the post is approved (to prevent showing indexed for unapproved drafts)
        const createdByAdmin = itemWithExtras.createdByRole === 'Admin';
        const isAdminSession = session.user?.role === 'Admin';
        const isApproved = createdByAdmin || isAdminSession ? true : await isPostApproved(itemId, 'news-pr');

        // If not approved, force indexed to false (for draft/unpublished posts)
        const finalIndexed = isApproved ? (itemWithExtras.indexed ?? false) : false;

        return {
          ...item,
          _id: itemId,
          indexed: finalIndexed
        };
      })
    );

    return NextResponse.json({
      newsPr: newsPrWithStringIds,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news & PR' },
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

    const { title, slug, content, status, postType } = body;
    const isPressRelease = postType === 'Press Release';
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

    // Determine which collection to use based on postType
    const targetCollection = isPressRelease
      ? db.collection<BlogPost>('press_release_articles')
      : db.collection<BlogPost>('news_articles');

    // Also get the other collection for slug uniqueness check
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

    // Only validate required fields when publishing (not for drafts)
    if (status === 'Published') {
      if (!title || !slug || !content) {
        return NextResponse.json(
          { error: 'Title, slug, and content are required for publishing' },
          { status: 400 }
        );
      }
    }

    // Check if slug already exists in either collection (only if slug is provided)
    if (slug) {
      const [existingNewsArticle, existingPressRelease] = await Promise.all([
        newsArticlesCollection.findOne({ slug }),
        pressReleaseArticlesCollection.findOne({ slug })
      ]);

      if (existingNewsArticle || existingPressRelease) {
        return NextResponse.json(
          { error: 'A news & PR with this slug already exists' },
          { status: 400 }
        );
      }
    }

    const sessionEditor = (session.user?.name || session.user?.email || '').toString();

    // Extract and validate SEO fields using utility function
    const seoFields = extractSEOFields(body);
    const seoValidation = validateSEOFields(seoFields);

    // Log SEO fields for debugging
    logSEOFields('API POST - Received', seoFields);

    // Log validation warnings (but don't block creation)
    if (!seoValidation.isValid) {
      console.warn('🔍 SEO Validation warnings:', seoValidation.errors);
    }

    const newsPrData = {
      title: body.title,
      slug: body.slug,
      content: body.content,
      excerpt: body.excerpt || '',
      featuredImage: body.featuredImage || '',
      featuredImageAlt: body.featuredImageAlt || '',
      // Author selected from dropdown (authors-offical-data)
      author: body.author || '',
      // Editor fixed to active session user
      editor: sessionEditor,
      tags: body.tags || [],
      status: finalStatus,
      publishDate: body.publishDate || '',
      publishTime: body.publishTime || '',
      views: body.views || 0,
      // Admin-created posts published directly should be indexed immediately
      // All other posts remain no-index until workflow approval
      indexed: finalStatus === 'Scheduled' ? false : (isAdminCreator && isPublishing),
      postType: body.postType || 'News',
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

    const result = await targetCollection.insertOne(newsPrData);

    // Newsletter sending is now handled by frontend after redirect with 30-second delay
    // Removed automatic newsletter sending to allow frontend to control timing

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const actionType = body.status === 'Published' ? 'publish' : 'create';
      const actionDetails = createActionDetails(
        actionType,
        body.title || 'Untitled News-PR',
        'news',
        undefined,
        body.status
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'news',
        actionType,
        objectId: result.insertedId.toString(),
        objectTitle: body.title || 'Untitled News-PR',
        objectSlug: body.slug,
        actionDetails,
        metadata: {
          status: body.status,
        },
        request,
      });
    }

    return NextResponse.json({
      message: isPressRelease ? 'Press Release created successfully' : 'News & PR created successfully',
      newsPrId: result.insertedId.toString()
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating news-pr:', error);
    return NextResponse.json(
      { error: 'Failed to create news & PR' },
      { status: 500 }
    );
  }
}

