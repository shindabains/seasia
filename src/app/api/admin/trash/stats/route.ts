import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogCategory, BlogPost, TestimonialEntry } from '@/lib/db/models';
import { onlyDeleted } from '@/lib/db/softDelete';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const db = await getDatabase();

    // Count deleted categories
    const categoriesCollection = db.collection<BlogCategory>('blog_categories');
    const categoriesBase: Record<string, unknown> = {};
    const deletedCategoriesQuery = onlyDeleted(categoriesBase);
    const deletedCategoriesCount = await categoriesCollection.countDocuments(deletedCategoriesQuery);

    // Count deleted testimonials
    const testimonialsCollection = db.collection<TestimonialEntry>('testimonial_entries');
    const testimonialsBase: Record<string, unknown> = {};
    const deletedTestimonialsQuery = onlyDeleted(testimonialsBase);
    const deletedTestimonialsCount = await testimonialsCollection.countDocuments(deletedTestimonialsQuery);

    // Count deleted thought leadership
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
    const thoughtBase: Record<string, unknown> = {};
    const deletedThoughtLeadershipQuery = onlyDeleted(thoughtBase);
    const deletedThoughtLeadershipCount = await thoughtLeadershipArticlesCollection.countDocuments(deletedThoughtLeadershipQuery);

    // Count deleted blogs
    const blogsCollection = db.collection<BlogPost>('blogs');
    const blogsBase: Record<string, unknown> = {};
    const deletedBlogsQuery = onlyDeleted(blogsBase);
    const deletedBlogsCount = await blogsCollection.countDocuments(deletedBlogsQuery);

    // Count deleted news & PR items
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');
    const newsBase: Record<string, unknown> = {};
    const deletedNewsArticlesQuery = onlyDeleted(newsBase);
    const deletedPressBase: Record<string, unknown> = {};
    const deletedPressReleasesQuery = onlyDeleted(deletedPressBase);
    const deletedNewsCount = await newsArticlesCollection.countDocuments(deletedNewsArticlesQuery);
    const deletedPressReleasesCount = await pressReleaseArticlesCollection.countDocuments(deletedPressReleasesQuery);
    const deletedNewsPrCount = deletedNewsCount + deletedPressReleasesCount;

    // Count recently deleted (last 7 days) - all content types
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentlyDeletedQuery = onlyDeleted({
      deletedAt: { $gte: sevenDaysAgo }
    });

    const recentlyDeletedCategoriesCount = await categoriesCollection.countDocuments(recentlyDeletedQuery);
    const recentlyDeletedTestimonialsCount = await testimonialsCollection.countDocuments(recentlyDeletedQuery);
    const recentlyDeletedThoughtLeadershipCount = await thoughtLeadershipArticlesCollection.countDocuments(recentlyDeletedQuery);
    const recentlyDeletedBlogsCount = await blogsCollection.countDocuments(recentlyDeletedQuery);
    const recentlyDeletedNewsCount = await newsArticlesCollection.countDocuments(recentlyDeletedQuery);
    const recentlyDeletedPressReleasesCount = await pressReleaseArticlesCollection.countDocuments(recentlyDeletedQuery);
    const recentlyDeletedCount = recentlyDeletedCategoriesCount + recentlyDeletedTestimonialsCount + recentlyDeletedThoughtLeadershipCount + recentlyDeletedBlogsCount + recentlyDeletedNewsCount + recentlyDeletedPressReleasesCount;

    // Calculate total
    const totalDeleted = deletedCategoriesCount + deletedTestimonialsCount + deletedThoughtLeadershipCount + deletedBlogsCount + deletedNewsPrCount;

    const stats = {
      totalDeleted: {
        value: totalDeleted.toString(),
        change: '0.0',
        changeType: 'positive' as const
      },
      deletedBlogs: {
        value: deletedBlogsCount.toString(),
        change: '0.0',
        changeType: 'positive' as const
      },
      deletedNewsPr: {
        value: deletedNewsPrCount.toString(),
        change: '0.0',
        changeType: 'positive' as const
      },
      deletedThoughtLeadership: {
        value: deletedThoughtLeadershipCount.toString(),
        change: '0.0',
        changeType: 'positive' as const
      },
      deletedFAQs: {
        value: '0',
        change: '0.0',
        changeType: 'positive' as const
      },
      deletedTestimonials: {
        value: deletedTestimonialsCount.toString(),
        change: '0.0',
        changeType: 'positive' as const
      },
      deletedCategories: {
        value: deletedCategoriesCount.toString(),
        change: '0.0',
        changeType: 'positive' as const
      },
      recentlyDeleted: {
        value: recentlyDeletedCount.toString(),
        change: '0.0',
        changeType: 'positive' as const
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Error fetching trash stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trash statistics' },
      { status: 500 }
    );
  }
}


