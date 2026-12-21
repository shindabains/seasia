import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogCategory, BlogPost, TestimonialEntry } from '@/lib/db/models';
import { onlyDeleted } from '@/lib/db/softDelete';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const itemType = searchParams.get('itemType') || '';
    const authorFilter = searchParams.get('author') || '';

    const role = (session.user as { role?: string } | undefined)?.role || 'Author';
    const currentName = session.user?.name || '';
    const currentEmail = session.user?.email || '';
    const currentIdentifier = currentName || currentEmail;

    const db = await getDatabase();
    const deletedItems: Array<{
      _id: string;
      title: string;
      slug?: string;
      /**
       * Primary author of the deleted item (if available).
       */
      author?: string;
      /**
       * Last editor of the deleted item (if available).
       */
      editor?: string;
      itemType: string;
      deletedAt: string;
      deletedBy?: string;
      tags: string[];
      postType?: string;
    }> = [];

    // Fetch soft-deleted categories
    if (!itemType || itemType === 'Category') {
      const categoriesCollection = db.collection<BlogCategory>('blog_categories');

      // Build query for deleted categories
      const baseQuery: Record<string, unknown> = {};
      if (search) {
        baseQuery.$or = [
          { name: { $regex: search, $options: 'i' } },
          { slug: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ];
      }

      const query = onlyDeleted(baseQuery);
      const deletedCategories = await categoriesCollection
        .find(query)
        .sort({ deletedAt: -1 })
        .toArray();

      // Map categories to expected format
      deletedCategories.forEach((category) => {
        deletedItems.push({
          _id: category._id?.toString() || '',
          title: category.name,
          slug: category.slug,
          itemType: 'Category',
          deletedAt: category.deletedAt?.toISOString() || new Date().toISOString(),
          ...(category.deletedBy && { deletedBy: category.deletedBy }),
          tags: category.type ? [category.type] : [],
        });
      });
    }

    // Fetch soft-deleted testimonials
    if (!itemType || itemType === 'Testimonial') {
      const testimonialsCollection = db.collection<TestimonialEntry>('testimonial_entries');

      // Build query for deleted testimonials
      const baseQuery: Record<string, unknown> = {};
      if (search) {
        baseQuery.$or = [
          { clientName: { $regex: search, $options: 'i' } },
          { clientCompany: { $regex: search, $options: 'i' } },
          { clientDesignation: { $regex: search, $options: 'i' } },
          { review: { $regex: search, $options: 'i' } },
        ];
      }

      const query = onlyDeleted(baseQuery);
      const deletedTestimonials = await testimonialsCollection
        .find(query)
        .sort({ deletedAt: -1 })
        .toArray();

      // Map testimonials to expected format
      deletedTestimonials.forEach((testimonial) => {
        deletedItems.push({
          _id: testimonial._id?.toString() || '',
          title: `${testimonial.clientName} - ${testimonial.clientCompany}`,
          itemType: 'Testimonial',
          deletedAt: testimonial.deletedAt?.toISOString() || new Date().toISOString(),
          ...(testimonial.deletedBy && { deletedBy: testimonial.deletedBy }),
          tags: [],
        });
      });
    }

    // Fetch soft-deleted blogs
    if (!itemType || itemType === 'Blog') {
      const blogsCollection = db.collection<BlogPost>('blogs');

      // Build query for deleted blogs
      const baseQuery: Record<string, unknown> = {};
      if (search) {
        baseQuery.$or = [
          { title: { $regex: search, $options: 'i' } },
          { slug: { $regex: search, $options: 'i' } },
          { author: { $regex: search, $options: 'i' } },
          { tags: { $in: [new RegExp(search, 'i')] } },
        ];
      }

      const andConditions: Record<string, unknown>[] = [];

      // Author/editor filter from query params
      if (authorFilter && authorFilter !== 'All') {
        andConditions.push({
          $or: [
            { author: { $regex: authorFilter, $options: 'i' } },
            { editor: { $regex: authorFilter, $options: 'i' } },
          ]
        });
      }

      // Role-based visibility: non-admins see only items they authored/edited/deleted
      if (role !== 'Admin' && currentIdentifier) {
        andConditions.push({
          $or: [
            { author: { $regex: currentIdentifier, $options: 'i' } },
            { editor: { $regex: currentIdentifier, $options: 'i' } },
            { deletedBy: { $regex: currentIdentifier, $options: 'i' } },
          ]
        });
      }

      const query = onlyDeleted({
        ...baseQuery,
        ...(andConditions.length > 0 ? { $and: andConditions } : {}),
      });
      const deletedBlogs = await blogsCollection
        .find(query)
        .sort({ deletedAt: -1 })
        .toArray();

      // Map blogs to expected format
      deletedBlogs.forEach((item) => {
        deletedItems.push({
          _id: item._id?.toString() || '',
          title: item.title || 'Untitled Blog',
          ...(item.slug && { slug: item.slug }),
          ...(item.author && { author: item.author }),
          ...(item.editor && { editor: item.editor }),
          itemType: 'Blog',
          deletedAt: item.deletedAt?.toISOString() || new Date().toISOString(),
          ...(item.deletedBy && { deletedBy: item.deletedBy }),
          tags: item.tags || [],
          postType: item.blogType || 'Post',
        });
      });
    }

    // Fetch soft-deleted thought leadership
    if (!itemType || itemType === 'Thought Leadership') {
      const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

      // Build query for deleted thought leadership
      const baseQuery: Record<string, unknown> = {};
      if (search) {
        baseQuery.$or = [
          { title: { $regex: search, $options: 'i' } },
          { slug: { $regex: search, $options: 'i' } },
          { author: { $regex: search, $options: 'i' } },
          { tags: { $in: [new RegExp(search, 'i')] } },
        ];
      }

      const andConditions: Record<string, unknown>[] = [];

      if (authorFilter && authorFilter !== 'All') {
        andConditions.push({
          $or: [
            { author: { $regex: authorFilter, $options: 'i' } },
            { editor: { $regex: authorFilter, $options: 'i' } },
          ]
        });
      }

      if (role !== 'Admin' && currentIdentifier) {
        andConditions.push({
          $or: [
            { author: { $regex: currentIdentifier, $options: 'i' } },
            { editor: { $regex: currentIdentifier, $options: 'i' } },
            { deletedBy: { $regex: currentIdentifier, $options: 'i' } },
          ]
        });
      }

      const query = onlyDeleted({
        ...baseQuery,
        ...(andConditions.length > 0 ? { $and: andConditions } : {}),
      });
      const deletedThoughtLeadership = await thoughtLeadershipArticlesCollection
        .find(query)
        .sort({ deletedAt: -1 })
        .toArray();

      // Map thought leadership to expected format
      deletedThoughtLeadership.forEach((item) => {
        deletedItems.push({
          _id: item._id?.toString() || '',
          title: item.title || 'Untitled',
          ...(item.slug && { slug: item.slug }),
          ...(item.author && { author: item.author }),
          ...(item.editor && { editor: item.editor }),
          itemType: 'Thought Leadership',
          deletedAt: item.deletedAt?.toISOString() || new Date().toISOString(),
          ...(item.deletedBy && { deletedBy: item.deletedBy }),
          tags: item.tags || [],
        });
      });
    }

    // Fetch soft-deleted news & PR items
    if (!itemType || itemType === 'News & PR') {
      const newsArticlesCollection = db.collection<BlogPost>('news_articles');
      const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

      // Build query for deleted news & PR items
      const baseQuery: Record<string, unknown> = {};
      if (search) {
        baseQuery.$or = [
          { title: { $regex: search, $options: 'i' } },
          { slug: { $regex: search, $options: 'i' } },
          { author: { $regex: search, $options: 'i' } },
          { tags: { $in: [new RegExp(search, 'i')] } },
        ];
      }

      const andConditions: Record<string, unknown>[] = [];

      if (authorFilter && authorFilter !== 'All') {
        andConditions.push({
          $or: [
            { author: { $regex: authorFilter, $options: 'i' } },
            { editor: { $regex: authorFilter, $options: 'i' } },
          ]
        });
      }

      if (role !== 'Admin' && currentIdentifier) {
        andConditions.push({
          $or: [
            { author: { $regex: currentIdentifier, $options: 'i' } },
            { editor: { $regex: currentIdentifier, $options: 'i' } },
            { deletedBy: { $regex: currentIdentifier, $options: 'i' } },
          ]
        });
      }

      const query = onlyDeleted({
        ...baseQuery,
        ...(andConditions.length > 0 ? { $and: andConditions } : {}),
      });

      // Fetch from both collections
      const [deletedNewsArticles, deletedPressReleases] = await Promise.all([
        newsArticlesCollection.find(query).sort({ deletedAt: -1 }).toArray(),
        pressReleaseArticlesCollection.find(query).sort({ deletedAt: -1 }).toArray()
      ]);

      // Map news items to expected format
      deletedNewsArticles.forEach((item) => {
        deletedItems.push({
          _id: item._id?.toString() || '',
          title: item.title || 'Untitled News',
          ...(item.slug && { slug: item.slug }),
          ...(item.author && { author: item.author }),
          ...(item.editor && { editor: item.editor }),
          itemType: 'News & PR',
          deletedAt: item.deletedAt?.toISOString() || new Date().toISOString(),
          ...(item.deletedBy && { deletedBy: item.deletedBy }),
          tags: [...(item.tags || []), 'News'],
          postType: item.postType || 'News',
        });
      });

      // Map press release items to expected format
      deletedPressReleases.forEach((item) => {
        deletedItems.push({
          _id: item._id?.toString() || '',
          title: item.title || 'Untitled Press Release',
          ...(item.slug && { slug: item.slug }),
          ...(item.author && { author: item.author }),
          ...(item.editor && { editor: item.editor }),
          itemType: 'News & PR',
          deletedAt: item.deletedAt?.toISOString() || new Date().toISOString(),
          ...(item.deletedBy && { deletedBy: item.deletedBy }),
          tags: [...(item.tags || []), 'Press Release'],
          postType: item.postType || 'Press Release',
        });
      });
    }

    // Sort all items by deletedAt (most recent first)
    deletedItems.sort((a, b) => {
      const dateA = new Date(a.deletedAt).getTime();
      const dateB = new Date(b.deletedAt).getTime();
      return dateB - dateA;
    });

    // Apply pagination
    const total = deletedItems.length;
    const pages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;
    const paginatedItems = deletedItems.slice(skip, skip + limit);

    return NextResponse.json({
      success: true,
      items: paginatedItems,
      pagination: {
        page,
        limit,
        total,
        pages
      }
    });
  } catch (error) {
    console.error('Error fetching trash list:', error);
    return NextResponse.json(
      { error: 'Failed to fetch deleted items' },
      { status: 500 }
    );
  }
}


