import { Metadata } from "next";
import { getDatabase } from "@/lib/db/connection";
import { BlogPost } from "@/lib/db/models";
import { excludeDeleted } from "@/lib/db/softDelete";
import BlogListClient from "./BlogListClient";

// Type for blog posts as expected by BlogListClient (with required fields)
interface BlogPostForClient {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  tags?: string[];
  status: string;
  publishDate?: string;
  views?: number;
  readTime?: number;
  formattedDate?: string;
}

export const metadata: Metadata = {
  title: "Our Blog | Latest Insights & Articles",
  description: "Explore our latest blog posts covering tech trends, application services, AI, data analytics, and more.",
};

// Fetch blogs directly from database (server-side)
async function getBlogs(page: number = 1, limit: number = 13) {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPost>('blogs');

    // Build query - only published blogs (exclude soft-deleted)
    const baseQuery: Record<string, unknown> = { status: 'Published' };
    const query = excludeDeleted(baseQuery);

    const skip = (page - 1) * limit;

    const [blogs, total] = await Promise.all([
      blogsCollection
        .find(query)
        .sort({ publishDate: -1 })
        .skip(skip)
        .limit(limit)
        .toArray(),
      blogsCollection.countDocuments(query)
    ]);

    // Convert ObjectIds to strings and add computed fields
    // Filter out blogs without required fields (title and slug) and ensure type safety
    const blogsWithStringIds: BlogPostForClient[] = blogs
      .filter((blog) => Boolean(blog.title && blog.slug && blog._id))
      .map((blog) => ({
        _id: blog._id!.toString(),
        title: blog.title!,
        slug: blog.slug!,
        excerpt: blog.excerpt,
        featuredImage: blog.featuredImage,
        featuredImageAlt: blog.featuredImageAlt,
        author: blog.author,
        tags: blog.tags,
        status: blog.status,
        publishDate: blog.publishDate,
        views: blog.views,
        readTime: Math.max(1, Math.ceil((blog.content?.split(' ').length || 0) / 200)),
        formattedDate: blog.publishDate ?
          new Date(blog.publishDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }) : ''
      }));

    return {
      blogs: blogsWithStringIds,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return { blogs: [], pagination: { page: 1, limit: 13, total: 0, pages: 0 } };
  }
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);
  const limit = 13;

  const { blogs, pagination } = await getBlogs(page, limit);

  return <BlogListClient initialBlogs={blogs} initialPagination={pagination} />;
}
