import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogPost, FAQ } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>('faqs');
    const blogsCollection = db.collection<BlogPost>('blogs');
    const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

    // Role-based visibility: Admin sees all; Editor/Author see only their own
    const role = session.user?.role;
    const authorFilter = role !== 'Admin' && session.user?.name
      ? { author: { $regex: session.user.name || session.user.email || '', $options: 'i' } }
      : {};

    // Base query
    const baseQuery = { ...authorFilter };

    // Total FAQs
    const totalFAQs = await faqsCollection.countDocuments(baseQuery);

    // Active FAQs
    const activeFAQs = await faqsCollection.countDocuments({ ...baseQuery, status: 'Active' });

    // Inactive FAQs
    const inactiveFAQs = await faqsCollection.countDocuments({ ...baseQuery, status: 'Inactive' });

    // Get all FAQs with mappings
    const allFAQs = await faqsCollection.find(baseQuery).toArray();

    // Get all blog IDs and slugs
    const blogIds = new Set<string>();
    const blogSlugs = new Set<string>();
    const thoughtLeadershipIds = new Set<string>();
    const thoughtLeadershipSlugs = new Set<string>();

    for (const faq of allFAQs) {
      if (faq.mappedToBlogId && ObjectId.isValid(faq.mappedToBlogId)) {
        blogIds.add(faq.mappedToBlogId);
      }
      if (faq.mappedTo) {
        blogSlugs.add(faq.mappedTo);
      }
    }

    // Check which slugs/IDs belong to blogs vs thought leadership
    if (blogSlugs.size > 0) {
      const [blogsBySlug, thoughtLeadershipBySlug] = await Promise.all([
        blogsCollection.find({ slug: { $in: Array.from(blogSlugs) }, blogType: 'Post' }).toArray(),
        thoughtLeadershipArticlesCollection.find({ slug: { $in: Array.from(blogSlugs) } }).toArray()
      ]);

      const blogSlugSet = new Set(blogsBySlug.map(b => b.slug));
      const thoughtLeadershipSlugSet = new Set(thoughtLeadershipBySlug.map(t => t.slug));

      for (const slug of blogSlugs) {
        if (blogSlugSet.has(slug)) {
          // Already counted as blog
        } else if (thoughtLeadershipSlugSet.has(slug)) {
          thoughtLeadershipSlugs.add(slug);
        }
      }
    }

    if (blogIds.size > 0) {
      const blogIdArray = Array.from(blogIds).map(id => new ObjectId(id));
      const blogFilter: Record<string, unknown> = { _id: { $in: blogIdArray }, blogType: 'Post' };
      const thoughtLeadershipFilter: Record<string, unknown> = { _id: { $in: blogIdArray } };
      const [blogsById, thoughtLeadershipById] = await Promise.all([
        blogsCollection.find(blogFilter).toArray(),
        thoughtLeadershipArticlesCollection.find(thoughtLeadershipFilter).toArray()
      ]);

      const blogIdSet = new Set(blogsById.map(b => b._id?.toString()));
      const thoughtLeadershipIdSet = new Set(thoughtLeadershipById.map(t => t._id?.toString()));

      for (const id of blogIds) {
        if (!blogIdSet.has(id) && thoughtLeadershipIdSet.has(id)) {
          thoughtLeadershipIds.add(id);
        }
      }
    }

    // Count FAQs mapped to blogs
    const blogsFAQsCount = allFAQs.filter(faq => {
      if (faq.mappedToBlogId && ObjectId.isValid(faq.mappedToBlogId)) {
        return blogIds.has(faq.mappedToBlogId) && !thoughtLeadershipIds.has(faq.mappedToBlogId);
      }
      if (faq.mappedTo) {
        return blogSlugs.has(faq.mappedTo) && !thoughtLeadershipSlugs.has(faq.mappedTo);
      }
      return false;
    }).length;

    // Count FAQs mapped to thought leadership
    const thoughtLeadershipFAQsCount = allFAQs.filter(faq => {
      if (faq.mappedToBlogId && ObjectId.isValid(faq.mappedToBlogId)) {
        return thoughtLeadershipIds.has(faq.mappedToBlogId);
      }
      if (faq.mappedTo) {
        return thoughtLeadershipSlugs.has(faq.mappedTo);
      }
      return false;
    }).length;

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Calculate changes from last month
    const totalFAQsLastMonth = await faqsCollection.countDocuments({
      ...baseQuery,
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalFAQsChange = totalFAQsLastMonth > 0
      ? (((totalFAQs - totalFAQsLastMonth) / totalFAQsLastMonth) * 100).toFixed(1)
      : '0.0';

    const activeFAQsLastMonth = await faqsCollection.countDocuments({
      ...baseQuery,
      status: 'Active',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const activeFAQsChange = activeFAQsLastMonth > 0
      ? (((activeFAQs - activeFAQsLastMonth) / activeFAQsLastMonth) * 100).toFixed(1)
      : '0.0';

    const inactiveFAQsLastMonth = await faqsCollection.countDocuments({
      ...baseQuery,
      status: 'Inactive',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const inactiveFAQsChange = inactiveFAQsLastMonth > 0
      ? (((inactiveFAQs - inactiveFAQsLastMonth) / inactiveFAQsLastMonth) * 100).toFixed(1)
      : '0.0';

    const stats = {
      totalFAQs: {
        value: formatNumber(totalFAQs),
        change: totalFAQsChange,
        changeType: parseFloat(totalFAQsChange) >= 0 ? 'positive' : 'negative'
      },
      activeFAQs: {
        value: formatNumber(activeFAQs),
        change: activeFAQsChange,
        changeType: parseFloat(activeFAQsChange) >= 0 ? 'positive' : 'negative'
      },
      inactiveFAQs: {
        value: formatNumber(inactiveFAQs),
        change: inactiveFAQsChange,
        changeType: parseFloat(inactiveFAQsChange) >= 0 ? 'positive' : 'negative'
      },
      blogsFAQs: {
        value: formatNumber(blogsFAQsCount),
        change: '0.0',
        changeType: 'positive' as const
      },
      thoughtLeadershipFAQs: {
        value: formatNumber(thoughtLeadershipFAQsCount),
        change: '0.0',
        changeType: 'positive' as const
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching FAQ statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch FAQ statistics' },
      { status: 500 }
    );
  }
}




















