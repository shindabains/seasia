import { authOptions } from '@/lib/auth/config';
import clientPromise from '@/lib/db/connection';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// GET - Fetch users available for chat (Admin and Editors by default)
// This endpoint is accessible to all authenticated users (Admin, Editor, Author)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const client = await clientPromise;
    const db = client.db('8f8dd20c645f');

    const { searchParams } = new URL(request.url);
    const roles = searchParams.get('roles') || 'Admin,Editor'; // Default to Admin and Editor
    const roleList = roles.split(',').map(r => r.trim()).filter(Boolean);

    // Build query - get Admin and Editor users by default
    const query: Record<string, unknown> = {
      role: { $in: roleList }
    };

    // Get users
    const users = await db
      .collection('users')
      .find(query, { projection: { password: 0, refreshToken: 0 } })
      .sort({ role: 1, name: 1 }) // Sort by role (Admin first), then name
      .toArray();

    // Format users for frontend
    const formattedUsers = users
      .filter(user => user._id.toString() !== session.user.id) // Exclude current user
      .map(user => ({
        id: user._id.toString(),
        name: user.name || user.email || 'Unknown',
        email: user.email || '',
        role: user.role || ''
      }));

    return NextResponse.json({
      success: true,
      users: formattedUsers,
      count: formattedUsers.length
    });
  } catch (error) {
    console.error('Error fetching chat users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chat users' },
      { status: 500 }
    );
  }
}


































