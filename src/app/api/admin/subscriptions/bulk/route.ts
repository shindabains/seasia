import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { SubscribeFormData } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    // Check if user is authenticated and is Admin
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    if (session.user.role !== 'Admin') {
      return NextResponse.json(
        { error: 'Unauthorized. Only Admin users can perform bulk operations on subscriptions.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { action, subscriptionIds } = body;

    if (!action || !subscriptionIds || !Array.isArray(subscriptionIds) || subscriptionIds.length === 0) {
      return NextResponse.json(
        { error: 'Action and subscriptionIds array are required' },
        { status: 400 }
      );
    }

    if (action !== 'delete') {
      return NextResponse.json(
        { error: 'Invalid action. Supported actions: delete' },
        { status: 400 }
      );
    }

    // Validate subscription IDs
    const validIds = subscriptionIds.filter(id => ObjectId.isValid(id));
    if (validIds.length === 0) {
      return NextResponse.json(
        { error: 'No valid subscription IDs provided' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const collection = db.collection<SubscribeFormData>('SubscribeUs_Form');
    const objectIds = validIds.map(id => new ObjectId(id));

    // Delete subscriptions
    const filter: Record<string, unknown> = { _id: { $in: objectIds } };
    const result = await collection.deleteMany(filter);

    return NextResponse.json({
      success: true,
      message: `${result.deletedCount} subscription(s) removed successfully`,
      deletedCount: result.deletedCount
    });

  } catch (error) {
    console.error('Error performing bulk subscription operation:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}







































