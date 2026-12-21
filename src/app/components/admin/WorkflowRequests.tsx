"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import { Loader2 } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';

type WorkflowStatus =
  | 'pending_admin_review'
  | 'rework_requested'
  | 'rejected'
  | 'approved_published'
  | 'editor_assigned_pending_review';

interface WorkflowRequest {
  _id: string;
  postId: string;
  postType: 'blog' | 'news-pr' | 'thought';
  title: string;
  authorName: string;
  editorName: string;
  requesterId: string;
  requesterName: string;
  requesterRole: 'Editor' | 'Author';
  assignedEditorId?: string | null;
  assignedEditorName?: string | null;
  status: WorkflowStatus;
  createdAt: string;
  updatedAt: string;
}

const statusLabels: Record<WorkflowStatus, string> = {
  pending_admin_review: 'Pending Admin Review',
  rework_requested: 'Rework Requested',
  rejected: 'Rejected',
  approved_published: 'Approved & Published',
  editor_assigned_pending_review: 'Editor Assigned (Pending Review)'
};

const typeLabels: Record<'blog' | 'news-pr' | 'thought', string> = {
  blog: 'Blog',
  'news-pr': 'News & PR',
  thought: 'Thought Leadership'
};

export default function WorkflowRequests() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requests, setRequests] = useState<WorkflowRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState<'pending_admin_review' | 'all'>(
    'pending_admin_review'
  );
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [reworkReason, setReworkReason] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [assignedEditorId, setAssignedEditorId] = useState('');
  const [reworkId, setReworkId] = useState<string | null>(null);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [assignId, setAssignId] = useState<string | null>(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (statusFilter === 'pending_admin_review') {
        params.set('status', 'pending_admin_review');
      }
      const res = await fetch(`/api/admin/posts/workflow?${params.toString()}`, {
        cache: 'no-store'
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to load workflow requests');
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.requests)) {
        setRequests(data.requests);
      } else {
        setRequests([]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load workflow requests');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleApprove = async (req: WorkflowRequest) => {
    setActionLoadingId(req._id);
    setError(null);
    try {
      const body: { workflowRequestId: string; assignedEditorId?: string } = { workflowRequestId: req._id };
      // For Author requests, require assignedEditorId
      if (req.requesterRole === 'Author') {
        if (!assignedEditorId || assignId !== req._id) {
          setError('Please provide an Editor User ID before approving an Author request.');
          setActionLoadingId(null);
          return;
        }
        body.assignedEditorId = assignedEditorId;
      }

      const res = await fetch('/api/admin/posts/workflow/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to approve request');
      }
      await fetchRequests();
      setAssignedEditorId('');
      setAssignId(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to approve request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleRework = async () => {
    if (!reworkId) return;
    if (!reworkReason.trim()) {
      setError('Please provide a rework reason.');
      return;
    }
    setActionLoadingId(reworkId);
    setError(null);
    try {
      const res = await fetch('/api/admin/posts/workflow/rework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workflowRequestId: reworkId, reason: reworkReason })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to send rework request');
      }
      setReworkReason('');
      setReworkId(null);
      await fetchRequests();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to send rework request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async () => {
    if (!rejectId) return;
    if (!rejectReason.trim()) {
      setError('Please provide a rejection reason.');
      return;
    }
    setActionLoadingId(rejectId);
    setError(null);
    try {
      const res = await fetch('/api/admin/posts/workflow/reject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workflowRequestId: rejectId, reason: rejectReason })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to reject request');
      }
      setRejectReason('');
      setRejectId(null);
      await fetchRequests();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to reject request');
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <AdminOnly>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Content Workflow Requests</h2>
            <p className="text-sm text-gray-600">
              Approve, request rework, or reject Blog / News-PR / Thought Leadership publish
              requests.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={e =>
                setStatusFilter(e.target.value as 'pending_admin_review' | 'all')
              }
              className="border border-gray-300 rounded-md px-2 py-1 text-sm"
            >
              <option value="pending_admin_review">Pending Admin Review</option>
              <option value="all">All statuses</option>
            </select>
            <button
              type="button"
              onClick={fetchRequests}
              className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              <Loader2 className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Post
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Requester
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Created
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-sm text-gray-500">
                    <div className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Loading workflow requests...</span>
                    </div>
                  </td>
                </tr>
              ) : requests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-sm text-gray-500">
                    No workflow requests found.
                  </td>
                </tr>
              ) : (
                requests.map(req => (
                  <tr key={req._id} className="hover:bg-gray-50">
                    <td className="px-3 py-2 text-sm text-gray-900">
                      <div className="font-medium truncate max-w-[260px]" title={req.title}>
                        {req.title}
                      </div>
                      <div className="text-xs text-gray-500">
                        Post ID: <span className="font-mono">{req.postId}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-sm text-gray-700">
                      {typeLabels[req.postType]}
                    </td>
                    <td className="px-3 py-2 text-sm text-gray-700">
                      <div>{req.requesterName}</div>
                      <div className="text-xs text-gray-500">{req.requesterRole}</div>
                    </td>
                    <td className="px-3 py-2 text-sm">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          req.status === 'pending_admin_review'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : req.status === 'approved_published'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : req.status === 'rework_requested'
                            ? 'bg-purple-50 text-purple-700 border border-purple-200'
                            : req.status === 'rejected'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {statusLabels[req.status]}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-sm text-gray-700">
                      {req.createdAt
                        ? new Date(req.createdAt).toLocaleString()
                        : ''}
                    </td>
                    <td className="px-3 py-2 text-sm">
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          disabled={actionLoadingId === req._id}
                          onClick={() => handleApprove(req)}
                          className="inline-flex items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                        >
                          {actionLoadingId === req._id ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            'Approve'
                          )}
                        </button>
                        {req.requesterRole === 'Author' && (
                          <input
                            type="text"
                            placeholder="Assigned Editor User ID"
                            className="mt-1 w-full rounded-md border border-gray-200 px-2 py-1 text-xs"
                            value={assignId === req._id ? assignedEditorId : ''}
                            onChange={e => {
                              setAssignId(req._id);
                              setAssignedEditorId(e.target.value);
                            }}
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setReworkId(req._id)}
                          className="inline-flex items-center justify-center rounded-md border border-purple-200 bg-purple-50 px-2 py-1 text-xs font-medium text-purple-700 hover:bg-purple-100"
                        >
                          Rework
                        </button>
                        <button
                          type="button"
                          onClick={() => setRejectId(req._id)}
                          className="inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Rework modal (simple inline implementation) */}
        {reworkId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded-lg bg-white p-4 shadow-lg">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Request Rework
              </h3>
              <p className="text-xs text-gray-600 mb-2">
                Provide a clear reason for rework. This will be emailed to the requester and
                shown in notifications.
              </p>
              <textarea
                value={reworkReason}
                onChange={e => setReworkReason(e.target.value)}
                rows={4}
                className="w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                placeholder="Explain what needs to be changed..."
              />
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReworkId(null);
                    setReworkReason('');
                  }}
                  className="rounded-md border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleRework}
                  className="inline-flex items-center rounded-md bg-purple-600 px-3 py-1 text-xs font-medium text-white hover:bg-purple-700"
                >
                  Send Rework
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reject modal */}
        {rejectId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded-lg bg-white p-4 shadow-lg">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Reject Post
              </h3>
              <p className="text-xs text-gray-600 mb-2">
                Provide a reason for rejection. This will be emailed to the requester and
                shown in notifications.
              </p>
              <textarea
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                rows={4}
                className="w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                placeholder="Explain why this post is rejected..."
              />
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRejectId(null);
                    setRejectReason('');
                  }}
                  className="rounded-md border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReject}
                  className="inline-flex items-center rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700"
                >
                  Reject Post
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminOnly>
  );
}



























