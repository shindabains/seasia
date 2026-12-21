import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, TestimonialEntry } from '@/lib/db/models';
import { excludeDeleted } from '@/lib/db/softDelete';
import type { Collection, Document, Filter } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Scope handling: global (default) or current user only when scope=self and not Admin
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get('scope');
    const isSelfScope = scope === 'self' && session.user?.role !== 'Admin';
    const authorRegex = isSelfScope
      ? { $regex: (session.user?.name || session.user?.email || ''), $options: 'i' }
      : undefined;

    // Collections
    const blogsCollection = db.collection<BlogPost>('blogs');
    const newsArticlesCollection = db.collection<BlogPost>('news_articles');
    const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');
    const faqsCollection = db.collection('faqs');
    const testimonialsCollection = db.collection<TestimonialEntry>('testimonial_entries');

    // Base query with soft delete exclusion
    const blogBaseQuery: Filter<BlogPost> = excludeDeleted<Filter<BlogPost>>({});
    const blogBaseQueryWithAuthor: Filter<BlogPost> = isSelfScope && authorRegex
      ? excludeDeleted<Filter<BlogPost>>({ author: authorRegex })
      : blogBaseQuery;
    const testimonialBaseQuery: Filter<TestimonialEntry> = excludeDeleted<Filter<TestimonialEntry>>({});

    // Total Blogs (blogType: 'Post')
    const totalBlogsQuery: Filter<BlogPost> = {
      ...blogBaseQueryWithAuthor,
      blogType: { $eq: 'Post' }
    };
    // Total News (from newsPr collection)
    const totalNewsQuery: Filter<BlogPost> = isSelfScope && authorRegex
      ? excludeDeleted<Filter<BlogPost>>({ author: authorRegex })
      : blogBaseQuery;

    // Total Thought Leadership (from thought_leadership_articles collection)
    const totalThoughtLeadershipQuery: Filter<BlogPost> = isSelfScope && authorRegex
      ? excludeDeleted<Filter<BlogPost>>({ author: authorRegex })
      : excludeDeleted<Filter<BlogPost>>({});
    const [
      totalBlogs,
      totalNews,
      totalPR,
      totalThoughtLeadership,
      totalFAQs,
      totalTestimonials
    ] = await Promise.all([
      blogsCollection.countDocuments(totalBlogsQuery),
      newsArticlesCollection.countDocuments(totalNewsQuery),
      pressReleaseArticlesCollection.countDocuments(totalNewsQuery),
      thoughtLeadershipArticlesCollection.countDocuments(totalThoughtLeadershipQuery),
      faqsCollection.countDocuments({ status: 'Active' }),
      testimonialsCollection.countDocuments(testimonialBaseQuery)
    ]);

    // Calculate changes for each metric
    const calculateChange = async <T extends Document = Document>(
      collection: Collection<T>,
      lastMonthQuery: Filter<T> | Record<string, unknown>,
      thisMonthQuery: Filter<T> | Record<string, unknown>
    ) => {
      const [lastMonthCount, thisMonthCount] = await Promise.all([
        collection.countDocuments(lastMonthQuery as Filter<T>),
        collection.countDocuments(thisMonthQuery as Filter<T>)
      ]);

      return lastMonthCount > 0
        ? ((thisMonthCount - lastMonthCount) / lastMonthCount * 100).toFixed(1)
        : '0';
    };

    const sumViewsByQuery = async (
      collection: Collection<BlogPost>,
      match: Filter<BlogPost>
    ): Promise<number> => {
      const [result] = await collection
        .aggregate<{ totalViews: number }>([
          { $match: match },
          { $group: { _id: null, totalViews: { $sum: { $ifNull: ['$views', 0] } } } }
        ])
        .toArray();

      return result?.totalViews ?? 0;
    };

    // Blogs change
    const blogsLastMonthQuery: Filter<BlogPost> = {
      ...blogBaseQueryWithAuthor,
      blogType: { $eq: 'Post' },
      createdAt: { $lt: thisMonth }
    };
    const blogsThisMonthQuery: Filter<BlogPost> = {
      ...blogBaseQueryWithAuthor,
      blogType: { $eq: 'Post' },
      createdAt: { $gte: thisMonth }
    };
    const newsLastMonthQuery = {
      ...totalNewsQuery,
      createdAt: { $lt: thisMonth }
    };
    const newsThisMonthQuery = {
      ...totalNewsQuery,
      createdAt: { $gte: thisMonth }
    };

    const prLastMonthQuery = {
      ...totalNewsQuery,
      createdAt: { $lt: thisMonth }
    };
    const prThisMonthQuery = {
      ...totalNewsQuery,
      createdAt: { $gte: thisMonth }
    };

    const thoughtLeadershipBaseQuery: Filter<BlogPost> = isSelfScope && authorRegex
      ? excludeDeleted<Filter<BlogPost>>({ author: authorRegex })
      : excludeDeleted<Filter<BlogPost>>({});
    const thoughtLeadershipLastMonthQuery: Filter<BlogPost> = {
      ...thoughtLeadershipBaseQuery,
      createdAt: { $lt: thisMonth }
    };
    const thoughtLeadershipThisMonthQuery: Filter<BlogPost> = {
      ...thoughtLeadershipBaseQuery,
      createdAt: { $gte: thisMonth }
    };

    const faqsLastMonthQuery = { status: 'Active', createdAt: { $lt: thisMonth } };
    const faqsThisMonthQuery = { status: 'Active', createdAt: { $gte: thisMonth } };

    const testimonialsLastMonthQuery: Filter<TestimonialEntry> = {
      ...testimonialBaseQuery,
      createdAt: { $lt: thisMonth }
    };
    const testimonialsThisMonthQuery: Filter<TestimonialEntry> = {
      ...testimonialBaseQuery,
      createdAt: { $gte: thisMonth }
    };

    const [
      blogsChange,
      newsChange,
      prChange,
      thoughtLeadershipChange,
      faqsChange,
      testimonialsChange
    ] = await Promise.all([
      calculateChange(blogsCollection, blogsLastMonthQuery, blogsThisMonthQuery),
      calculateChange(newsArticlesCollection, newsLastMonthQuery, newsThisMonthQuery),
      calculateChange(pressReleaseArticlesCollection, prLastMonthQuery, prThisMonthQuery),
      calculateChange(
        thoughtLeadershipArticlesCollection,
        thoughtLeadershipLastMonthQuery,
        thoughtLeadershipThisMonthQuery
      ),
      calculateChange(faqsCollection, faqsLastMonthQuery, faqsThisMonthQuery),
      calculateChange(
        testimonialsCollection,
        testimonialsLastMonthQuery,
        testimonialsThisMonthQuery
      )
    ]);

    // Page Views - broken down by type using aggregation to avoid loading all documents
    const blogsViewsQuery: Filter<BlogPost> = {
      ...blogBaseQueryWithAuthor,
      blogType: { $eq: 'Post' }
    };
    const thoughtLeadershipViewsQuery: Filter<BlogPost> = thoughtLeadershipBaseQuery;

    const [
      blogsPageViews,
      newsPageViews,
      prPageViews,
      thoughtLeadershipPageViews
    ] = await Promise.all([
      sumViewsByQuery(blogsCollection, blogsViewsQuery),
      sumViewsByQuery(newsArticlesCollection, totalNewsQuery),
      sumViewsByQuery(pressReleaseArticlesCollection, totalNewsQuery),
      sumViewsByQuery(thoughtLeadershipArticlesCollection, thoughtLeadershipViewsQuery)
    ]);

    const calculatePageViewsChange = async (
      collection: Collection<BlogPost>,
      baseMatchQuery: Filter<BlogPost>,
      lastMonthMatch: Filter<BlogPost>,
      thisMonthMatch: Filter<BlogPost>
    ) => {
      const [lastMonthViews, thisMonthViews] = await Promise.all([
        sumViewsByQuery(collection, { ...baseMatchQuery, ...lastMonthMatch }),
        sumViewsByQuery(collection, { ...baseMatchQuery, ...thisMonthMatch })
      ]);

      return lastMonthViews > 0
        ? ((thisMonthViews - lastMonthViews) / lastMonthViews * 100).toFixed(1)
        : '0';
    };

    const blogsPageViewsChange = await calculatePageViewsChange(
      blogsCollection,
      blogsViewsQuery,
      { createdAt: { $lt: thisMonth } },
      { createdAt: { $gte: thisMonth } }
    );

    const newsPageViewsChange = await calculatePageViewsChange(
      newsArticlesCollection,
      totalNewsQuery,
      { createdAt: { $lt: thisMonth } },
      { createdAt: { $gte: thisMonth } }
    );

    const prPageViewsChange = await calculatePageViewsChange(
      pressReleaseArticlesCollection,
      totalNewsQuery,
      { createdAt: { $lt: thisMonth } },
      { createdAt: { $gte: thisMonth } }
    );

    const thoughtLeadershipPageViewsChange = await calculatePageViewsChange(
      thoughtLeadershipArticlesCollection,
      thoughtLeadershipViewsQuery,
      { createdAt: { $lt: thisMonth } },
      { createdAt: { $gte: thisMonth } }
    );

    // Format numbers for display
    const formatNumber = (num: number) => {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
      }
      return num.toString();
    };

    const stats = {
      totalBlogs: {
        value: formatNumber(totalBlogs),
        change: blogsChange,
        changeType: parseFloat(blogsChange) >= 0 ? 'positive' : 'negative'
      },
      totalNews: {
        value: formatNumber(totalNews),
        change: newsChange,
        changeType: parseFloat(newsChange) >= 0 ? 'positive' : 'negative'
      },
      totalPR: {
        value: formatNumber(totalPR),
        change: prChange,
        changeType: parseFloat(prChange) >= 0 ? 'positive' : 'negative'
      },
      totalThoughtLeadership: {
        value: formatNumber(totalThoughtLeadership),
        change: thoughtLeadershipChange,
        changeType: parseFloat(thoughtLeadershipChange) >= 0 ? 'positive' : 'negative'
      },
      totalFAQs: {
        value: formatNumber(totalFAQs),
        change: faqsChange,
        changeType: parseFloat(faqsChange) >= 0 ? 'positive' : 'negative'
      },
      totalTestimonials: {
        value: formatNumber(totalTestimonials),
        change: testimonialsChange,
        changeType: parseFloat(testimonialsChange) >= 0 ? 'positive' : 'negative'
      },
      pageViewsBlogs: {
        value: formatNumber(blogsPageViews),
        change: blogsPageViewsChange,
        changeType: parseFloat(blogsPageViewsChange) >= 0 ? 'positive' : 'negative'
      },
      pageViewsNews: {
        value: formatNumber(newsPageViews),
        change: newsPageViewsChange,
        changeType: parseFloat(newsPageViewsChange) >= 0 ? 'positive' : 'negative'
      },
      pageViewsPR: {
        value: formatNumber(prPageViews),
        change: prPageViewsChange,
        changeType: parseFloat(prPageViewsChange) >= 0 ? 'positive' : 'negative'
      },
      pageViewsThoughtLeadership: {
        value: formatNumber(thoughtLeadershipPageViews),
        change: thoughtLeadershipPageViewsChange,
        changeType: parseFloat(thoughtLeadershipPageViewsChange) >= 0 ? 'positive' : 'negative'
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard statistics' },
      { status: 500 }
    );
  }
}

