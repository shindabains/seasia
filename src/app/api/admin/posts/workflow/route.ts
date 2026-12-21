import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import type { PostWorkflowRequest } from '@/lib/db/models';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

function normalizeRequests(requests: PostWorkflowRequest[]) {
  return requests.map(r => ({
    ...r,
    _id: (r as PostWorkflowRequest & { _id?: ObjectId })._id?.toString?.() ?? r._id
  }));
}

/** Distinct-post grouping key; matches `PostWorkflowRequest` so `$or` filters type-check. */
type WorkflowPostGroupId = Pick<PostWorkflowRequest, 'postId' | 'postType'>;

// GET /api/admin/posts/workflow
// List workflow requests (Admin sees all, others see only their relevant items)
//
// Modes:
// - postId set: all requests for that post (up to 100), sorted newest first — used by editors.
// - paginated=1: distinct posts paginated (Task Management); use page + limit.
// - default: legacy list, sort by createdAt, cap limit (default 50, max 200).
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const workflowCollection =
      db.collection<PostWorkflowRequest>('post_workflow_requests');

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const postType = searchParams.get('postType');
    const postId = searchParams.get('postId');
    const limitParam = searchParams.get('limit');
    const pageParam = searchParams.get('page');
    const paginated =
      searchParams.get('paginated') === '1' ||
      searchParams.get('paginated') === 'true';

    const query: Record<string, unknown> = {};

    if (status) {
      query.status = status;
    }

    if (postType === 'blog' || postType === 'news-pr' || postType === 'thought') {
      query.postType = postType;
    }

    if (postId) {
      query.postId = postId;
    }

    if (session.user.role !== 'Admin') {
      if (session.user.role === 'Editor') {
        query.$or = [
          { requesterId: session.user.id },
          { assignedEditorId: session.user.id }
        ];
      } else if (session.user.role === 'Author') {
        query.requesterId = session.user.id;
      }
    }

    // --- Single-post mode (BlogEditor / etc.): never paginate by distinct post ---
    if (postId) {
      const requests = await workflowCollection
        .find(query)
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray();

      return NextResponse.json(
        { success: true, requests: normalizeRequests(requests) },
        { status: 200 }
      );
    }

    // --- Paginated distinct posts (Task Management) ---
    if (paginated) {
      const page = Math.max(1, parseInt(pageParam || '1', 10) || 1);
      const pageSize = Math.min(
        Math.max(parseInt(limitParam || '5', 10) || 5, 1),
        50
      );

      const [countResult, pageGroups] = await Promise.all([
        workflowCollection
          .aggregate<{ total: number }>([
            { $match: query },
            { $group: { _id: { postId: '$postId', postType: '$postType' } } },
            { $count: 'total' }
          ])
          .toArray(),
        workflowCollection
          .aggregate<{
            _id: WorkflowPostGroupId;
            latestAt: Date;
          }>([
            { $match: query },
            { $sort: { createdAt: -1 } },
            {
              $group: {
                _id: { postId: '$postId', postType: '$postType' },
                latestAt: { $max: '$createdAt' }
              }
            },
            { $sort: { latestAt: -1 } },
            { $skip: (page - 1) * pageSize },
            { $limit: pageSize }
          ])
          .toArray()
      ]);

      const totalDistinctPosts = countResult[0]?.total ?? 0;
      const totalPages = Math.max(1, Math.ceil(totalDistinctPosts / pageSize));

      let requests: PostWorkflowRequest[] = [];
      if (pageGroups.length > 0) {
        const orConditions: WorkflowPostGroupId[] = pageGroups.map(g => ({
          postId: g._id.postId,
          postType: g._id.postType
        }));
        requests = await workflowCollection
          .find({ $or: orConditions })
          .sort({ createdAt: -1 })
          .toArray();
      }

      const statusAgg = await workflowCollection
        .aggregate<{ _id: string; count: number }>([
          { $match: query },
          { $group: { _id: '$status', count: { $sum: 1 } } }
        ])
        .toArray();

      const statusCounts: Record<string, number> = {};
      for (const row of statusAgg) {
        if (row._id) {
          statusCounts[row._id] = row.count;
        }
      }

      const rawRequestTotal = Object.values(statusCounts).reduce((a, b) => a + b, 0);

      return NextResponse.json(
        {
          success: true,
          requests: normalizeRequests(requests),
          pagination: {
            page,
            pageSize,
            totalDistinctPosts,
            totalPages
          },
          stats: {
            statusCounts,
            totalDistinctPosts,
            rawRequestTotal
          }
        },
        { status: 200 }
      );
    }

    // --- Legacy list ---
    const limit = limitParam
      ? Math.min(parseInt(limitParam, 10) || 50, 200)
      : 50;

    const requests = await workflowCollection
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json(
      { success: true, requests: normalizeRequests(requests) },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching workflow requests:', error);
    return NextResponse.json(
      { error: 'Failed to fetch workflow requests' },
      { status: 500 }
    );
  }
}
