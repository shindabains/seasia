import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDatabase } from "@/lib/db/connection";
import type { BlogPost as BlogPostModel } from "@/lib/db/models";
import { excludeDeleted } from "@/lib/db/softDelete";
import { buildFaqPageJsonLd } from "@/lib/seo/faq-jsonld";
import { createSlugQuery } from "@/lib/utils/slug-modify";
import NewsPrDetailClient from "./NewsPrDetailClient";

interface NewsPrPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  editor?: string;
  authors?: string[];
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
  postType: "News" | "Press Release";
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getNewsPr(slug: string): Promise<NewsPrPost | null> {
  try {
    const db = await getDatabase();
    const newsArticlesCollection =
      db.collection<BlogPostModel>("news_articles");
    const pressReleaseArticlesCollection =
      db.collection<BlogPostModel>("press_release_articles");

    const slugQuery = createSlugQuery(slug);
    const baseQuery: Record<string, unknown> = {
      ...slugQuery,
      status: "Published" as const,
    };
    const query = excludeDeleted(baseQuery);

    const [newsArticle, pressRelease] = await Promise.all([
      newsArticlesCollection.findOne(query),
      pressReleaseArticlesCollection.findOne(query),
    ]);

    const item = newsArticle || pressRelease;

    if (!item) {
      return null;
    }

    const postType: "News" | "Press Release" = newsArticle
      ? "News"
      : "Press Release";

    return {
      ...(item as BlogPostModel),
      _id: item._id?.toString() || "",
      readTime: Math.max(
        1,
        Math.ceil((item.content?.split(" ").length || 0) / 200),
      ),
      formattedDate: item.publishDate
        ? new Date(item.publishDate).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "",
      postType,
    } as NewsPrPost;
  } catch (error) {
    console.error("Error fetching news-pr:", error);
    return null;
  }
}

async function getRelatedNewsPr(
  currentSlug: string,
  tags: string[],
): Promise<NewsPrPost[]> {
  try {
    const db = await getDatabase();
    const newsArticlesCollection =
      db.collection<BlogPostModel>("news_articles");
    const pressReleaseArticlesCollection =
      db.collection<BlogPostModel>("press_release_articles");

    const baseQuery: Record<string, unknown> = {
      status: "Published",
      slug: { $ne: currentSlug },
    };

    if (tags && tags.length > 0) {
      baseQuery.tags = { $in: [new RegExp(tags[0], "i")] };
    }

    const query = excludeDeleted(baseQuery);

    const [newsItems, pressItems] = await Promise.all([
      newsArticlesCollection
        .find(query)
        .sort({ publishDate: -1 })
        .limit(4)
        .toArray(),
      pressReleaseArticlesCollection
        .find(query)
        .sort({ publishDate: -1 })
        .limit(4)
        .toArray(),
    ]);

    let combined = [
      ...newsItems.map((b) => ({ ...b, postType: "News" as const })),
      ...pressItems.map((b) => ({ ...b, postType: "Press Release" as const })),
    ];

    combined.sort((a, b) => {
      const aDate = a.publishDate ? new Date(a.publishDate) : null;
      const bDate = b.publishDate ? new Date(b.publishDate) : null;
      if (!aDate && !bDate) return 0;
      if (!aDate) return 1;
      if (!bDate) return -1;
      return bDate.getTime() - aDate.getTime();
    });

    combined = combined.slice(0, 4);

    return combined.map(
      (item) =>
        ({
          ...(item as BlogPostModel),
          _id: item._id?.toString() || "",
          readTime: Math.max(
            1,
            Math.ceil((item.content?.split(" ").length || 0) / 200),
          ),
          formattedDate: item.publishDate
            ? new Date(item.publishDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "",
          postType: item.postType === "Press Release" ? "Press Release" : "News",
        }) as NewsPrPost,
    );
  } catch (error) {
    console.error("Error fetching related news-pr:", error);
    return [];
  }
}

export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const db = await getDatabase();
    const newsArticlesCollection =
      db.collection<BlogPostModel>("news_articles");
    const pressReleaseArticlesCollection =
      db.collection<BlogPostModel>("press_release_articles");

    const query = excludeDeleted({ status: "Published" as const });

    const [newsItems, pressItems] = await Promise.all([
      newsArticlesCollection
        .find(query)
        .project({ slug: 1 })
        .limit(100)
        .toArray(),
      pressReleaseArticlesCollection
        .find(query)
        .project({ slug: 1 })
        .limit(100)
        .toArray(),
    ]);

    const allItems = [...newsItems, ...pressItems];

    return allItems.map((item) => ({
      slug: item.slug,
    }));
  } catch (error) {
    console.error("Error generating static params for news-pr:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getNewsPr(slug);

  if (!item) {
    return {
      title: "News & PR Not Found",
      description: "The requested news or press release could not be found.",
    };
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://www.seasiainfotech.com";

  const sectionPath =
    item.postType === "Press Release" ? "news-pr" : "news-pr";

  return {
    title: item.metaTitle || item.title,
    description: item.metaDescription || item.excerpt || "",
    keywords: item.focusKeywords || "",
    alternates: {
      canonical:
        item.canonicalUrl ||
        `${baseUrl}/${sectionPath}/${item.slug}`,
    },
    openGraph: {
      title: item.ogTitle || item.metaTitle || item.title,
      description:
        item.ogDescription ||
        item.metaDescription ||
        item.excerpt ||
        "",
      url: `${baseUrl}/${sectionPath}/${item.slug}`,
      type: "article",
      images:
        item.ogImage || item.featuredImage
          ? [
              {
                url: item.ogImage || item.featuredImage || "",
                width: 1200,
                height: 630,
                alt: item.featuredImageAlt || item.title,
              },
            ]
          : [],
      publishedTime: item.publishDate,
      authors: item.author ? [item.author] : [],
      tags: item.tags || [],
    },
    twitter: {
      card: "summary_large_image",
      title: item.twitterTitle || item.metaTitle || item.title,
      description:
        item.twitterDescription ||
        item.metaDescription ||
        item.excerpt ||
        "",
      images:
        item.twitterImage || item.ogImage || item.featuredImage
          ? [
              item.twitterImage ||
                item.ogImage ||
                item.featuredImage ||
                "",
            ]
          : [],
    },
  };
}

export default async function NewsPrDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getNewsPr(slug);

  if (!item) {
    notFound();
  }

  const relatedItems = await getRelatedNewsPr(slug, item.tags || []);

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://www.seasiainfotech.com";
  const sectionPath =
    item.postType === "Press Release" ? "news-pr" : "news-pr";

  let schemaData: unknown = null;

  if (item.enableSchema !== false) {
    if (item.schemaMarkup) {
      try {
        schemaData = JSON.parse(item.schemaMarkup);
      } catch {
        // Fall through to default schema
      }
    }

    if (!schemaData) {
      schemaData = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: item.title,
        description: item.metaDescription || item.excerpt,
        image: item.featuredImage,
        author: item.author
          ? {
              "@type": "Person",
              name: item.author,
            }
          : undefined,
        datePublished: item.publishDate,
        dateModified: item.publishDate,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${baseUrl}/${sectionPath}/${item.slug}`,
        },
      };
    }
  }

  const faqSchema =
    item.enableSchema !== false
      ? await buildFaqPageJsonLd(slug, item._id)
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
      <NewsPrDetailClient newsPr={item} relatedItems={relatedItems} />
    </>
  );
}

