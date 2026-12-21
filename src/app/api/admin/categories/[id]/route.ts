import { getDatabase } from '@/lib/db/connection';
import { BlogCategory, BlogPost } from '@/lib/db/models';
import { excludeDeleted, softDelete } from '@/lib/db/softDelete';
import { ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');
    const { id } = await params;
    if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

    // Exclude soft-deleted categories
    const query = excludeDeleted({ _id: new ObjectId(id) });
    const item = await collection.findOne(query);

    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ category: { ...item, _id: item._id?.toString() || '' } });
  } catch (error) {
    console.error('Error fetching category:', error);
    return NextResponse.json({ error: 'Failed to fetch category' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');
    const { id } = await params;
    if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

    // Get the old category data before updating
    const oldCategory = await collection.findOne({ _id: new ObjectId(id) });
    if (!oldCategory) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    const body = (await request.json()) as Partial<BlogCategory>;
    const { name, slug } = body;
    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const uniqueQuery: Record<string, unknown>[] = [{ name }];
    if (slug && slug.length > 0) uniqueQuery.push({ slug });
    const filter: Record<string, unknown> = { $or: uniqueQuery, _id: { $ne: new ObjectId(id) } };
    const unique = await collection.findOne(filter);
    if (unique) {
      return NextResponse.json({ error: 'Category with same name or slug exists' }, { status: 400 });
    }

    const update = {
      name,
      ...(slug ? { slug } : {}),
      description: body.description || '',
      ...(body.type ? { type: body.type } : {}),
      isActive: body.isActive ?? true,
      updatedAt: new Date(),
    } as Omit<BlogCategory, '_id' | 'createdAt'> & { updatedAt: Date };

    const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: update });
    if (!result.matchedCount) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // If category name changed, update all blogs that use the old category name
    if (oldCategory.name !== name) {
      try {
        const blogsCollection = db.collection<BlogPost>('blogs');

        // Find all blogs that have the old category name in their tags
        const blogsWithOldCategory = await blogsCollection.find({
          tags: { $in: [oldCategory.name] }
        }).toArray();

        // Update each blog to replace the old category name with the new one
        if (blogsWithOldCategory.length > 0) {
          for (const blog of blogsWithOldCategory) {
            const updatedTags = blog.tags?.map(tag =>
              tag === oldCategory.name ? name : tag
            ) || [];

            await blogsCollection.updateOne(
              { _id: blog._id },
              {
                $set: {
                  tags: updatedTags,
                  updatedAt: new Date()
                }
              }
            );
          }
        }

        return NextResponse.json({
          message: 'Category updated',
          blogsUpdated: blogsWithOldCategory.length
        });
      } catch (blogUpdateError) {
        console.error('Error updating blogs with new category name:', blogUpdateError);
        // Still return success for category update, but log the blog update error
        return NextResponse.json({
          message: 'Category updated, but some blogs may not have been updated',
          warning: 'Blog update failed'
        });
      }
    }

    return NextResponse.json({ message: 'Category updated' });
  } catch (error) {
    console.error('Error updating category:', error);
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const collection = db.collection<BlogCategory>('blog_categories');
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const objectId = new ObjectId(id);

    // Check if category exists and is not already deleted
    const category = await collection.findOne({ _id: objectId });
    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    if (category.isDeleted) {
      return NextResponse.json({ error: 'Category is already deleted' }, { status: 400 });
    }

    // Get user ID from session if available (optional)
    let deletedBy: string | undefined;
    try {
      const { getServerSession } = await import('next-auth');
      const { authOptions } = await import('@/lib/auth/config');
      const session = await getServerSession(authOptions);
      deletedBy = session?.user?.id;
    } catch {
      // Session not available, continue without deletedBy
    }

    // Perform soft delete
    const result = await softDelete(collection, objectId, deletedBy);

    if (!result.matchedCount) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Category moved to trash',
      id: id
    });
  } catch (error) {
    console.error('Error soft deleting category:', error);
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}


