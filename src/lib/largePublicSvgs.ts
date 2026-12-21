/**
 * Public SVGs over ~200KB — render via next/image (unoptimized) in LogoLoop
 * so the browser can treat them like other image assets.
 */
export const LARGE_PUBLIC_SVG_PATHS = new Set<string>([
  "/images/globaltrust/drdo.svg",
  "/images/globaltrust/mwuce.svg",
]);

export function isLargePublicSvg(src: string | undefined): boolean {
  if (!src || !src.endsWith(".svg")) return false;
  return LARGE_PUBLIC_SVG_PATHS.has(src);
}
