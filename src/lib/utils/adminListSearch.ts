/**
 * Admin list search: avoid scanning full `content` (large HTML) — match title, slug, excerpt, tags only.
 */
export function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Returns an `$or` fragment for MongoDB, or null if search is empty. */
export function buildAdminListTextSearchOr(searchRaw: string): Record<string, unknown> | null {
  const trimmed = searchRaw.trim();
  if (!trimmed) return null;
  const safe = escapeRegex(trimmed);
  return {
    $or: [
      { title: { $regex: safe, $options: 'i' } },
      { slug: { $regex: safe, $options: 'i' } },
      { excerpt: { $regex: safe, $options: 'i' } },
      { tags: { $in: [new RegExp(safe, 'i')] } },
    ],
  };
}

/** FAQ admin list: skip heavy `answer` HTML — match slug, mapping, and question text only. */
export function buildAdminFaqListSearchOr(searchRaw: string): Record<string, unknown> | null {
  const trimmed = searchRaw.trim();
  if (!trimmed) return null;
  const safe = escapeRegex(trimmed);
  return {
    $or: [
      { slug: { $regex: safe, $options: 'i' } },
      { mappedTo: { $regex: safe, $options: 'i' } },
      { mappedToBlogId: { $regex: safe, $options: 'i' } },
      { 'questions.question': { $regex: safe, $options: 'i' } },
    ],
  };
}

/** Category admin list: name + slug only (fast; skips long description body). */
export function buildAdminCategoryListSearchOr(searchRaw: string): Record<string, unknown> | null {
  const trimmed = searchRaw.trim();
  if (!trimmed) return null;
  const safe = escapeRegex(trimmed);
  return {
    $or: [
      { name: { $regex: safe, $options: 'i' } },
      { slug: { $regex: safe, $options: 'i' } },
    ],
  };
}

/** Testimonial admin list: skip long `review` text in the query. */
export function buildAdminTestimonialListSearchOr(searchRaw: string): Record<string, unknown> | null {
  const trimmed = searchRaw.trim();
  if (!trimmed) return null;
  const safe = escapeRegex(trimmed);
  return {
    $or: [
      { clientName: { $regex: safe, $options: 'i' } },
      { clientCompany: { $regex: safe, $options: 'i' } },
      { clientDesignation: { $regex: safe, $options: 'i' } },
      { projectLink: { $regex: safe, $options: 'i' } },
    ],
  };
}

/** Portfolio admin list: skip long `description` body in the query. */
export function buildAdminPortfolioListSearchOr(searchRaw: string): Record<string, unknown> | null {
  const trimmed = searchRaw.trim();
  if (!trimmed) return null;
  const safe = escapeRegex(trimmed);
  return {
    $or: [
      { title: { $regex: safe, $options: 'i' } },
      { slug: { $regex: safe, $options: 'i' } },
      { client: { $regex: safe, $options: 'i' } },
      { industry: { $regex: safe, $options: 'i' } },
    ],
  };
}
