import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, FAQ, ServiceMeta } from '@/lib/db/models';
import { createActionDetails, logWorkRecord } from '@/lib/utils/workRecordLogger';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const mappedTo = searchParams.get('mappedTo') || '';
    const blogSlug = searchParams.get('blogSlug') || '';
    const contentType = searchParams.get('contentType') || ''; // 'blogs' or 'thought-leadership'
    const authorFilter = searchParams.get('author') || '';
    const editorFilter = searchParams.get('editor') || '';

    // Build query
    const query: Record<string, unknown> = {};
    const andConditions: Record<string, unknown>[] = [];

    if (search) {
      andConditions.push({
        $or: [
          { 'questions.question': { $regex: search, $options: 'i' } },
          { 'questions.answer': { $regex: search, $options: 'i' } }
        ]
      });
    }

    if (status) {
      query.status = status;
    }

    if (mappedTo) {
      query.mappedTo = mappedTo;
    }

    // Explicit author/editor filters from UI
    if (authorFilter) {
      query.author = { $regex: authorFilter, $options: 'i' };
    }
    if (editorFilter) {
      query.editor = { $regex: editorFilter, $options: 'i' };
    }

    if (blogSlug) {
      andConditions.push({
        $or: [
          { mappedToBlogId: blogSlug },
          { mappedTo: blogSlug }
        ]
      });
    }

    // Content type filter at database level so pagination counts are accurate
    if (contentType === 'blogs' || contentType === 'thought-leadership') {
      const blogsCol = db.collection<BlogPost>('blogs');
      const tlCol = db.collection<BlogPost>('thought_leadership_articles');

      let validSlugs: string[] = [];
      let validIds: string[] = [];

      if (contentType === 'blogs') {
        const blogPosts = await blogsCol
          .find({ blogType: 'Post' })
          .project<{ _id: ObjectId; slug?: string }>({ _id: 1, slug: 1 })
          .toArray();
        validSlugs = blogPosts.map(b => b.slug).filter((s): s is string => !!s);
        validIds = blogPosts.map(b => b._id.toString());
      } else {
        const tlPosts = await tlCol
          .find({})
          .project<{ _id: ObjectId; slug?: string }>({ _id: 1, slug: 1 })
          .toArray();
        validSlugs = tlPosts.map(t => t.slug).filter((s): s is string => !!s);
        validIds = tlPosts.map(t => t._id.toString());
      }

      const contentOrConditions: Record<string, unknown>[] = [];
      if (validSlugs.length > 0) contentOrConditions.push({ mappedTo: { $in: validSlugs } });
      if (validIds.length > 0) contentOrConditions.push({ mappedToBlogId: { $in: validIds } });

      if (contentOrConditions.length > 0) {
        andConditions.push({ $or: contentOrConditions });
      } else {
        return NextResponse.json({
          success: true,
          faqs: [],
          pagination: {
            currentPage: page,
            totalPages: 0,
            totalCount: 0,
            hasNextPage: false,
            hasPrevPage: false
          }
        });
      }
    }

    // Role-based visibility: Admin sees all; Editor/Author see own FAQs + FAQs for their posts
    const role = session.user?.role;
    if (role !== 'Admin') {
      const currentName = session.user?.name || '';
      const currentEmail = session.user?.email || '';
      const nameOrEmail = currentName || currentEmail;
      const selfRegex = {
        $regex: nameOrEmail,
        $options: 'i'
      } as const;

      // Find all blog posts where current user is author or editor
      const blogsCollection = db.collection<BlogPost>('blogs');
      const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
      
      const [userBlogs, userThoughtLeadership] = await Promise.all([
        blogsCollection.find({
          $or: [
            { author: selfRegex },
            { editor: selfRegex }
          ]
        }).toArray(),
        thoughtLeadershipArticlesCollection.find({
          $or: [
            { author: selfRegex },
            { editor: selfRegex }
          ]
        }).toArray()
      ]);

      // Collect blog IDs and slugs that the user created/edited
      const userBlogIds = new Set<string>();
      const userBlogSlugs = new Set<string>();
      
      [...userBlogs, ...userThoughtLeadership].forEach(blog => {
        if (blog._id) {
          userBlogIds.add(blog._id.toString());
        }
        if (blog.slug) {
          userBlogSlugs.add(blog.slug);
        }
      });

      // Build visibility condition: FAQs created/edited by user OR mapped to user's posts
      const visibilityConditions: Record<string, unknown>[] = [
        { author: selfRegex },
        { editor: selfRegex }
      ];

      // Add conditions for FAQs mapped to user's blog posts
      if (userBlogIds.size > 0 || userBlogSlugs.size > 0) {
        const mappedToUserPostsCondition: Record<string, unknown>[] = [];
        
        if (userBlogIds.size > 0) {
          mappedToUserPostsCondition.push({
            mappedToBlogId: { $in: Array.from(userBlogIds) }
          });
        }
        
        if (userBlogSlugs.size > 0) {
          mappedToUserPostsCondition.push({
            mappedTo: { $in: Array.from(userBlogSlugs) }
          });
        }

        if (mappedToUserPostsCondition.length > 0) {
          visibilityConditions.push({ $or: mappedToUserPostsCondition });
        }
      }

      andConditions.push({ $or: visibilityConditions });
    }

    if (andConditions.length > 0) {
      query.$and = andConditions;
    }

    const skip = (page - 1) * limit;

    // Fetch FAQs first (don't block on cleanup)
    const [faqs, total] = await Promise.all([
      faqsCollection
        .find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .toArray(),
      faqsCollection.countDocuments(query)
    ]);

    // Fetch blog and service names for display
    const blogsCollection = db.collection<BlogPost>('blogs');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
    const serviceMetaCollection = db.collection<ServiceMeta>('service_meta');

    // Collect all unique blog IDs and slugs, and service slugs
    const blogIdsToFetch = new Set<string>();
    const blogSlugsToFetch = new Set<string>();
    const serviceSlugsToFetch = new Set<string>();

    for (const faq of faqs) {
      if (faq.mappedToBlogId && ObjectId.isValid(faq.mappedToBlogId)) {
        blogIdsToFetch.add(faq.mappedToBlogId);
      }
      if (faq.mappedTo) {
        // Check if it's a blog slug or service slug
        // We'll try to fetch both and see which one exists
        blogSlugsToFetch.add(faq.mappedTo);
        serviceSlugsToFetch.add(faq.mappedTo);
      }
    }

    // Batch fetch blogs, thought leadership, and services
    const blogIdArray = Array.from(blogIdsToFetch).map(id => new ObjectId(id));
    const blogIdFilter: Record<string, unknown> = { _id: { $in: blogIdArray } };
    const [blogsById, blogsBySlug, thoughtLeadershipById, thoughtLeadershipBySlug, servicesBySlug] = await Promise.all([
      blogIdArray.length > 0
        ? blogsCollection.find({ ...blogIdFilter, blogType: 'Post' }).toArray()
        : Promise.resolve([]),
      blogSlugsToFetch.size > 0
        ? blogsCollection.find({ slug: { $in: Array.from(blogSlugsToFetch) }, blogType: 'Post' }).toArray()
        : Promise.resolve([]),
      blogIdArray.length > 0
        ? thoughtLeadershipArticlesCollection.find(blogIdFilter).toArray()
        : Promise.resolve([]),
      blogSlugsToFetch.size > 0
        ? thoughtLeadershipArticlesCollection.find({ slug: { $in: Array.from(blogSlugsToFetch) } }).toArray()
        : Promise.resolve([]),
      serviceSlugsToFetch.size > 0
        ? serviceMetaCollection.find({ slug: { $in: Array.from(serviceSlugsToFetch) } }).toArray()
        : Promise.resolve([])
    ]);

    // Create lookup maps
    const blogMapById = new Map(blogsById.map(b => [b._id?.toString() || '', b]));
    const blogMapBySlug = new Map(blogsBySlug.map(b => [b.slug || '', b]));
    const thoughtLeadershipMapById = new Map(thoughtLeadershipById.map(t => [t._id?.toString() || '', t]));
    const thoughtLeadershipMapBySlug = new Map(thoughtLeadershipBySlug.map(t => [t.slug || '', t]));
    const serviceMapBySlug = new Map(servicesBySlug.map(s => [s.slug || '', s]));

    const faqsWithStringIds = faqs.map(faq => {
      let mappedToBlogName: string | undefined;
      let mappedToServiceName: string | undefined;

      // Get blog name if mappedToBlogId exists
      if (faq.mappedToBlogId && ObjectId.isValid(faq.mappedToBlogId)) {
        const blog = blogMapById.get(faq.mappedToBlogId);
        const thoughtLeadership = thoughtLeadershipMapById.get(faq.mappedToBlogId);
        mappedToBlogName = blog?.title || thoughtLeadership?.title || undefined;
      }

      // Get blog, thought leadership, or service name if mappedTo exists
      if (faq.mappedTo) {
        const blog = blogMapBySlug.get(faq.mappedTo);
        const thoughtLeadership = thoughtLeadershipMapBySlug.get(faq.mappedTo);
        const service = serviceMapBySlug.get(faq.mappedTo);

        if (blog) {
          mappedToBlogName = blog.title || undefined;
        } else if (thoughtLeadership) {
          mappedToBlogName = thoughtLeadership.title || undefined;
        } else if (service) {
          mappedToServiceName = service.serviceName || undefined;
        }
      }

      return {
        ...faq,
        id: faq._id?.toString() || '',
        _id: undefined,
        createdAt: faq.createdAt.toISOString(),
        updatedAt: faq.updatedAt.toISOString(),
        mappedToBlogName,
        mappedToServiceName
      };
    });

    return NextResponse.json({
      success: true,
      faqs: faqsWithStringIds,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalCount: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch FAQs' },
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
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const body = await request.json();
    const { questions, mappedTo, mappedToBlogId, status, schemaEnabled, schemaMarkup, author } = body;

    // Validate required fields
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { error: 'Questions array is required' },
        { status: 400 }
      );
    }

    // Validate that at least one question-answer pair is complete
    const hasValidQA = questions.some(q => q.question?.trim() && q.answer?.trim());
    if (!hasValidQA) {
      return NextResponse.json(
        { error: 'At least one complete question and answer pair is required' },
        { status: 400 }
      );
    }

    // Get blog post info if mapped to determine author/editor
    let postAuthor: string | undefined = undefined;
    let postEditor: string | undefined = undefined;
    let mappedPost: BlogPost | null = null;

    // Validate content existence if mappedToBlogId is provided
    if (mappedToBlogId) {
      if (!ObjectId.isValid(mappedToBlogId)) {
        return NextResponse.json(
          { error: 'Invalid content ID format' },
          { status: 400 }
        );
      }
      const contentFilter: Record<string, unknown> = { _id: new ObjectId(mappedToBlogId) };
      // Check all three collections
      const [blog, newsPr, thoughtLeadership] = await Promise.all([
        blogsCollection.findOne(contentFilter),
        newsArticlesCollection.findOne(contentFilter),
        thoughtLeadershipArticlesCollection.findOne(contentFilter)
      ]);

      mappedPost = blog || newsPr || thoughtLeadership || null;

      if (!mappedPost) {
        return NextResponse.json(
          { error: 'The specified content does not exist. Please select valid content.' },
          { status: 400 }
        );
      }

      // Auto-update author and editor from the mapped post (always override)
      postAuthor = mappedPost.author || undefined;
      postEditor = mappedPost.editor || undefined;
    }

    // Validate content existence if mappedTo (slug) is provided
    if (mappedTo && !mappedPost) {
      // Check all three collections by slug
      const [blog, newsPr, thoughtLeadership] = await Promise.all([
        blogsCollection.findOne({ slug: mappedTo }),
        newsArticlesCollection.findOne({ slug: mappedTo }),
        thoughtLeadershipArticlesCollection.findOne({ slug: mappedTo })
      ]);

      mappedPost = blog || newsPr || thoughtLeadership || null;

      if (!mappedPost) {
        return NextResponse.json(
          { error: 'The specified content slug does not exist. Please select valid content.' },
          { status: 400 }
        );
      }

      // Auto-update author and editor from the mapped post (always override)
      postAuthor = mappedPost.author || undefined;
      postEditor = mappedPost.editor || undefined;
    }

    // Generate slug from first question
    const firstQuestion = questions.find(q => q.question?.trim())?.question || 'faq';
    const slug = firstQuestion
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 100);

    // Check if slug already exists
    const existingFAQ = await faqsCollection.findOne({ slug });
    const finalSlug = existingFAQ ? `${slug}-${Date.now()}` : slug;

    const currentUserIdentity = session.user?.name || session.user?.email || 'Unknown';

    const faq: Omit<FAQ, '_id'> = {
      questions,
      mappedTo,
      mappedToBlogId,
      status: status || 'Draft',
      schemaEnabled: schemaEnabled || false,
      schemaMarkup,
      // Always use post author/editor if mapped to a post, otherwise use provided author or current user
      author: postAuthor || author || currentUserIdentity,
      // Always use post editor if mapped to a post, otherwise use current user
      editor: postEditor || currentUserIdentity,
      slug: finalSlug,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await faqsCollection.insertOne(faq);

    // Log work record
    if (session.user?.id && session.user?.name && session.user?.email) {
      const actionType = body.status === 'Active' ? 'publish' : 'create';
      const firstQuestion = questions.find(q => q.question?.trim())?.question || 'FAQ';
      const actionDetails = createActionDetails(
        actionType,
        firstQuestion,
        'faq',
        undefined,
        body.status
      );
      await logWorkRecord({
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        moduleType: 'faq',
        actionType,
        objectId: result.insertedId.toString(),
        objectTitle: firstQuestion,
        objectSlug: finalSlug,
        actionDetails,
        metadata: {
          status: body.status,
        },
        request,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'FAQ created successfully',
      faq: {
        ...faq,
        id: result.insertedId.toString(),
        _id: undefined
      }
    });
  } catch (error) {
    console.error('Error creating FAQ:', error);
    return NextResponse.json(
      { error: 'Failed to create FAQ' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    const body = await request.json();
    const { id, questions, mappedTo, mappedToBlogId, status, schemaEnabled, schemaMarkup, author } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'FAQ ID is required' },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { error: 'Questions array is required' },
        { status: 400 }
      );
    }

    // Validate that at least one question-answer pair is complete
    const hasValidQA = questions.some(q => q.question?.trim() && q.answer?.trim());
    if (!hasValidQA) {
      return NextResponse.json(
        { error: 'At least one complete question and answer pair is required' },
        { status: 400 }
      );
    }

    // Get blog post info if mapped to determine author/editor
    let postAuthor: string | undefined = undefined;
    let postEditor: string | undefined = undefined;
    let mappedPost: BlogPost | null = null;

    // Validate content existence if mappedToBlogId is provided
    if (mappedToBlogId) {
      if (!ObjectId.isValid(mappedToBlogId)) {
        return NextResponse.json(
          { error: 'Invalid content ID format' },
          { status: 400 }
        );
      }
      const contentFilter: Record<string, unknown> = { _id: new ObjectId(mappedToBlogId) };
      // Check all three collections
      const [blog, newsPr, thoughtLeadership] = await Promise.all([
        blogsCollection.findOne(contentFilter),
        newsArticlesCollection.findOne(contentFilter),
        thoughtLeadershipArticlesCollection.findOne(contentFilter)
      ]);

      mappedPost = blog || newsPr || thoughtLeadership || null;

      if (!mappedPost) {
        return NextResponse.json(
          { error: 'The specified content does not exist. Please select valid content.' },
          { status: 400 }
        );
      }

      // Auto-update author and editor from the mapped post (always override)
      postAuthor = mappedPost.author || undefined;
      postEditor = mappedPost.editor || undefined;
    }

    // Validate content existence if mappedTo (slug) is provided
    if (mappedTo && !mappedPost) {
      // Check all three collections by slug
      const [blog, newsPr, thoughtLeadership] = await Promise.all([
        blogsCollection.findOne({ slug: mappedTo }),
        newsArticlesCollection.findOne({ slug: mappedTo }),
        thoughtLeadershipArticlesCollection.findOne({ slug: mappedTo })
      ]);

      mappedPost = blog || newsPr || thoughtLeadership || null;

      if (!mappedPost) {
        return NextResponse.json(
          { error: 'The specified content slug does not exist. Please select valid content.' },
          { status: 400 }
        );
      }

      // Auto-update author and editor from the mapped post (always override)
      postAuthor = mappedPost.author || undefined;
      postEditor = mappedPost.editor || undefined;
    }

    const currentUserIdentity = session.user?.name || session.user?.email || 'Unknown';

    const updateData: Partial<FAQ> = {
      questions,
      mappedTo,
      mappedToBlogId,
      status,
      schemaEnabled,
      schemaMarkup,
      // Always use post author/editor if mapped to a post, otherwise use provided author or keep existing
      ...(postAuthor ? { author: postAuthor } : (author ? { author } : {})),
      // Always use post editor if mapped to a post, otherwise use current user
      editor: postEditor || currentUserIdentity,
      updatedAt: new Date()
    };

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid FAQ ID format' },
        { status: 400 }
      );
    }

    const faqIdFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const result = await faqsCollection.updateOne(faqIdFilter, { $set: updateData });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'FAQ updated successfully'
    });
  } catch (error) {
    console.error('Error updating FAQ:', error);
    return NextResponse.json(
      { error: 'Failed to update FAQ' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'FAQ ID is required' },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid FAQ ID format' },
        { status: 400 }
      );
    }

    const deleteFilter: Record<string, unknown> = { _id: new ObjectId(id) };
    const result = await faqsCollection.deleteOne(deleteFilter);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'FAQ not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'FAQ deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting FAQ:', error);
    return NextResponse.json(
      { error: 'Failed to delete FAQ' },
      { status: 500 }
    );
  }
}
