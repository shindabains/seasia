type SitemapPage = {
  slug: string;
};

const EXCLUDED_SITEMAP_SLUGS = new Set([
  "admin",
  "api",
  "_next",
  "static",
  "sitemap.xml",
  "sitemap",
  "robots.txt",
  "thankyou",
  "lp/healthcare/usa/thankyou",
  "lp/healthcare/uae/thankyou",
  "lp/ecommerce/uae/thankyou",
  "lp/ecommerce/usa/thankyou",
  "revamp",
  "404",
  "404-page",
  "draft",
  "preview",
  "blog/[slug]",
  "blogs/[slug]",
  "ai-legal-chatbot",
  "dashboard",
  "dashboard-view",
  "coming-soon",
  "real-estate-erp",
  "healthcare-app",
  "mental-health-app-development",
  "mindfulness-app-development",
  "health-benefits-management-software",
  "dubai-uae",
  "us/(home)",
  "lp/healthcare/ae/thankyou",
  "us/healthcare-software-development/thank-you"
]);

function normalizeSitemapSlug(slug: string | null | undefined): string {
  return String(slug ?? "").trim().replace(/^\/+|\/+$/g, "");
}

export function formatSitemapPath(slug: string | null | undefined): string {
  const normalizedSlug = normalizeSitemapSlug(slug);

  return normalizedSlug ? `/${normalizedSlug}` : "/";
}

function isExcludedSitemapSlug(slug: string): boolean {
  if (slug.includes("[") && slug.includes("]")) {
    return true;
  }

  return [...EXCLUDED_SITEMAP_SLUGS].some(
    (excludedSlug) => slug === excludedSlug || slug.startsWith(`${excludedSlug}/`),
  );
}

export function filterSitemapPages<TPage extends SitemapPage>(pages: TPage[]): TPage[] {
  return pages.filter((page) => !isExcludedSitemapSlug(normalizeSitemapSlug(page.slug)));
}
