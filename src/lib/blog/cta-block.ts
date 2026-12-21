export type CtaButtonVariant = "primary" | "secondary" | "outline";

export interface BlogCtaBlockAttributes {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  backgroundColor: string;
  textColor: string;
  backgroundGradient: string;
  imageUrl: string;
  imageAlt: string;
  buttonVariant: CtaButtonVariant;
  padding: number;
  borderRadius: number;
}

export const CTA_BLOCK_DEFAULTS: BlogCtaBlockAttributes = {
  title: "Vibe-coded apps can bring compliance challenges",
  subtitle: "If your goals include launching an app for the general public. You need a compliant app.",
  buttonText: "Hire real experts",
  buttonUrl: "#",
  backgroundColor: "#4f63e7",
  textColor: "#ffffff",
  backgroundGradient: "",
  imageUrl: "",
  imageAlt: "",
  buttonVariant: "primary",
  padding: 28,
  borderRadius: 8,
};

const CTA_BUTTON_VARIANTS = new Set<CtaButtonVariant>(["primary", "secondary", "outline"]);

function clampNumber(value: unknown, min: number, max: number, fallback: number) {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  if (parsed < min || parsed > max) return fallback;
  return Math.round(parsed);
}

function normalizeText(value: unknown, fallback = "") {
  const text = typeof value === "string" ? value.trim() : "";
  return text || fallback;
}

function normalizeColor(value: unknown, fallback: string) {
  const color = typeof value === "string" ? value.trim() : "";
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color) ? color : fallback;
}

