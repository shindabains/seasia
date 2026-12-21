import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { filterSitemapPages, formatSitemapPath } from "./sitemap-url";

describe("formatSitemapPath", () => {
  it("keeps the homepage as a single slash", () => {
    assert.equal(formatSitemapPath(""), "/");
  });

  it("formats page slugs without a trailing slash", () => {
    assert.equal(formatSitemapPath("about-us"), "/about-us");
    assert.equal(formatSitemapPath("services/web-development"), "/services/web-development");
  });
});

describe("filterSitemapPages", () => {
  it("removes sitemap-only pages by exact slug", () => {
    const pages = [
      { slug: "" },
      { slug: "dashboard" },
      { slug: "dashboard-view" },
      { slug: "coming-soon" },
      { slug: "real-estate-erp" },
      { slug: "real-estate-erp-software" },
      { slug: "healthcare-app" },
      { slug: "mental-health-app-development" },
      { slug: "mindfulness-app-development" },
      { slug: "health-benefits-management-software" },
      { slug: "about-us" },
    ];

    assert.deepEqual(filterSitemapPages(pages), [
      { slug: "" },
      { slug: "real-estate-erp-software" },
      { slug: "about-us" },
    ]);
  });
});
