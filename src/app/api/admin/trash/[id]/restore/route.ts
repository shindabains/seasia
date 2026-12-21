import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogCategory, BlogPost, TestimonialEntry } from '@/lib/db/models';
import { restoreSoftDeleted } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Restore a soft-deleted item from trash
 * Supports: Categories, Testimonials, Thought Leadership, News & PR
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = (session.user as { role?: string } | undefined)?.role;
    if (!role || !['Admin', 'Editor', 'Author'].includes(role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const itemType = searchParams.get('itemType') || 'Category';

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const db = await getDatabase();
    const objectId = new ObjectId(id);

    // Handle Category restore
    if (itemType === 'Category') {
      const collection = db.collection<BlogCategory>('blog_categories');

      // Check if category exists and is deleted
      const categoryFilter: Record<string, unknown> = { _id: objectId };
      const category = await collection.findOne(categoryFilter);
      if (!category) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
      }

      if (!category.isDeleted) {
        return NextResponse.json({
          error: 'Category is not deleted',
          message: 'This category is already active'
        }, { status: 400 });
      }

      // Restore the category
      const result = await restoreSoftDeleted(collection, objectId);

      if (!result.matchedCount) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
      }

      return NextResponse.json({
        success: true,
        message: 'Category restored successfully',
        id: id
      });
    }

    // Handle Testimonial restore
    if (itemType === 'Testimonial') {
      const collection = db.collection<TestimonialEntry>('testimonial_entries');

      // Check if testimonial exists and is deleted
      const testimonialFilter: Record<string, unknown> = { _id: objectId };
      const testimonial = await collection.findOne(testimonialFilter);
      if (!testimonial) {
        return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
      }

      if (!testimonial.isDeleted) {
        return NextResponse.json({
          error: 'Testimonial is not deleted',
          message: 'This testimonial is already active'
        }, { status: 400 });
      }

      // Restore the testimonial
      const result = await restoreSoftDeleted(collection, objectId);

      if (!result.matchedCount) {
        return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
      }

      return NextResponse.json({
        success: true,
        message: 'Testimonial restored successfully',
        id: id
      });
    }

    // Handle Blog restore
    if (itemType === 'Blog') {
      const collection = db.collection<BlogPost>('blogs');

      // Check if blog exists and is deleted
      const blogFilter: Record<string, unknown> = { _id: objectId };
      const blog = await collection.findOne(blogFilter);
      if (!blog) {
        return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
      }

      if (!blog.isDeleted) {
        return NextResponse.json({
          error: 'Blog is not deleted',
          message: 'This blog is already active'
        }, { status: 400 });
      }

      // Restore the blog
      const result = await restoreSoftDeleted(collection, objectId);

      if (!result.matchedCount) {
        return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
      }

      return NextResponse.json({
        success: true,
        message: 'Blog restored successfully',
        id: id
      });
    }

    // Handle Thought Leadership restore
    if (itemType === 'Thought Leadership') {
      const thoughtLeadershipArticlesCollection = db.collection<BlogPost>('thought_leadership_articles');

      // Check if thought leadership exists and is deleted
      const thoughtLeadershipFilter: Record<string, unknown> = { _id: objectId };
      const thoughtLeadership = await thoughtLeadershipArticlesCollection.findOne(thoughtLeadershipFilter);
      if (!thoughtLeadership) {
        return NextResponse.json({ error: 'Thought Leadership not found' }, { status: 404 });
      }

      if (!thoughtLeadership.isDeleted) {
        return NextResponse.json({
          error: 'Thought Leadership is not deleted',
          message: 'This thought leadership is already active'
        }, { status: 400 });
      }

      // Restore the thought leadership
      const result = await restoreSoftDeleted(thoughtLeadershipArticlesCollection, objectId);

      if (!result.matchedCount) {
        return NextResponse.json({ error: 'Thought Leadership not found' }, { status: 404 });
      }

      return NextResponse.json({
        success: true,
        message: 'Thought Leadership restored successfully',
        id: id
      });
    }

    // Handle News & PR restore
    if (itemType === 'News & PR') {
      const newsArticlesCollection = db.collection<BlogPost>('news_articles');
      const pressReleaseArticlesCollection = db.collection<BlogPost>('press_release_articles');

      // Check both collections
      const newsPrFilter: Record<string, unknown> = { _id: objectId };
      const [newsArticle, pressRelease] = await Promise.all([
        newsArticlesCollection.findOne(newsPrFilter),
        pressReleaseArticlesCollection.findOne(newsPrFilter)
      ]);

      const item = newsArticle || pressRelease;

      if (!item) {
        return NextResponse.json({ error: 'News & PR not found' }, { status: 404 });
      }

      if (!item.isDeleted) {
        return NextResponse.json({
          error: 'News & PR is not deleted',
          message: 'This news & PR item is already active'
        }, { status: 400 });
      }

      // Determine target collection and restore
      const targetCollection = newsArticle ? newsArticlesCollection : pressReleaseArticlesCollection;
      const result = await restoreSoftDeleted(targetCollection, objectId);

      if (!result.matchedCount) {
        return NextResponse.json({ error: 'News & PR not found' }, { status: 404 });
      }

      return NextResponse.json({
        success: true,
        message: 'News & PR restored successfully',
        id: id
      });
    }

    // Future: Add other item types here (FAQ, etc.)
    return NextResponse.json(
      { error: `Restore not implemented for item type: ${itemType}` },
      { status: 501 }
    );
  } catch (error) {
    console.error('Error restoring item:', error);
    return NextResponse.json(
      { error: 'Failed to restore item' },
      { status: 500 }
    );
  }
}



