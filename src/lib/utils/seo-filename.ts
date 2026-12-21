/**
 * Utility functions for generating SEO-friendly filenames
 */

/**
 * Converts a string to a URL-friendly slug
 * @param text - Text to convert to slug
 * @returns SEO-friendly slug
 */
export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces, underscores, and multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

/**
 * Generates an SEO-friendly filename from title, slug, and category
 * @param options - Options for filename generation
 * @returns SEO-friendly filename
 */
export interface SEOFilenameOptions {
  title?: string;
  slug?: string;
  category?: string;
  originalFilename?: string;
  extension?: string;
}

export function generateSEOFilename(options: SEOFilenameOptions): string {
  const { title, slug, category, originalFilename, extension } = options;

  // Determine the base name
  let baseName = '';

  // Priority: slug > title > originalFilename > default
  if (slug) {
    baseName = slug;
  } else if (title) {
    baseName = createSlug(title);
  } else if (originalFilename) {
    // Extract base name from original filename (without extension)
    const nameWithoutExt = originalFilename.replace(/\.[^/.]+$/, '');
    baseName = createSlug(nameWithoutExt);
  } else {
    baseName = 'image';
  }

  // Add category prefix if provided
  if (category) {
    const categorySlug = createSlug(category);
    baseName = `${categorySlug}-${baseName}`;
  }

  // Get extension
  let fileExtension = extension || 'jpg';
  if (originalFilename && !extension) {
    const extMatch = originalFilename.match(/\.([^.]+)$/);
    if (extMatch) {
      fileExtension = extMatch[1].toLowerCase();
    }
  }

  // Ensure extension is valid
  const validExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  if (!validExtensions.includes(fileExtension.toLowerCase())) {
    fileExtension = 'jpg';
  }

  // Limit filename length (max 100 characters for base name)
  if (baseName.length > 100) {
    baseName = baseName.substring(0, 100);
  }

  return `${baseName}.${fileExtension}`;
}

/**
 * Generates a unique SEO filename by appending a counter if file exists
 * @param baseFilename - Base SEO filename
 * @param existingFilenames - Array of existing filenames to check against
 * @returns Unique SEO filename
 */
export function generateUniqueSEOFilename(
  baseFilename: string,
  existingFilenames: string[] = []
): string {
  const baseName = baseFilename.replace(/\.[^/.]+$/, '');
  const extension = baseFilename.match(/\.([^.]+)$/)?.[1] || 'jpg';

  let filename = baseFilename;
  let counter = 1;

  while (existingFilenames.includes(filename)) {
    filename = `${baseName}-${counter}.${extension}`;
    counter++;
  }

  return filename;
}

/**
 * Extracts category from blog type or content type
 * @param blogType - Blog type (Post, News, Thought & Leadership)
 * @param postType - Post type (News, Press Release)
 * @returns Category string
 */
export function getCategoryFromType(
  blogType?: string,
  postType?: string
): string {
  if (postType === 'Press Release') {
    return 'press-release';
  }
  if (postType === 'News') {
    return 'news';
  }
  if (blogType === 'Thought & Leadership') {
    return 'thought-leadership';
  }
  if (blogType === 'News') {
    return 'news';
  }
  return 'blog';
}

