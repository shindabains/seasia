import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { BlogPost } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// GET /api/admin/posts/ownership
// Get all posts (blogs, news-pr, thought) with author, editor, status for ownership management
// Only accessible by Admin
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Only Admin can access this endpoint
    if (session.user.role !== 'Admin') {
      return NextResponse.json({ error: 'Forbidden - Admin only' }, { status: 403 });
    }

    const db = await getDatabase();
    const { searchParams } = new URL(request.url);
    const postType = searchParams.get('postType'); // 'blog' | 'news-pr' | 'thought' | null (all)
    const searchTerm = searchParams.get('search') || '';
    const statusFilter = searchParams.get('status') || 'All';

    const posts: Array<{
      id: string;
      postId: string;
      postType: 'blog' | 'news-pr' | 'thought';
      title: string;
      author: string;
      editor: string;
      status: string;
      createdByRole?: 'Author' | 'Editor' | 'Admin';
      createdAt?: Date;
      updatedAt?: Date;
      slug?: string;
      featuredImage?: string;
      publishDate?: string;
    }> = [];

    // Fetch from blogs collection
    if (!postType || postType === 'blog') {
      const blogsCollection = db.collection<BlogPost>('blogs');
      const blogQuery: Record<string, unknown> = { isDeleted: { $ne: true } };

      if (searchTerm) {
        blogQuery.$or = [
          { title: { $regex: searchTerm, $options: 'i' } },
          { author: { $regex: searchTerm, $options: 'i' } },
          { editor: { $regex: searchTerm, $options: 'i' } }
        ];
      }

      if (statusFilter !== 'All') {
        blogQuery.status = statusFilter;
      }

      const blogs = await blogsCollection.find(blogQuery).toArray();
      for (const blog of blogs) {
        posts.push({
          id: blog._id?.toString() || '',
          postId: blog._id?.toString() || '',
          postType: 'blog',
          title: blog.title || 'Untitled',
          author: blog.author || '',
          editor: blog.editor || '',
          status: blog.status || 'Draft',
          ...(blog.createdByRole && { createdByRole: blog.createdByRole }),
          ...(blog.createdAt && { createdAt: blog.createdAt }),
          ...(blog.updatedAt && { updatedAt: blog.updatedAt }),
          ...(blog.slug && { slug: blog.slug }),
          ...(blog.featuredImage && { featuredImage: blog.featuredImage }),
          ...(blog.publishDate && { publishDate: blog.publishDate })
        });
      }
    }

    // Fetch from news-pr collection
    if (!postType || postType === 'news-pr') {
      const newsPrCollection = db.collection<BlogPost>('news-pr');
      const newsPrQuery: Record<string, unknown> = { isDeleted: { $ne: true } };

      if (searchTerm) {
        newsPrQuery.$or = [
          { title: { $regex: searchTerm, $options: 'i' } },
          { author: { $regex: searchTerm, $options: 'i' } },
          { editor: { $regex: searchTerm, $options: 'i' } }
        ];
      }

      if (statusFilter !== 'All') {
        newsPrQuery.status = statusFilter;
      }

      const newsPrs = await newsPrCollection.find(newsPrQuery).toArray();
      for (const newsPr of newsPrs) {
        posts.push({
          id: newsPr._id?.toString() || '',
          postId: newsPr._id?.toString() || '',
          postType: 'news-pr',
          title: newsPr.title || 'Untitled',
          author: newsPr.author || '',
          editor: newsPr.editor || '',
          status: newsPr.status || 'Draft',
          ...(newsPr.createdByRole && { createdByRole: newsPr.createdByRole }),
          ...(newsPr.createdAt && { createdAt: newsPr.createdAt }),
          ...(newsPr.updatedAt && { updatedAt: newsPr.updatedAt }),
          ...(newsPr.slug && { slug: newsPr.slug }),
          ...(newsPr.featuredImage && { featuredImage: newsPr.featuredImage }),
          ...(newsPr.publishDate && { publishDate: newsPr.publishDate })
        });
      }
    }

    // Fetch from thought-leadership collection
    if (!postType || postType === 'thought') {
      const thoughtCollection = db.collection<BlogPost>('thought_leadership_articles');
      const thoughtQuery: Record<string, unknown> = { isDeleted: { $ne: true } };

      if (searchTerm) {
        thoughtQuery.$or = [
          { title: { $regex: searchTerm, $options: 'i' } },
          { author: { $regex: searchTerm, $options: 'i' } },
          { editor: { $regex: searchTerm, $options: 'i' } }
        ];
      }

      if (statusFilter !== 'All') {
        thoughtQuery.status = statusFilter;
      }

      const thoughts = await thoughtCollection.find(thoughtQuery).toArray();
      for (const thought of thoughts) {
        posts.push({
          id: thought._id?.toString() || '',
          postId: thought._id?.toString() || '',
          postType: 'thought',
          title: thought.title || 'Untitled',
          author: thought.author || '',
          editor: thought.editor || '',
          status: thought.status || 'Draft',
          ...(thought.createdByRole && { createdByRole: thought.createdByRole }),
          ...(thought.createdAt && { createdAt: thought.createdAt }),
          ...(thought.updatedAt && { updatedAt: thought.updatedAt }),
          ...(thought.slug && { slug: thought.slug }),
          ...(thought.featuredImage && { featuredImage: thought.featuredImage }),
          ...(thought.publishDate && { publishDate: thought.publishDate })
        });
      }
    }

    // Sort by updatedAt descending
    posts.sort((a, b) => {
      const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
      const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
      return dateB - dateA;
    });

    return NextResponse.json({
      success: true,
      posts
    });
  } catch (error) {
    console.error('Error fetching posts for ownership management:', error);
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

