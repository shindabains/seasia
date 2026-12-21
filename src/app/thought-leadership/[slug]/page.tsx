import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDatabase } from "@/lib/db/connection";
import { BlogPost as BlogPostModel } from "@/lib/db/models";
import { excludeDeleted } from "@/lib/db/softDelete";
import { buildFaqPageJsonLd } from "@/lib/seo/faq-jsonld";
import { createSlugQuery } from "@/lib/utils/slug-modify";
import ThoughtLeadershipDetailClient from "./ThoughtLeadershipDetailClient";

interface ThoughtLeadershipPost {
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

async function getPost(slug: string): Promise<ThoughtLeadershipPost | null> {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogPostModel>("thought_leadership_articles");

    const slugQuery = createSlugQuery(slug);
    const baseQuery: Record<string, unknown> = {
      ...slugQuery,
      status: "Published" as const,
    };
    const query = excludeDeleted(baseQuery);
    const post = await collection.findOne(query);

    if (!post) return null;

    // Increment view count
    if (post._id) {
      collection
        .updateOne({ _id: post._id }, { $inc: { views: 1 } })
        .catch(() => {});
    }

    return {
      ...post,
      _id: post._id?.toString() || "",
      readTime: Math.max(1, Math.ceil((post.content?.split(" ").length || 0) / 200)),
      formattedDate: post.publishDate
        ? new Date(post.publishDate).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "",
    } as ThoughtLeadershipPost;
  } catch (error) {
    console.error("Error fetching thought leadership post:", error);
    return null;
  }
}

async function getRelatedPosts(currentSlug: string, tags: string[]) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogPostModel>("thought_leadership_articles");

    const baseQuery: Record<string, unknown> = {
      status: "Published",
      slug: { $ne: currentSlug },
    };

    if (tags && tags.length > 0) {
      baseQuery.tags = { $in: [new RegExp(tags[0], "i")] };
    }

    const query = excludeDeleted(baseQuery);

    let posts = await collection
      .find(query)
      .sort({ publishDate: -1 })
      .limit(3)
      .toArray();

    if (posts.length < 3) {
      const remaining = 3 - posts.length;
      const existingIds = posts.map((p) => p._id);
      const fallbackQuery: Record<string, unknown> = {
        status: "Published",
        slug: { $ne: currentSlug },
        _id: { $nin: existingIds },
      };
      const fallback = await collection
        .find(excludeDeleted(fallbackQuery))
        .sort({ publishDate: -1 })
        .limit(remaining)
        .toArray();
      posts = [...posts, ...fallback];
    }

    return posts.map((p) => ({
      _id: p._id?.toString() || "",
      title: p.title || "",
      slug: p.slug || "",
      excerpt: p.excerpt,
      featuredImage: p.featuredImage,
      featuredImageAlt: p.featuredImageAlt,
      author: p.author,
      formattedDate: p.publishDate
        ? new Date(p.publishDate).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "",
      readTime: Math.max(1, Math.ceil((p.content?.split(" ").length || 0) / 200)),
    }));
  } catch (error) {
    console.error("Error fetching related posts:", error);
    return [];
  }
}

export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogPostModel>("thought_leadership_articles");

    const baseQuery: Record<string, unknown> = { status: "Published" as const };
    const query = excludeDeleted(baseQuery);

    const posts = await collection
      .find(query)
      .project({ slug: 1 })
      .limit(100)
      .toArray();

    return posts
      .filter((p) => p.slug)
      .map((p) => ({ slug: p.slug }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested thought leadership article could not be found.",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.seasiainfotech.com";

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || "",
    keywords: post.focusKeywords || "",
    alternates: {
      canonical: post.canonicalUrl || `${baseUrl}/thought-leadership/${post.slug}`,
    },
    openGraph: {
      title: post.ogTitle || post.metaTitle || post.title,
      description: post.ogDescription || post.metaDescription || post.excerpt || "",
      url: `${baseUrl}/thought-leadership/${post.slug}`,
      type: "article",
      images:
        post.ogImage || post.featuredImage
          ? [
              {
                url: post.ogImage || post.featuredImage || "",
                width: 1200,
                height: 630,
                alt: post.featuredImageAlt || post.title,
              },
            ]
          : [],
      publishedTime: post.publishDate,
      authors: post.author ? [post.author] : [],
      tags: post.tags || [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.twitterTitle || post.metaTitle || post.title,
      description: post.twitterDescription || post.metaDescription || post.excerpt || "",
      images:
        post.twitterImage || post.ogImage || post.featuredImage
          ? [post.twitterImage || post.ogImage || post.featuredImage || ""]
          : [],
    },
  };
}

export default async function ThoughtLeadershipDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(slug, post.tags || []);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.seasiainfotech.com";
  let schemaData: unknown = null;

  if (post.enableSchema !== false) {
    if (post.schemaMarkup) {
      try {
        schemaData = JSON.parse(post.schemaMarkup);
      } catch {
        // Fall through to default schema
      }
    }

    if (!schemaData) {
      schemaData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: post.featuredImage,
        author: post.author
          ? { "@type": "Person", name: post.author }
          : undefined,
        datePublished: post.publishDate,
        dateModified: post.publishDate,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${baseUrl}/thought-leadership/${post.slug}`,
        },
      };
    }
  }

  const faqSchema =
    post.enableSchema !== false
      ? await buildFaqPageJsonLd(slug, post._id)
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
      <ThoughtLeadershipDetailClient
        post={post}
        relatedPosts={relatedPosts}
      />
    </>
  );
}
