import { getDatabase } from "@/lib/db/connection";
import { BlogPost } from "@/lib/db/models";
import { excludeDeleted } from "@/lib/db/softDelete";
import ThoughtLeadershipListClient from "./ThoughtLeadershipListClient";

interface ThoughtLeadershipForClient {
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

const leaderTestimonials = [
  {
    id: 1,
    quote:
      "Their strategic guidance helped us achieve better outcomes.",
    author: "RP Chief Executive Officer",
    company: "NextGen Tech",
    image: "/images/leaders/rp.webp",
  },
  {
    id: 2,
    quote:
      "Their strategic guidance helped us achieve better outcomes.",
    author: "By Mr. Ganesh Verma, CTO, Seasia Infotech",
    company: "NextGen Tech",
    image: "/images/leaders/ganesh-verma.webp",
  },
  {
    id: 3,
    quote:
      "Their strategic guidance helped us achieve better outcomes.",
    author: "Yashu Kapila, CQO – Seasia, CEO - BugRaptors",
    company: "NextGen Tech",
    image: "/images/leaders/yashu.webp",
  },
  {
    id: 4,
    quote:
      "Working with this team has transformed our business processes.",
    author: "Anil Rana",
    company: "Tech Corp",
    image: "/images/leaders/anil-rana.webp",
  },
  {
    id: 5,
    quote:
      "They always deliver more than expected and challenge the ordinary.",
    author: "Gurpreet Singh",
    company: "Innovate Ltd",
    image: "/images/leaders/gurpreet.webp",
  },
  {
    id: 6,
    quote:
      "Their strategic guidance helped us achieve better outcomes.",
    author: "By Abhishek, (Designation) at Seasia",
    company: "NextGen Tech",
    image: "/images/leaders/abhishek.webp",
  },
  {
    id: 7,
    quote:
      "Their strategic guidance helped us achieve better outcomes.",
    author: "Amardeep Pundir",
    company: "NextGen Tech",
    image: "/images/leaders/amardeep-pundir.png",
  },
];

async function getThoughtLeadershipPosts(page: number = 1, limit: number = 12) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogPost>("thought_leadership_articles");

    const baseQuery: Record<string, unknown> = { status: "Published" };
    const query = excludeDeleted(baseQuery);

    const skip = (page - 1) * limit;

    const [articles, total] = await Promise.all([
      collection.find(query).sort({ publishDate: -1 }).skip(skip).limit(limit).toArray(),
      collection.countDocuments(query),
    ]);

    const postsForClient: ThoughtLeadershipForClient[] = articles
      .filter((a) => Boolean(a.title && a.slug && a._id))
      .map((a) => ({
        _id: a._id!.toString(),
        title: a.title!,
        slug: a.slug!,
        excerpt: a.excerpt,
        featuredImage: a.featuredImage,
        featuredImageAlt: a.featuredImageAlt,
        author: a.author,
        tags: a.tags,
        status: a.status,
        publishDate: a.publishDate,
        views: a.views,
        readTime: Math.max(1, Math.ceil((a.content?.split(" ").length || 0) / 200)),
        formattedDate: a.publishDate
          ? new Date(a.publishDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "",
      }));

    return {
      posts: postsForClient,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  } catch (error) {
    console.error("Error fetching thought leadership posts:", error);
    return { posts: [], pagination: { page: 1, limit: 12, total: 0, pages: 0 } };
  }
}

export default async function ThoughtLeadershipPage() {
  const { posts, pagination } = await getThoughtLeadershipPosts();

  return (
    <ThoughtLeadershipListClient
      initialPosts={posts}
      initialPagination={pagination}
      testimonials={leaderTestimonials}
    />
  );
}
