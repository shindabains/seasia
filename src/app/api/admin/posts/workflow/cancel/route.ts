import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { PostWorkflowRequest } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// POST /api/admin/posts/workflow/cancel
// Allow Editor/Author to cancel their own workflow request
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || !session.user.role) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!['Editor', 'Author'].includes(session.user.role)) {
      return NextResponse.json(
        { error: 'Only Editors and Authors can cancel workflow requests' },
        { status: 403 }
      );
    }

    const { workflowRequestId } = (await request.json()) as {
      workflowRequestId?: string;
    };

    if (!workflowRequestId || !ObjectId.isValid(workflowRequestId)) {
      return NextResponse.json(
        { error: 'Valid workflowRequestId is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const workflowCollection = db.collection<PostWorkflowRequest>('post_workflow_requests');

    const existing = await workflowCollection.findOne({
      _id: new ObjectId(workflowRequestId)
    });

    if (!existing) {
      return NextResponse.json({ error: 'Workflow request not found' }, { status: 404 });
    }

    // Can only cancel own requests
    if (existing.requesterId !== session.user.id) {
      return NextResponse.json(
        { error: 'You can only cancel your own workflow requests' },
        { status: 403 }
      );
    }

    // Do not allow cancelling after approval or rejection
    if (
      existing.status === 'approved_published' ||
      existing.status === 'rejected' ||
      existing.status === 'cancelled'
    ) {
      return NextResponse.json(
        { error: 'This workflow request can no longer be cancelled' },
        { status: 400 }
      );
    }

    const now = new Date();

    await workflowCollection.updateOne(
      { _id: new ObjectId(workflowRequestId) },
      {
        $set: {
          status: 'cancelled',
          updatedAt: now
        },
        $push: {
          history: {
            type: 'cancelled',
            message: `${session.user.role} cancelled the workflow request`,
            createdAt: now,
            createdById: session.user.id,
            createdByName: session.user.name || session.user.email || ''
          }
        }
      }
    );

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error cancelling workflow request:', error);
    return NextResponse.json(
      { error: 'Failed to cancel workflow request' },
      { status: 500 }
    );
  }
}




































