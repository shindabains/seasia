import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDatabase } from "@/lib/db/connection";
import { BlogPost as BlogPostModel } from "@/lib/db/models";
import { excludeDeleted } from "@/lib/db/softDelete";
import { buildFaqPageJsonLd } from "@/lib/seo/faq-jsonld";
import { createSlugQuery } from "@/lib/utils/slug-modify";
import BlogDetailClient from "./BlogDetailClient";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  editor?: string;
  tags?: string[];
  status: string;
  publishDate?: string;
  views?: number;
  readTime?: number;
  formattedDate?: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeywords?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schemaMarkup?: string;
  enableSchema?: boolean;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Fetch blog by slug directly from database
async function getBlog(slug: string): Promise<BlogPost | null> {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPostModel>('blogs');

    // Use case-insensitive slug query
    const slugQuery = createSlugQuery(slug);
    const baseQuery: Record<string, unknown> = {
      ...slugQuery,
      status: 'Published' as const,
      // Filter for blog posts only (blogType: 'Post' or missing for legacy blogs)
      $or: [
        { blogType: 'Post' },
        { blogType: { $exists: false } },
        { blogType: null }
      ]
    };
    const query = excludeDeleted(baseQuery);
    const blog = await blogsCollection.findOne(query);

    if (!blog) {
      return null;
    }

    // Convert and add computed fields
    return {
      ...blog,
      _id: blog._id?.toString() || '',
      readTime: Math.max(1, Math.ceil((blog.content?.split(' ').length || 0) / 200)),
      formattedDate: blog.publishDate ?
        new Date(blog.publishDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : ''
    } as BlogPost;
  } catch (error) {
    console.error('Error fetching blog:', error);
    return null;
  }
}

// Fetch related blogs directly from database
async function getRelatedBlogs(currentSlug: string, tags: string[]): Promise<BlogPost[]> {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPostModel>('blogs');

    const baseQuery: Record<string, unknown> = {
      status: 'Published',
      slug: { $ne: currentSlug },
      // Filter for blog posts only (blogType: 'Post' or missing for legacy blogs)
      $or: [
        { blogType: 'Post' },
        { blogType: { $exists: false } },
        { blogType: null }
      ]
    };

    // Filter by category if available
    if (tags && tags.length > 0) {
      baseQuery.tags = { $in: [new RegExp(tags[0], 'i')] };
    }

    const query = excludeDeleted(baseQuery);

    const blogs = await blogsCollection
      .find(query)
      .sort({ publishDate: -1 })
      .limit(4)
      .toArray();

    let combinedBlogs = blogs;

    if (combinedBlogs.length < 4) {
      const remaining = 4 - combinedBlogs.length;
      const excludeIds = combinedBlogs.map((blog) => blog._id);
      const fallbackQuery: Record<string, unknown> = {
        status: 'Published',
        slug: { $ne: currentSlug },
        _id: { $nin: excludeIds },
        $or: [
          { blogType: 'Post' },
          { blogType: { $exists: false } },
          { blogType: null }
        ]
      };

      const fallbackBlogs = await blogsCollection
        .find(excludeDeleted(fallbackQuery))
        .sort({ publishDate: -1 })
        .limit(remaining)
        .toArray();

      combinedBlogs = [...combinedBlogs, ...fallbackBlogs];
    }

    return combinedBlogs.map(blog => ({
      ...blog,
      _id: blog._id?.toString() || '',
      readTime: Math.max(1, Math.ceil((blog.content?.split(' ').length || 0) / 200)),
      formattedDate: blog.publishDate ?
        new Date(blog.publishDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : ''
    })) as BlogPost[];
  } catch (error) {
    console.error('Error fetching related blogs:', error);
    return [];
  }
}

// Allow dynamic rendering of blog pages not in generateStaticParams
export const dynamicParams = true;

// Revalidate blog pages every 60 seconds (fallback for on-demand revalidation)
export const revalidate = 60;

// Generate static params for static generation
export async function generateStaticParams() {
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection<BlogPostModel>('blogs');

    const baseQuery: Record<string, unknown> = {
      status: 'Published' as const,
      // Filter for blog posts only (blogType: 'Post' or missing for legacy blogs)
      $or: [
        { blogType: 'Post' },
        { blogType: { $exists: false } },
        { blogType: null }
      ]
    };
    const query = excludeDeleted(baseQuery);
    const blogs = await blogsCollection
      .find(query)
      .project({ slug: 1 })
      .limit(100)
      .toArray();

    return blogs.map((blog) => ({
      slug: blog.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: 'Blog Not Found',
      description: 'The requested blog post could not be found.',
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.seasiainfotech.com';

  return {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt || '',
    keywords: blog.focusKeywords || '',
    alternates: {
      canonical: blog.canonicalUrl || `${baseUrl}/blog/${blog.slug}`,
    },
    openGraph: {
      title: blog.ogTitle || blog.metaTitle || blog.title,
      description: blog.ogDescription || blog.metaDescription || blog.excerpt || '',
      url: `${baseUrl}/blog/${blog.slug}`,
      type: 'article',
      images: blog.ogImage || blog.featuredImage ? [
        {
          url: blog.ogImage || blog.featuredImage || '',
          width: 1200,
          height: 630,
          alt: blog.featuredImageAlt || blog.title,
        },
      ] : [],
      publishedTime: blog.publishDate,
      authors: blog.author ? [blog.author] : [],
      tags: blog.tags || [],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.twitterTitle || blog.metaTitle || blog.title,
      description: blog.twitterDescription || blog.metaDescription || blog.excerpt || '',
      images: blog.twitterImage || blog.ogImage || blog.featuredImage ? [blog.twitterImage || blog.ogImage || blog.featuredImage || ''] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = await getRelatedBlogs(slug, blog.tags || []);

  // Generate JSON-LD schema
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.seasiainfotech.com';
  let schemaData: unknown = null;

  if (blog.enableSchema !== false) {
    if (blog.schemaMarkup) {
      try {
        schemaData = JSON.parse(blog.schemaMarkup);
      } catch {
        // Use default schema if parsing fails
      }
    }

    if (!schemaData) {
      schemaData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": blog.title,
        "description": blog.metaDescription || blog.excerpt,
        "image": blog.featuredImage,
        "author": blog.author ? {
          "@type": "Person",
          "name": blog.author
        } : undefined,
        "datePublished": blog.publishDate,
        "dateModified": blog.publishDate,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `${baseUrl}/blog/${blog.slug}`
        }
      };
    }
  }

  const faqSchema =
    blog.enableSchema !== false
      ? await buildFaqPageJsonLd(slug, blog._id)
      : null;

  const jsonLdBlocks: unknown[] = [];
  if (schemaData) jsonLdBlocks.push(schemaData);
  if (faqSchema) jsonLdBlocks.push(faqSchema);

  return (
    <>
      {jsonLdBlocks.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              jsonLdBlocks.length === 1 ? jsonLdBlocks[0] : { "@context": "https://schema.org", "@graph": jsonLdBlocks },
            ),
          }}
        />
      )}
      <BlogDetailClient blog={blog} relatedBlogs={relatedBlogs} />
    </>
  );
}
