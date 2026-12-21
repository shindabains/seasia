import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { BlogCategory, BlogPost, TestimonialEntry } from '@/lib/db/models';
import { permanentDelete } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Permanently delete a soft-deleted item from trash
 * Supports: Categories, Testimonials, Blogs, Thought Leadership
 * WARNING: This is a hard delete - cannot be undone!
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Only admins can permanently delete
    if (session.user?.role !== 'Admin') {
      return NextResponse.json({ error: 'Insufficient permissions. Only admins can permanently delete items.' }, { status: 403 });
    }

    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const rawItemType = searchParams.get('itemType') || 'Category';
    const itemType = normalizeItemType(rawItemType);

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const db = await getDatabase();
    const objectId = new ObjectId(id);

    // Handle Category permanent delete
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
          message: 'Only deleted items can be permanently deleted'
        }, { status: 400 });
      }

      // Permanently delete the category
      const result = await permanentDelete(collection, objectId);

      if (!result.deletedCount) {
        return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: 'Category permanently deleted',
        id: id
      });
    }

    // Handle Testimonial permanent delete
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
          message: 'Only deleted items can be permanently deleted'
        }, { status: 400 });
      }

      // Permanently delete the testimonial
      const result = await permanentDelete(collection, objectId);

      if (!result.deletedCount) {
        return NextResponse.json({ error: 'Failed to delete testimonial' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: 'Testimonial permanently deleted',
        id: id
      });
    }

    // Handle Blog permanent delete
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
          message: 'Only deleted items can be permanently deleted'
        }, { status: 400 });
      }

      // Permanently delete the blog
      const result = await permanentDelete(collection, objectId);

      if (!result.deletedCount) {
        return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: 'Blog permanently deleted',
        id: id
      });
    }

    // Handle Thought Leadership permanent delete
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
          message: 'Only deleted items can be permanently deleted'
        }, { status: 400 });
      }

      // Permanently delete the thought leadership
      const result = await permanentDelete(thoughtLeadershipArticlesCollection, objectId);

      if (!result.deletedCount) {
        return NextResponse.json({ error: 'Failed to delete thought leadership' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: 'Thought Leadership permanently deleted',
        id: id
      });
    }

    // Handle News & PR permanent delete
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
          message: 'Only deleted items can be permanently deleted'
        }, { status: 400 });
      }

      // Determine target collection and permanently delete
      const targetCollection = newsArticle ? newsArticlesCollection : pressReleaseArticlesCollection;
      const result = await permanentDelete(targetCollection, objectId);

      if (!result.deletedCount) {
        return NextResponse.json({ error: 'Failed to delete news & PR' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: 'News & PR permanently deleted',
        id: id
      });
    }

    // Future: Add other item types here (FAQ, etc.)
    return NextResponse.json(
      { error: `Permanent delete not implemented for item type: ${itemType}` },
      { status: 501 }
    );
  } catch (error) {
    console.error('Error permanently deleting item:', error);
    if (error instanceof Error && error.message.includes('not soft-deleted')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to permanently delete item' },
      { status: 500 }
    );
  }
}

function normalizeItemType(type: string): string {
  const normalized = type.trim();

  if (['News', 'News-PR', 'Press Release', 'PR', 'News & PR'].includes(normalized)) {
    return 'News & PR';
  }

  return normalized;
}

