import type { Metadata } from "next";
import { getDatabase } from "@/lib/db/connection";
import type { BlogPost } from "@/lib/db/models";
import { excludeDeleted } from "@/lib/db/softDelete";
import NewsPrListClient from "./NewsPrListClient";

interface NewsPrItemForClient {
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
  postType: "News" | "Press Release";
}



async function getNewsPr(page: number = 1, limit: number = 12) {
  try {
    const db = await getDatabase();
    const newsArticlesCollection = db.collection<BlogPost>("news_articles");
    const pressReleaseArticlesCollection =
      db.collection<BlogPost>("press_release_articles");

    const baseQuery: Record<string, unknown> = {
      status: "Published",
    };
    const query = excludeDeleted(baseQuery);

    const [newsItems, pressReleaseItems] = await Promise.all([
      newsArticlesCollection
        .find(query)
        .sort({ publishDate: -1 })
        .toArray(),
      pressReleaseArticlesCollection
        .find(query)
        .sort({ publishDate: -1 })
        .toArray(),
    ]);

    const allItems = [
      ...newsItems.map((item) => ({ ...item, postType: "News" as const })),
      ...pressReleaseItems.map((item) => ({
        ...item,
        postType: "Press Release" as const,
      })),
    ];

    allItems.sort((a, b) => {
      const aDate = a.publishDate ? new Date(a.publishDate) : null;
      const bDate = b.publishDate ? new Date(b.publishDate) : null;

      if (!aDate && !bDate) return 0;
      if (!aDate) return 1;
      if (!bDate) return -1;

      return bDate.getTime() - aDate.getTime();
    });

    const total = allItems.length;
    const skip = (page - 1) * limit;
    const paginatedItems = allItems.slice(skip, skip + limit);

    const itemsForClient: NewsPrItemForClient[] = paginatedItems
      .filter((item) => Boolean(item.title && item.slug && item._id))
      .map((item) => ({
        _id: item._id!.toString(),
        title: item.title!,
        slug: item.slug!,
        excerpt: item.excerpt,
        featuredImage: item.featuredImage,
        featuredImageAlt: item.featuredImageAlt,
        author: item.author,
        tags: item.tags,
        status: item.status,
        publishDate: item.publishDate,
        views: item.views,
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
      }));

    return {
      items: itemsForClient,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    console.error("Error fetching news & PR:", error);
    return {
      items: [],
      pagination: { page: 1, limit: 12, total: 0, pages: 0 },
    };
  }
}

export default async function NewsPrPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const limit = 12;

  const { items, pagination } = await getNewsPr(page, limit);

  return (
    <NewsPrListClient initialItems={items} initialPagination={pagination} />
  );
}

