import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { BlogPost } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcryptjs';

// POST /api/admin/posts/ownership/update
// Update post ownership (author, editor, createdByRole) with password verification
// Only accessible by Admin
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || !session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Only Admin can access this endpoint
    if (session.user.role !== 'Admin') {
      return NextResponse.json({ error: 'Forbidden - Admin only' }, { status: 403 });
    }

    const body = await request.json() as {
      postId: string;
      postType: 'blog' | 'news-pr' | 'thought';
      author: string;
      editor: string;
      createdByRole: 'Author' | 'Editor' | 'Admin';
      password: string;
    };

    const { postId, postType, author, editor, createdByRole, password } = body;

    // Validate required fields
    if (!postId || !postType || !author || !editor || !createdByRole || !password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify password
    const db = await getDatabase();
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    // Validate ObjectId
    if (!ObjectId.isValid(postId)) {
      return NextResponse.json(
        { error: 'Invalid post ID' },
        { status: 400 }
      );
    }

    // Determine target collection
    let targetCollection;
    if (postType === 'blog') {
      targetCollection = db.collection<BlogPost>('blogs');
    } else if (postType === 'news-pr') {
      targetCollection = db.collection<BlogPost>('news-pr');
    } else if (postType === 'thought') {
      targetCollection = db.collection<BlogPost>('thought_leadership_articles');
    } else {
      return NextResponse.json(
        { error: 'Invalid post type' },
        { status: 400 }
      );
    }

    // Check if post exists
    const post = await targetCollection.findOne({ _id: new ObjectId(postId) } as Record<string, unknown>);
    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    // Update post ownership
    const updateData = {
      author,
      editor,
      createdByRole,
      updatedAt: new Date(),
      lastModified: new Date()
    };

    const result = await targetCollection.updateOne(
      { _id: new ObjectId(postId) } as Record<string, unknown>,
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Post ownership updated successfully'
    });
  } catch (error) {
    console.error('Error updating post ownership:', error);
    return NextResponse.json(
      { error: 'Failed to update post ownership' },
      { status: 500 }
    );
  }
}