function normalizeGradient(value: unknown) {
  const gradient = typeof value === "string" ? value.trim() : "";
  if (!gradient) return "";

  const safeGradientPattern =
    /^linear-gradient\(\s*(?:\d{1,3}deg|to\s+(?:top|right|bottom|left)(?:\s+(?:top|right|bottom|left))?)\s*,\s*#[0-9a-fA-F]{3,6}(?:\s+\d{1,3}%?)?\s*,\s*#[0-9a-fA-F]{3,6}(?:\s+\d{1,3}%?)?\s*\)$/;
  return safeGradientPattern.test(gradient) ? gradient : "";
}

function isSafeHref(value: string) {
  if (value === "#") return true;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (value.startsWith("#")) return true;
  if (/^(https?:|mailto:|tel:)/i.test(value)) return true;
  return false;
}

function isSafeImageSrc(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (/^https?:/i.test(value)) return true;
  return false;
}

function normalizeHref(value: unknown, fallback: string) {
  const href = typeof value === "string" ? value.trim() : "";
  return href && isSafeHref(href) ? href : fallback;
}

function normalizeImageSrc(value: unknown) {
  const src = typeof value === "string" ? value.trim() : "";
  return src && isSafeImageSrc(src) ? src : "";
}

export function normalizeCtaBlockAttributes(
  attrs: Partial<BlogCtaBlockAttributes> | Record<string, unknown> = {},
): BlogCtaBlockAttributes {
  const buttonVariant = normalizeText(attrs.buttonVariant, CTA_BLOCK_DEFAULTS.buttonVariant);

  return {
    title: normalizeText(attrs.title, CTA_BLOCK_DEFAULTS.title),
    subtitle: normalizeText(attrs.subtitle, CTA_BLOCK_DEFAULTS.subtitle),
    buttonText: normalizeText(attrs.buttonText, CTA_BLOCK_DEFAULTS.buttonText),
    buttonUrl: normalizeHref(attrs.buttonUrl, CTA_BLOCK_DEFAULTS.buttonUrl),
    backgroundColor: normalizeColor(attrs.backgroundColor, CTA_BLOCK_DEFAULTS.backgroundColor),
    textColor: normalizeColor(attrs.textColor, CTA_BLOCK_DEFAULTS.textColor),
    backgroundGradient: normalizeGradient(attrs.backgroundGradient),
    imageUrl: normalizeImageSrc(attrs.imageUrl),
    imageAlt: normalizeText(attrs.imageAlt),
    buttonVariant: CTA_BUTTON_VARIANTS.has(buttonVariant as CtaButtonVariant)
      ? (buttonVariant as CtaButtonVariant)
      : CTA_BLOCK_DEFAULTS.buttonVariant,
    padding: clampNumber(attrs.padding, 12, 64, CTA_BLOCK_DEFAULTS.padding),
    borderRadius: clampNumber(attrs.borderRadius, 0, 32, CTA_BLOCK_DEFAULTS.borderRadius),
  };
}

export function encodeCtaConfigAttribute(attrs: Partial<BlogCtaBlockAttributes>) {
  return encodeURIComponent(JSON.stringify(normalizeCtaBlockAttributes(attrs)));
}

export function parseCtaConfigAttribute(value: string | null | undefined): BlogCtaBlockAttributes {
  if (!value) return CTA_BLOCK_DEFAULTS;

  try {
    return normalizeCtaBlockAttributes(JSON.parse(decodeURIComponent(value)));
  } catch {
    try {
      const decoded = value
        .replace(/&quot;/g, '"')
        .replace(/&#34;/g, '"')
        .replace(/&amp;/g, "&");
      return normalizeCtaBlockAttributes(JSON.parse(decoded));
    } catch {
      return CTA_BLOCK_DEFAULTS;
    }
  }
}

export function readCtaConfigFromElement(element: HTMLElement): BlogCtaBlockAttributes {
  const config = parseCtaConfigAttribute(element.getAttribute("data-cta-config"));
  const fallbackTitle = element.querySelector(".blog-cta-title")?.textContent || undefined;
  const fallbackSubtitle = element.querySelector(".blog-cta-description")?.textContent || undefined;
  const fallbackButton = element.querySelector<HTMLAnchorElement>(".blog-cta-button");
  const fallbackImage = element.querySelector<HTMLImageElement>(".blog-cta-media img");

  return normalizeCtaBlockAttributes({
    ...config,
    title: config.title || fallbackTitle,
    subtitle: config.subtitle || fallbackSubtitle,
    buttonText: config.buttonText || fallbackButton?.textContent || undefined,
    buttonUrl: config.buttonUrl || fallbackButton?.getAttribute("href") || undefined,
    imageUrl: config.imageUrl || fallbackImage?.getAttribute("src") || undefined,
    imageAlt: config.imageAlt || fallbackImage?.getAttribute("alt") || undefined,
  });
}

export function getCtaBlockStyle(attrs: Partial<BlogCtaBlockAttributes>) {
  const config = normalizeCtaBlockAttributes(attrs);
  const background = config.backgroundGradient || config.backgroundColor;
  const columns = config.imageUrl
    ? "repeat(auto-fit, minmax(min(260px, 100%), 1fr))"
    : "minmax(0, 1fr)";

  return [
    "display: grid",
    `grid-template-columns: ${columns}`,
    "align-items: center",
    "gap: 1.5rem",
    "margin: 2rem 0",
    "overflow: hidden",
    "box-shadow: 0 16px 34px rgba(15, 23, 42, 0.12)",
    `background: ${background}`,
    `color: ${config.textColor}`,
    `padding: ${config.padding}px`,
    `border-radius: ${config.borderRadius}px`,
  ].join("; ");
}

export function getCtaTitleStyle() {
  return [
    "margin: 0 0 0.75rem",
    "padding-left: 0",
    "color: inherit",
    "font-size: clamp(1.35rem, 2.4vw, 2rem)",
    "line-height: 1.16",
    "font-weight: 700",
    "letter-spacing: 0",
  ].join("; ");
}

export function getCtaDescriptionStyle() {
  return [
    "margin: 0 0 1.25rem",
    "color: inherit",
    "font-size: 1rem",
    "line-height: 1.65",
    "opacity: 0.94",
    "white-space: pre-line",
  ].join("; ");
}

export function getCtaButtonStyle(attrs: Partial<BlogCtaBlockAttributes>) {
  const config = normalizeCtaBlockAttributes(attrs);
  const variants: Record<CtaButtonVariant, string[]> = {
    primary: [
      "background: #ffffff",
      "color: #1d4ed8 !important",
      "border-color: #ffffff",
      "box-shadow: 0 12px 24px rgba(15, 23, 42, 0.16)",
    ],
    secondary: [
      "background: rgba(255, 255, 255, 0.18)",
      "color: inherit !important",
      "border-color: rgba(255, 255, 255, 0.32)",
    ],
    outline: [
      "background: transparent",
      "color: inherit !important",
      "border-color: currentColor",
    ],
  };

  return [
    "display: inline-flex",
    "align-items: center",
    "justify-content: center",
    "min-height: 2.75rem",
    "max-width: 100%",
    "padding: 0.75rem 1.45rem",
    "border-radius: 0.5rem",
    "border: 1px solid transparent",
    "font-size: 0.95rem",
    "font-weight: 700",
    "line-height: 1.2",
    "text-decoration: none",
    "word-break: break-word",
    ...variants[config.buttonVariant],
  ].join("; ");
}

export function getCtaMediaStyle() {
  return [
    "display: flex",
    "justify-content: center",
    "align-items: center",
    "min-width: 0",
  ].join("; ");
}

export function getCtaImageStyle() {
  return [
    "width: min(100%, 240px)",
    "height: auto",
    "margin: 0",
    "border-radius: 0.5rem",
    "box-shadow: none",
    "object-fit: contain",
  ].join("; ");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttribute(value: string) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

export function renderBlogCtaBlockHtml(attrs: Partial<BlogCtaBlockAttributes>) {
  const config = normalizeCtaBlockAttributes(attrs);
  const configAttribute = encodeCtaConfigAttribute(config);
  const hasImage = Boolean(config.imageUrl);
  const className = `blog-cta-block${hasImage ? " blog-cta-block--with-image" : ""}`;
  const buttonClassName = `blog-cta-button blog-cta-button--${config.buttonVariant}`;

  return [
    `<section class="${className}" data-type="custom-cta-block" data-cta-config="${configAttribute}" style="${escapeAttribute(getCtaBlockStyle(config))}">`,
    '<div class="blog-cta-content">',
    `<h2 class="blog-cta-title" style="${escapeAttribute(getCtaTitleStyle())}">${escapeHtml(config.title)}</h2>`,
    config.subtitle ? `<p class="blog-cta-description" style="${escapeAttribute(getCtaDescriptionStyle())}">${escapeHtml(config.subtitle)}</p>` : "",
    `<a class="${buttonClassName}" href="${escapeAttribute(config.buttonUrl)}" style="${escapeAttribute(getCtaButtonStyle(config))}">${escapeHtml(config.buttonText)}</a>`,
    "</div>",
    hasImage
      ? `<div class="blog-cta-media" style="${escapeAttribute(getCtaMediaStyle())}"><img src="${escapeAttribute(config.imageUrl)}" alt="${escapeAttribute(config.imageAlt)}" loading="lazy" style="${escapeAttribute(getCtaImageStyle())}" /></div>`
      : "",
    "</section>",
  ].join("");
}
