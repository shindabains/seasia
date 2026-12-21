import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/connection';
import { FAQ } from '@/lib/db/models';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { ObjectId } from 'mongodb';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    type FAQDoc = Omit<FAQ, '_id'> & { _id: ObjectId };
    const faqsCollection = db.collection<FAQDoc>('faqs');

    const body = await request.json();
    const { action, faqIds } = body;

    if (!action || !faqIds || !Array.isArray(faqIds)) {
      return NextResponse.json(
        { error: 'Action and FAQ IDs are required' },
        { status: 400 }
      );
    }

    const objectIds = faqIds.map(id => new ObjectId(id));

    let result;
    let message = '';

    switch (action) {
      case 'activate':
        result = await faqsCollection.updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'Active', updatedAt: new Date() } }
        );
        message = `${result.modifiedCount} FAQ(s) activated successfully`;
        break;

      case 'deactivate':
        result = await faqsCollection.updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'Inactive', updatedAt: new Date() } }
        );
        message = `${result.modifiedCount} FAQ(s) deactivated successfully`;
        break;

      case 'delete':
        result = await faqsCollection.deleteMany({ _id: { $in: objectIds } });
        message = `${result.deletedCount} FAQ(s) deleted successfully`;
        break;

      case 'enable-schema':
        result = await faqsCollection.updateMany(
          { _id: { $in: objectIds } },
          { $set: { schemaEnabled: true, updatedAt: new Date() } }
        );
        message = `Schema enabled for ${result.modifiedCount} FAQ(s)`;
        break;

      case 'disable-schema':
        result = await faqsCollection.updateMany(
          { _id: { $in: objectIds } },
          { $set: { schemaEnabled: false, updatedAt: new Date() } }
        );
        message = `Schema disabled for ${result.modifiedCount} FAQ(s)`;
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      message
    });
  } catch (error) {
    console.error('Error performing bulk operation:', error);
    return NextResponse.json(
      { error: 'Failed to perform bulk operation' },
      { status: 500 }
    );
  }
}