import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getDatabase } from "@/lib/db/connection";
import { excludeDeleted } from "@/lib/db/softDelete";
import { filterSitemapPages, formatSitemapPath } from "@/lib/sitemap-url";

// Prevent this route from being pre-rendered during build
export const dynamic = 'force-dynamic';

// Helper function to get all pages from filesystem (same logic as /api/pages)
function getPages(dir, parent = "") {
  let pages = [];
  if (!fs.existsSync(dir)) return pages;
  
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      pages = pages.concat(getPages(fullPath, path.join(parent, item)));
    } else {
      if (/^page\.(js|ts|tsx|jsx)$/.test(item)) {
        const url = "/" + parent.replace(/\\/g, "/").replace(/\/page\..+$/, "");
        pages.push({ slug: url === "/" ? "" : url.replace(/^\//, "") });
      }
    }
  }
  return pages;
}

export async function GET() {
  const baseUrl = "https://www.seasiainfotech.com";

  // Helper to format date as YYYY-MM-DD (no time)
  const formatDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };
  const todayStr = formatDate(new Date());

  // Get pages directly from filesystem instead of HTTP request
  const appDir = path.join(process.cwd(), "src", "app");
  let pages = [];
  try {
    pages = getPages(appDir);
  } catch {
  }

  // Fetch published content from database collections
  let contentItems = [];
  try {
    const db = await getDatabase();
    const blogsCollection = db.collection('blogs');
    const thoughtLeadershipCollection = db.collection('thought_leadership_articles');
    const newsCollection = db.collection('news_articles');
    const pressReleaseCollection = db.collection('press_release_articles');

    const publishedQuery = excludeDeleted({ status: 'Published' });
    const publishedBlogQuery = excludeDeleted({
      status: 'Published',
      $or: [
        { blogType: 'Post' },
        { blogType: { $exists: false } },
        { blogType: null }
      ]
    });

    const [blogPosts, thoughtLeadershipPosts, newsPosts, pressReleasePosts] = await Promise.all([
      blogsCollection
        .find(publishedBlogQuery)
        .project({ slug: 1, blogType: 1, updatedAt: 1, publishDate: 1, lastModified: 1 })
        .toArray(),
      thoughtLeadershipCollection
        .find(publishedQuery)
        .project({ slug: 1, updatedAt: 1, publishDate: 1, lastModified: 1 })
        .toArray(),
      newsCollection
        .find(publishedQuery)
        .project({ slug: 1, updatedAt: 1, publishDate: 1, lastModified: 1 })
        .toArray(),
      pressReleaseCollection
        .find(publishedQuery)
        .project({ slug: 1, updatedAt: 1, publishDate: 1, lastModified: 1 })
        .toArray()
    ]);

    contentItems = [
      ...blogPosts.map((item) => ({ ...item, sitemapType: "Post" })),
      ...thoughtLeadershipPosts.map((item) => ({ ...item, sitemapType: "Thought & Leadership" })),
      ...newsPosts.map((item) => ({ ...item, sitemapType: "News" })),
      ...pressReleasePosts.map((item) => ({ ...item, sitemapType: "Press Release" }))
    ];
  } catch (error) {
    console.error('Error fetching content for sitemap:', error);
    // Continue without content items if there's an error
  }

  // Filter pages before generating sitemap entries.
  const filteredPages = filterSitemapPages(pages);

  // Sort pages to ensure homepage (slug === "") appears first
  const sortedPages = filteredPages.sort((a, b) => {
    if (a.slug === "" && b.slug !== "") return -1;
    if (a.slug !== "" && b.slug === "") return 1;
    return 0;
  });

  // Generate blog URLs
  const blogUrls = contentItems
    .filter((item) => item.slug) // Only include items with valid slugs
    .map((item) => {
      const routeMap = {
        Post: "/blog/",
        News: "/news/",
        "Thought & Leadership": "/thought-leadership/",
        "Press Release": "/news/"
      };
      const blogType = item.sitemapType || item.blogType || "Post";
      const prefix = routeMap[blogType] || "/blog/";
      const url = formatSitemapPath(`${prefix}${item.slug}`);
      // Use lastModified, updatedAt, or publishDate for lastmod, fallback to today
      let lastmod = todayStr;
      if (item.lastModified) {
        lastmod = formatDate(new Date(item.lastModified));
      } else if (item.updatedAt) {
        lastmod = formatDate(new Date(item.updatedAt));
      } else if (item.publishDate) {
        lastmod = formatDate(new Date(item.publishDate));
      }
      
      return `
    <url>
      <loc>${baseUrl}${url}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.7</priority>
    </url>`;
    })
    .join("");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${sortedPages
      .map((p) => {
        const url = formatSitemapPath(p.slug);
    
        return `
        <url>
          <loc>${baseUrl}${url}</loc>
          <lastmod>${todayStr}</lastmod>
          <changefreq>${url === "/" ? "daily" : "weekly"}</changefreq>
          <priority>${url === "/" ? "1.0" : "0.8"}</priority>
        </url>`;
      })
      .join("")}
    
    ${blogUrls}
    
    </urlset>`;

  return new NextResponse(sitemap, {
    headers: { "Content-Type": "text/xml" },
  });
}
