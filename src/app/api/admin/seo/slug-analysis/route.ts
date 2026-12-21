import { authOptions } from '@/lib/auth/config';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// Mock database of existing slugs - in a real app, this would query your database
const existingSlugs = [
  'about-us',
  'services',
  'contact',
  'blog',
  'case-studies',
  'brand-development-lifecycle',
  'ai-as-a-service',
  'design-development-as-a-service',
  'growth-as-a-service',
  'staff-as-a-service',
  'ui-ux-design',
  'graphic-design',
  'content-marketing',
  'performance-marketing',
  'organic-visibility',
  'low-code-no-code-development'
];

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has required role (Admin, Editor, or Author)
    const userRole = session.user?.role;
    if (!['Admin', 'Editor', 'Author'].includes(userRole)) {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
    }

    const { slug } = await request.json();

    if (!slug || typeof slug !== 'string') {
      return NextResponse.json(
        { error: 'Slug is required and must be a string' },
        { status: 400 }
      );
    }

    // Normalize the slug
    const normalizedSlug = slug.toLowerCase().trim();

    // Check for exact duplicates
    const exactDuplicates = existingSlugs.filter(existing => existing === normalizedSlug);

    // Check for similar slugs (partial matches)
    const similarSlugs = existingSlugs.filter(existing =>
      existing.includes(normalizedSlug) || normalizedSlug.includes(existing)
    ).filter(slug => slug !== normalizedSlug);

    // Generate suggestions
    const suggestions = generateSlugSuggestions(normalizedSlug, existingSlugs);

    const analysis = {
      slug: normalizedSlug,
      duplicates: [...exactDuplicates, ...similarSlugs],
      suggestions,
      isUnique: exactDuplicates.length === 0,
      totalExisting: existingSlugs.length,
      analysis: {
        length: normalizedSlug.length,
        wordCount: normalizedSlug.split('-').length,
        hasNumbers: /\d/.test(normalizedSlug),
        hasSpecialChars: /[^a-z0-9-]/.test(normalizedSlug)
      }
    };

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Slug analysis error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateSlugSuggestions(slug: string, existingSlugs: string[]): string[] {
  const suggestions: string[] = [];
  const baseSlug = slug.replace(/-\d+$/, ''); // Remove trailing numbers

  // Add common suffixes
  const suffixes = ['guide', 'tutorial', 'complete-guide', 'overview', 'tips', 'examples'];

  suffixes.forEach(suffix => {
    const suggestion = `${baseSlug}-${suffix}`;
    if (!existingSlugs.includes(suggestion)) {
      suggestions.push(suggestion);
    }
  });

  // Add numbered variations
  for (let i = 1; i <= 3; i++) {
    const suggestion = `${baseSlug}-${i}`;
    if (!existingSlugs.includes(suggestion)) {
      suggestions.push(suggestion);
    }
  }

  // Add year-based suggestions
  const currentYear = new Date().getFullYear();
  const yearSuggestion = `${baseSlug}-${currentYear}`;
  if (!existingSlugs.includes(yearSuggestion)) {
    suggestions.push(yearSuggestion);
  }

  return suggestions.slice(0, 6); // Return max 6 suggestions
}
