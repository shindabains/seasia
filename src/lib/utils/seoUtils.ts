/**
 * Utility functions for handling SEO data consistently across the application
 */

export interface SEOFields {
  metaTitle?: string;
  metaDescription?: string;
  focusKeywords?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schemaMarkup?: string;
  enableSchema?: boolean;
}

/**
 * Extracts and validates SEO fields from request body
 * Ensures all SEO fields are properly typed and have default values
 */
export function extractSEOFields(body: unknown): SEOFields {
  const bodyObj = body as Record<string, unknown>;
  return {
    metaTitle: typeof bodyObj.metaTitle === 'string' ? bodyObj.metaTitle : '',
    metaDescription: typeof bodyObj.metaDescription === 'string' ? bodyObj.metaDescription : '',
    focusKeywords: typeof bodyObj.focusKeywords === 'string' ? bodyObj.focusKeywords : '',
    canonicalUrl: typeof bodyObj.canonicalUrl === 'string' ? bodyObj.canonicalUrl : '',
    ogTitle: typeof bodyObj.ogTitle === 'string' ? bodyObj.ogTitle : '',
    ogDescription: typeof bodyObj.ogDescription === 'string' ? bodyObj.ogDescription : '',
    ogImage: typeof bodyObj.ogImage === 'string' ? bodyObj.ogImage : '',
    twitterTitle: typeof bodyObj.twitterTitle === 'string' ? bodyObj.twitterTitle : '',
    twitterDescription: typeof bodyObj.twitterDescription === 'string' ? bodyObj.twitterDescription : '',
    twitterImage: typeof bodyObj.twitterImage === 'string' ? bodyObj.twitterImage : '',
    schemaMarkup: typeof bodyObj.schemaMarkup === 'string' ? bodyObj.schemaMarkup : '',
    enableSchema: typeof bodyObj.enableSchema === 'boolean' ? bodyObj.enableSchema : true,
  };
}

/**
 * Validates SEO field lengths and formats
 */
export function validateSEOFields(seoFields: SEOFields): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Meta title should be under 60 characters for optimal SEO
  if (seoFields.metaTitle && seoFields.metaTitle.length > 60) {
    errors.push('Meta title should be under 60 characters for optimal SEO');
  }

  // Meta description should be under 160 characters for optimal SEO
  if (seoFields.metaDescription && seoFields.metaDescription.length > 160) {
    errors.push('Meta description should be under 160 characters for optimal SEO');
  }

  // Validate URLs if provided
  const urlFields = ['canonicalUrl', 'ogImage', 'twitterImage'] as const;
  urlFields.forEach(field => {
    const url = seoFields[field];
    if (url && url.trim() && !isValidUrl(url)) {
      errors.push(`${field} must be a valid URL`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Simple URL validation
 */
function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
}

/**
 * Logs SEO fields for debugging purposes
 */
export function logSEOFields(context: string, seoFields: SEOFields): void {
  console.warn(`🔍 SEO Debug [${context}]:`, {
    metaTitle: seoFields.metaTitle || '[empty]',
    metaDescription: seoFields.metaDescription || '[empty]',
    focusKeywords: seoFields.focusKeywords || '[empty]',
    canonicalUrl: seoFields.canonicalUrl || '[empty]',
    ogTitle: seoFields.ogTitle || '[empty]',
    ogDescription: seoFields.ogDescription || '[empty]',
    ogImage: seoFields.ogImage || '[empty]',
    twitterTitle: seoFields.twitterTitle || '[empty]',
    twitterDescription: seoFields.twitterDescription || '[empty]',
    twitterImage: seoFields.twitterImage || '[empty]',
    schemaMarkup: seoFields.schemaMarkup ? '[present]' : '[empty]',
    enableSchema: seoFields.enableSchema
  });
}
