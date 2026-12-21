import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CTA_BLOCK_DEFAULTS,
  parseCtaConfigAttribute,
  renderBlogCtaBlockHtml,
} from "./cta-block";

describe("renderBlogCtaBlockHtml", () => {
  it("serializes the full CTA configuration into a structured data attribute", () => {
    const html = renderBlogCtaBlockHtml({
      title: "Vibe-coded apps can bring compliance challenges",
      subtitle: "If your goals include launching an app for the general public.\nYou need a compliant app.",
      buttonText: "Hire real experts",
      buttonUrl: "https://example.com/hire",
      backgroundColor: "#4f63e7",
      textColor: "#ffffff",
      backgroundGradient: "linear-gradient(135deg, #4f63e7 0%, #5b6ff4 100%)",
      imageUrl: "/uploads/blogs/cta-team.png",
      imageAlt: "Team reviewing compliance screens",
      buttonVariant: "outline",
      padding: 28,
      borderRadius: 8,
    });

    const configMatch = html.match(/data-cta-config="([^"]+)"/);
    assert.ok(configMatch, "CTA HTML should include structured JSON config");

    const config = parseCtaConfigAttribute(configMatch[1]);
    assert.equal(config.title, "Vibe-coded apps can bring compliance challenges");
    assert.equal(config.subtitle.includes("\nYou need a compliant app."), true);
    assert.equal(config.buttonText, "Hire real experts");
    assert.equal(config.buttonUrl, "https://example.com/hire");
    assert.equal(config.backgroundColor, "#4f63e7");
    assert.equal(config.textColor, "#ffffff");
    assert.equal(config.backgroundGradient, "linear-gradient(135deg, #4f63e7 0%, #5b6ff4 100%)");
    assert.equal(config.imageUrl, "/uploads/blogs/cta-team.png");
    assert.equal(config.imageAlt, "Team reviewing compliance screens");
    assert.equal(config.buttonVariant, "outline");
    assert.equal(config.padding, 28);
    assert.equal(config.borderRadius, 8);

    assert.match(html, /class="blog-cta-block/);
    assert.match(html, /class="blog-cta-button blog-cta-button--outline"/);
    assert.match(html, /alt="Team reviewing compliance screens"/);
  });

  it("normalizes missing fields and blocks unsafe href/src values", () => {
    const html = renderBlogCtaBlockHtml({
      title: "",
      buttonUrl: "javascript:alert(1)",
      imageUrl: "javascript:alert(2)",
      buttonVariant: "unknown" as never,
      padding: -10,
      borderRadius: 100,
    });

    const configMatch = html.match(/data-cta-config="([^"]+)"/);
    assert.ok(configMatch, "CTA HTML should include structured JSON config");

    const config = parseCtaConfigAttribute(configMatch[1]);
    assert.equal(config.title, CTA_BLOCK_DEFAULTS.title);
    assert.equal(config.buttonUrl, CTA_BLOCK_DEFAULTS.buttonUrl);
    assert.equal(config.imageUrl, "");
    assert.equal(config.buttonVariant, CTA_BLOCK_DEFAULTS.buttonVariant);
    assert.equal(config.padding, CTA_BLOCK_DEFAULTS.padding);
    assert.equal(config.borderRadius, CTA_BLOCK_DEFAULTS.borderRadius);
    assert.doesNotMatch(html, /javascript:/i);
  });
});
