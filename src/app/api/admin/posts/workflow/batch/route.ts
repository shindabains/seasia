import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { PostWorkflowRequest } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

// POST /api/admin/posts/workflow/batch
// Get workflow statuses for multiple posts
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { postIds, postType } = await request.json() as {
      postIds: string[];
      postType: 'blog' | 'news-pr' | 'thought';
    };

    if (!Array.isArray(postIds) || !postType) {
      return NextResponse.json(
        { error: 'postIds array and postType are required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const workflowCollection = db.collection<PostWorkflowRequest>('post_workflow_requests');

    // Find all workflow requests for these posts (including completed ones for status display)
    // Get the most recent workflow request for each post
    const requests = await workflowCollection
      .find({
        postId: { $in: postIds },
        postType,
        status: { $ne: 'cancelled' } // Only exclude cancelled, include approved_published for Completed status
      })
      .sort({ createdAt: -1 })
      .toArray();

    // Group by postId and get the most recent one for each
    const statusMap: Record<string, {
      status: string;
      workflowStatus: string;
      requesterRole: 'Editor' | 'Author';
      requesterId?: string | null;
      assignedEditorId?: string | null;
      editorAccepted?: boolean;
    }> = {};

    for (const req of requests) {
      const postId = req.postId;
      // Only keep the first (most recent) request for each post
      if (!statusMap[postId]) {
        // Map workflow status to detailed display status: Requester → Accepter: Status
        const requesterRole = req.requesterRole || 'Author';
        let displayStatus: 'Author → Admin: Approval Pending' | 'Editor → Admin: Approval Pending' | 'Author: Working' | 'Editor: Working' | 'Completed' = 'Author: Working';
        
        if (req.status === 'pending_admin_review') {
          // Show requester → accepter format
          displayStatus = requesterRole === 'Editor' 
            ? 'Editor → Admin: Approval Pending' 
            : 'Author → Admin: Approval Pending';
        } else if (req.status === 'editor_assigned_pending_review') {
          // Editor is working
          displayStatus = 'Editor: Working';
        } else if (req.status === 'rework_requested' || req.status === 'rejected') {
          // Show who needs to work on it
          if (req.assignedEditorId) {
            displayStatus = 'Editor: Working';
          } else {
            displayStatus = requesterRole === 'Editor' ? 'Editor: Working' : 'Author: Working';
          }
        } else if (req.status === 'approved_published') {
          displayStatus = 'Completed';
        }

        // Check if editor has accepted the assignment
        const editorAccepted = req.history?.some((h: { type?: string }) => h?.type === 'editor_accepted') || false;

        statusMap[postId] = {
          status: displayStatus,
          workflowStatus: req.status,
          requesterRole: req.requesterRole,
          requesterId: (req as PostWorkflowRequest & { requesterId?: ObjectId }).requesterId?.toString() || null,
          assignedEditorId: req.assignedEditorId?.toString() || null,
          editorAccepted
        };
      }
    }

    return NextResponse.json(
      { success: true, statusMap },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching batch workflow statuses:', error);
    return NextResponse.json(
      { error: 'Failed to fetch workflow statuses' },
      { status: 500 }
    );
  }
}

