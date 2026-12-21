"use client"
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Dialog from '@radix-ui/react-dialog';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock4,
  Eye,
  FileText,
  Flag,
  Loader2,
  Plus,
  User,
  UserCheck,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import BlogPreview from './BlogPreview';
import PostTimeline from './PostTimeline';
import ThoughtLeadershipPreview from './ThoughtLeadershipPreview';

type TaskStatus =
  | 'Admin Review Pending'
  | 'Author: Working'
  | 'Editor: Working'
  | 'Author: Reworking'
  | 'Editor: Reworking'
  | 'Completed';
type TaskPriority = 'Low' | 'Medium' | 'High';
type TaskModule = 'blog' | 'news-pr' | 'thought';

interface Task {
  id: string;
  postId: string;
  workflowStatus: string;
  requesterRole: 'Editor' | 'Author';
  postType: TaskModule;
  publicPath?: string;
  post: string;
  author: string;
  editor: string;
  status: TaskStatus;
  priority: TaskPriority;
  module: TaskModule;
  draftDate: string;
  approvedDate: string;
  publishedDate: string;
  excerpt?: string | null;
  content?: string | null;
  featuredImage?: string | null;
  featuredImageAlt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  focusKeywords?: string | string[] | null;
  canonicalUrl?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  twitterImage?: string | null;
  schemaMarkup?: string | null;
  enableSchema?: boolean | null;
  editorAccepted?: boolean;
  history?: Array<{
    type: string;
    message: string;
    createdAt: Date | string;
    createdById: string;
    createdByName: string;
    reason?: string;
  }>;
  assignedEditorId?: string | null;
  // Immutable origin role for the underlying post (set on creation)
  createdByRole?: 'Author' | 'Editor' | 'Admin';
}

const statusConfig: Record<
  TaskStatus,
  { color: string; dot: string; label: string; borderColor: string }
> = {
  'Admin Review Pending': {
    color: 'bg-emerald-100 text-emerald-700',
    dot: 'bg-emerald-600',
    label: 'Admin Review Pending',
    borderColor: '#059669' // emerald-600
  },
  'Author: Working': {
    color: 'bg-indigo-100 text-indigo-700',
    dot: 'bg-indigo-500',
    label: 'Author: Working',
    borderColor: '#6366f1' // indigo-500
  },
  'Editor: Working': {
    color: 'bg-indigo-100 text-indigo-700',
    dot: 'bg-indigo-500',
    label: 'Editor: Working',
    borderColor: '#6366f1' // indigo-500
  },
  'Author: Reworking': {
    color: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
    label: 'Author: Reworking',
    borderColor: '#f59e0b' // amber-500
  },
  'Editor: Reworking': {
    color: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
    label: 'Editor: Reworking',
    borderColor: '#f59e0b' // amber-500
  },
  'Completed': {
    color: 'bg-green-100 text-green-700',
    dot: 'bg-green-500',
    label: 'Post Published',
    borderColor: '#22c55e' // green-500
  }
};

// Priority config removed - not used in new status system

export default function TaskManagement() {
  const { data: session } = useSession();
  const userRole = session?.user?.role as 'Admin' | 'Editor' | 'Author' | undefined;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TaskStatus>('All');
  const [moduleFilter, setModuleFilter] = useState<'all' | TaskModule>('all');
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [reworkReason, setReworkReason] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [reworkId, setReworkId] = useState<string | null>(null);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [assignedEditorId, setAssignedEditorId] = useState('');
  const [assignId, setAssignId] = useState<string | null>(null);
  const [previewTask, setPreviewTask] = useState<Task | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [availableEditors, setAvailableEditors] = useState<Array<{ id: string; name: string; email: string }>>([]);
  const [approveConfirmTask, setApproveConfirmTask] = useState<Task | null>(null);
  const [showApproveConfirmModal, setShowApproveConfirmModal] = useState(false);
  const [selectedTaskModal, setSelectedTaskModal] = useState<Task | null>(null);
  const [reworkTask, setReworkTask] = useState<Task | null>(null);
  const [rejectTask, setRejectTask] = useState<Task | null>(null);
  
  // Ref to store the latest loadTasks function to avoid re-registering event listeners
  const loadTasksRef = useRef<() => Promise<void>>(null);
  // Cache IDs of posts that are known missing to avoid repeated 404 fetches on auto-reloads
  const missingPostsRef = useRef<Set<string>>(new Set());

  const PAGE_SIZE = 5;
  const pageRef = useRef(1);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalDistinctPosts, setTotalDistinctPosts] = useState(0);
  const [workflowStats, setWorkflowStats] = useState<{
    statusCounts: Record<string, number>;
    totalDistinctPosts: number;
    rawRequestTotal: number;
  } | null>(null);

  useEffect(() => {
    setIsClient(true);

    // Check for taskId or postId in URL parameters
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const taskId = urlParams.get('taskId');
      const postId = urlParams.get('postId');

      if (taskId || postId) {
        // Scroll to top and load tasks - the task will be in the list
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  // Listen for post-related notifications to auto-reload tasks
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePostNotification = (_event: CustomEvent) => {
      // Reload tasks when a post-related notification is received
      if (loadTasksRef.current) {
        loadTasksRef.current();
      }
    };

    window.addEventListener('postNotificationReceived', handlePostNotification as EventListener);

    return () => {
      window.removeEventListener('postNotificationReceived', handlePostNotification as EventListener);
    };
  }, []); // Empty dependency array - listener is registered once and uses ref

  const loadTasks = useCallback(
    async (explicitPage?: number) => {
    if (explicitPage !== undefined) {
      pageRef.current = explicitPage;
    }
    const nextPage = explicitPage ?? pageRef.current;

    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();

      let postIdFromUrl: string | null = null;
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        postIdFromUrl = urlParams.get('postId');
      }

      if (postIdFromUrl) {
        params.set('postId', postIdFromUrl);
      } else {
        params.set('paginated', '1');
        params.set('page', String(nextPage));
        params.set('limit', String(PAGE_SIZE));
        if (moduleFilter !== 'all') {
          params.set('postType', moduleFilter);
        }
      }

      const res = await fetch(`/api/admin/posts/workflow?${params.toString()}`, {
        cache: 'no-store'
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to load tasks');
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.requests)) {
        // Fetch featured images and validate posts exist (not deleted) in parallel
        const tasksWithImages = await Promise.all(
          data.requests.map(async (req: { postType: string; postId: string; [key: string]: unknown }) => {
            let featuredImage = '';
            let postExists = false;
            let createdByRole: 'Author' | 'Editor' | 'Admin' | undefined;
            let postStatus: string | undefined;
            let postPublishDate: string | undefined;
            try {
              let apiUrl: string | null = null;
              const taskModule: TaskModule =
                req.postType === 'news-pr'
                  ? 'news-pr'
                  : req.postType === 'thought'
                    ? 'thought'
                    : 'blog';

              // Skip fetching posts we already know are missing to avoid repeated 404s
              const missingKey = `${taskModule}:${req.postId}`;
              if (missingPostsRef.current.has(missingKey)) {
                return { ...req, postExists: false };
              }

              if (taskModule === 'blog') {
                apiUrl = `/api/admin/blog/${req.postId}`;
              } else if (taskModule === 'news-pr') {
                apiUrl = `/api/admin/news-pr/${req.postId}`;
              } else if (taskModule === 'thought') {
                apiUrl = `/api/admin/thought-leadership/${req.postId}`;
              }

              if (apiUrl) {
                const postRes = await fetch(apiUrl, { cache: 'no-store' });
                if (postRes.ok) {
                  const postData = await postRes.json();
                  const post = postData.blog || postData.newsPr || postData.thoughtLeadership || postData.thoughtLeadershipArticles;

                  // Check if post exists and is not deleted
                  if (post && !post.isDeleted) {
                    postExists = true;
                    if (post.featuredImage) {
                      featuredImage = post.featuredImage;
                    }
                    if (post.createdByRole === 'Author' || post.createdByRole === 'Editor' || post.createdByRole === 'Admin') {
                      createdByRole = post.createdByRole;
                    }
                    // Capture canonical publish status/dates from the post itself so
                    // that authors and editors also see the final published state,
                    // even if their last workflow request is older.
                    if (typeof post.status === 'string') {
                      postStatus = post.status;
                    }
                    if (typeof post.publishDate === 'string') {
                      postPublishDate = post.publishDate;
                    } else if (typeof post.publishedAt === 'string') {
                      postPublishDate = post.publishedAt;
                    }
                  } else {
                    // Post missing or deleted - cache to avoid repeat fetch on next reload
                    missingPostsRef.current.add(missingKey);
                  }
                } else if (postRes.status === 404) {
                  // Cache known missing posts so subsequent auto-reloads don't spam 404s
                  missingPostsRef.current.add(missingKey);
                }
              }
            } catch {
              // Post doesn't exist or error fetching - will be filtered out
              postExists = false;
              const taskModule: TaskModule =
                req.postType === 'news-pr'
                  ? 'news-pr'
                  : req.postType === 'thought'
                    ? 'thought'
                    : 'blog';
              missingPostsRef.current.add(`${taskModule}:${req.postId}`);
            }

            return { ...req, featuredImage, postExists, createdByRole, postStatus, postPublishDate };
          })
        );

        // Filter out tasks where post doesn't exist or is deleted
        const validTasks = tasksWithImages.filter((req: { postExists: boolean }) => req.postExists);

        // Ensure newest workflow requests come first so that when we
        // deduplicate per post we always keep the latest state (e.g.
        // editor "Review & Publish Request" instead of the initial
        // author request).
        validTasks.sort((a: { createdAt?: string }, b: { createdAt?: string }) => {
          const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return bTime - aTime;
        });

        const mapped: Task[] = validTasks.map((req: { postType: string; [key: string]: unknown }) => {
          const reqId = req._id || req.id;
          if (typeof reqId !== 'string') {
            throw new Error('Task ID must be a string');
          }
          const taskModule: TaskModule =
            req.postType === 'news-pr'
              ? 'news-pr'
              : req.postType === 'thought'
                ? 'thought'
                : 'blog';

          const postStatus: string | undefined = req.postStatus as string | undefined;
          const postPublishDate: string | undefined = req.postPublishDate as string | undefined;

          // Map workflow status to detailed status system based on phase rules
          // Phase logic:
          // - Phase 1 (Author origin): Author → Admin review & editor assignment
          // - Phase 2: Editor → Admin review & publish
          let status: TaskStatus = 'Author: Working';
          const requesterRole = req.requesterRole || 'Author';
          const hasAssignedEditor = !!req.assignedEditorId;

          let effectiveWorkflowStatus: string = req.status as string;

          // If the underlying post is already published at content level,
          // treat this workflow as "approved_published" for display purposes
          // so that authors/editors also see the final state.
          if (postStatus === 'Published') {
            effectiveWorkflowStatus = 'approved_published';
          }

          switch (effectiveWorkflowStatus) {
            case 'pending_admin_review':
              // Admin review pending (used for both Phase 1 and Phase 2)
              status = 'Admin Review Pending';
              break;
            case 'editor_assigned_pending_review':
              // Editor is actively working after being assigned (Phase 1 approved)
              status = 'Editor: Working';
              break;
            case 'approved_published':
              status = 'Completed';
              break;
            case 'rework_requested':
              // Rework requested:
              // - If an editor is assigned, rework goes to the editor (Phase 2 rework)
              // - Otherwise it goes back to the requester (usually Author in Phase 1)
              if (hasAssignedEditor) {
                status = 'Editor: Reworking';
              } else {
                status = requesterRole === 'Editor' ? 'Editor: Reworking' : 'Author: Reworking';
              }
              break;
            case 'rejected':
            case 'cancelled':
              // Rejected/cancelled - show who can work on it (usually the requester)
              status = requesterRole === 'Editor' ? 'Editor: Working' : 'Author: Working';
              break;
          }

          let priority: TaskPriority = 'Medium';
          if (effectiveWorkflowStatus === 'pending_admin_review' || effectiveWorkflowStatus === 'rework_requested') {
            priority = 'High';
          } else if (effectiveWorkflowStatus === 'rejected' || effectiveWorkflowStatus === 'cancelled') {
            priority = 'Low';
          }

          const createdAt = req.createdAt ? new Date(req.createdAt as string | number | Date) : null;
          const updatedAt = req.updatedAt ? new Date(req.updatedAt as string | number | Date) : null;
          const publishedAtFromPost =
            postPublishDate && !Number.isNaN(Date.parse(postPublishDate))
              ? new Date(postPublishDate)
              : null;

          // Determine if the assigned editor has already accepted the assignment
          const editorAccepted =
            Array.isArray(req.history) &&
            req.history.some(
              (h: { type?: string }) => h?.type === 'editor_accepted'
            );

          const toDateString = (d: Date | null) =>
            d ? d.toISOString().split('T')[0] : '—';

          return {
            id: reqId,
            postId: req.postId as string,
            workflowStatus: effectiveWorkflowStatus,
            requesterRole: req.requesterRole as 'Author' | 'Editor',
            postType: taskModule,
            ...(req.publicPath && typeof req.publicPath === 'string' ? { publicPath: req.publicPath } : {}),
            post: String(req.title || 'Untitled'),
            author: String(req.authorName || req.requesterName || ''),
            editor: String(req.assignedEditorName || req.editorName || ''),
            status,
            priority,
            module: taskModule,
            draftDate: toDateString(createdAt),
            approvedDate:
              effectiveWorkflowStatus === 'approved_published'
                ? toDateString(updatedAt || publishedAtFromPost || createdAt)
                : '—',
            publishedDate:
              effectiveWorkflowStatus === 'approved_published'
                ? toDateString(publishedAtFromPost || updatedAt || createdAt)
                : '—',
            editorAccepted,
            history: Array.isArray(req.history) ? req.history : [],
            assignedEditorId: (typeof req.assignedEditorId === 'string' ? req.assignedEditorId : null),
            featuredImage: (typeof req.featuredImage === 'string' ? req.featuredImage : null),
            ...(req.createdByRole && (req.createdByRole === 'Author' || req.createdByRole === 'Editor' || req.createdByRole === 'Admin') ? { createdByRole: req.createdByRole as 'Author' | 'Editor' | 'Admin' } : {})
          };
        });

        // Deduplicate so that each underlying post appears only once in the task list.
        // We keep the *newest* workflow request per (postId + module) as the base
        // task, but merge history from older requests for a complete timeline
        // (so authors also see editor requests, rework cycles, etc.).
        const tasksByPost = new Map<string, Task>();

        mapped.forEach(task => {
          const key = `${task.postId}::${task.module}`;
          const existing = tasksByPost.get(key);
          if (!existing) {
            tasksByPost.set(key, task);
          } else {
            const existingHistory = Array.isArray(existing.history) ? existing.history : [];
            const newHistory = Array.isArray(task.history) ? task.history : [];
            const combined = [...existingHistory, ...newHistory];

            // Sort combined history by createdAt to preserve timeline order
            combined.sort((a, b) => {
              const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
              const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
              return aTime - bTime;
            });

            existing.history = combined;
            tasksByPost.set(key, existing);
          }
        });

        const uniqueTasks: Task[] = Array.from(tasksByPost.values());

        setTasks(uniqueTasks);

        if (data.pagination) {
          setPage(data.pagination.page);
          pageRef.current = data.pagination.page;
          setTotalPages(data.pagination.totalPages);
          setTotalDistinctPosts(data.pagination.totalDistinctPosts);
        } else {
          setPage(1);
          pageRef.current = 1;
          setTotalPages(1);
          setTotalDistinctPosts(uniqueTasks.length);
        }

        if (data.stats) {
          setWorkflowStats(data.stats);
        } else {
          setWorkflowStats(null);
        }

        // Scroll to specific task if taskId is in URL
        if (typeof window !== 'undefined') {
          const urlParams = new URLSearchParams(window.location.search);
          const taskId = urlParams.get('taskId');
          if (taskId && uniqueTasks.length > 0) {
            // Find the task with matching ID
            const targetTask = uniqueTasks.find(t => t.id === taskId);
            if (targetTask) {
              // Scroll to the task after a short delay to ensure DOM is rendered
              setTimeout(() => {
                const taskElement = document.getElementById(`task-row-${taskId}`);
                if (taskElement) {
                  taskElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  // Highlight the task
                  taskElement.classList.add('ring-2', 'ring-blue-500', 'ring-offset-2', 'rounded');
                  setTimeout(() => {
                    taskElement.classList.remove('ring-2', 'ring-blue-500', 'ring-offset-2', 'rounded');
                  }, 3000);
                }
              }, 500);
            }
          }
        }
      } else {
        setTasks([]);
        setWorkflowStats(null);
        setTotalPages(1);
        setPage(1);
        pageRef.current = 1;
        setTotalDistinctPosts(0);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  },
  [moduleFilter]
);

  // Update ref whenever loadTasks changes
  useEffect(() => {
    loadTasksRef.current = loadTasks;
  }, [loadTasks]);

  // Load available editors for assignment (Admin-only API, mirror Users table)
  const loadEditors = async () => {
    try {
      // Fetch all users with role=Editor (status=All so it matches the Users table)
      const res = await fetch('/api/admin/users?role=Editor&status=All&limit=1000');
      if (!res.ok) {
        console.warn('Failed to load editors list for assignment');
        return;
      }
      const data = await res.json();
      if (data?.success && Array.isArray(data.users)) {
        const editors = data.users.map((u: { id: string; name?: string; email?: string }) => ({
          id: u.id,
          name: u.name || u.email || 'Unnamed Editor',
          email: u.email || ''
        }));
        setAvailableEditors(editors);
      }
    } catch (err) {
      console.warn('Error loading editors list for assignment:', err);
    }
  };

  useEffect(() => {
    void loadEditors();
  }, []);

  useEffect(() => {
    pageRef.current = 1;
    setPage(1);
    void loadTasks(1);
  }, [moduleFilter, loadTasks]);

  const handleAdminApprove = async (task: Task) => {
    setActionLoadingId(task.id);
    setError(null);
    try {
      const body: { workflowRequestId: string; assignedEditorId?: string } = { workflowRequestId: task.id };
      if (task.requesterRole === 'Author') {
        if (!assignedEditorId || assignId !== task.id) {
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
      await loadTasks();
      setAssignedEditorId('');
      setAssignId(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to approve request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleAdminRework = async () => {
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
      await loadTasks();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to send rework request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleAdminReject = async () => {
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
      await loadTasks();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to reject request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleUserRequest = async (task: Task) => {
    // Editors / Authors can resubmit when:
    // 1. Rework was requested
    // 2. Editor has been assigned and accepted (for Author flow - editor sends request after editing)
    const canResubmit = task.workflowStatus === 'rework_requested' ||
      (task.workflowStatus === 'editor_assigned_pending_review' &&
        task.requesterRole === 'Author' &&
        task.editorAccepted &&
        userRole === 'Editor');

    if (!canResubmit) return;

    setActionLoadingId(task.id);
    setError(null);
    try {
      const res = await fetch('/api/admin/posts/workflow/publish-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId: task.postId,
          postType: task.module,
          title: task.post,
          authorName: task.author,
          editorName: task.editor
        })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to create workflow request');
      }
      await loadTasks();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create workflow request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleUserCancel = async (task: Task) => {
    setActionLoadingId(task.id);
    setError(null);
    try {
      const res = await fetch('/api/admin/posts/workflow/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workflowRequestId: task.id })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to cancel request');
      }
      await loadTasks();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to cancel request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleEditorAccept = async (task: Task) => {
    setActionLoadingId(task.id);
    setError(null);
    try {
      const res = await fetch('/api/admin/posts/workflow/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workflowRequestId: task.id })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to accept assignment');
      }
      await loadTasks();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to accept assignment');
    } finally {
      setActionLoadingId(null);
    }
  };

  const openPreview = async (task: Task) => {
    setPreviewTask(task);
    setIsPreviewOpen(true);
    setPreviewLoading(true);
    try {
      let apiUrl: string | null = null;
      if (task.postType === 'blog') {
        apiUrl = `/api/admin/blog/${task.postId}`;
      } else if (task.postType === 'news-pr') {
        apiUrl = `/api/admin/news-pr/${task.postId}`;
      } else if (task.postType === 'thought') {
        apiUrl = `/api/admin/thought-leadership/${task.postId}`;
      }

      if (!apiUrl) {
        return;
      }

      const res = await fetch(apiUrl);
      if (!res.ok) {
        return;
      }
      const data = await res.json();
      const post =
        data.blog || data.newsPr || data.thoughtLeadership || data.thoughtLeadershipArticles;

      if (post) {
        setPreviewTask(prev =>
          prev && prev.id === task.id
            ? {
              ...prev,
              post: post.title || prev.post,
              author: post.author || prev.author,
              draftDate:
                post.publishDate
                  ? new Date(post.publishDate).toISOString().split('T')[0]
                  : prev.draftDate,
              excerpt: post.excerpt || '',
              content: post.content || '',
              featuredImage: post.featuredImage || '',
              featuredImageAlt: post.featuredImageAlt || '',
              metaTitle: post.metaTitle || null,
              metaDescription: post.metaDescription || null,
              focusKeywords: post.focusKeywords || null,
              canonicalUrl: post.canonicalUrl || null,
              ogTitle: post.ogTitle || null,
              ogDescription: post.ogDescription || null,
              ogImage: post.ogImage || null,
              twitterTitle: post.twitterTitle || null,
              twitterDescription: post.twitterDescription || null,
              twitterImage: post.twitterImage || null,
              schemaMarkup: post.schemaMarkup || null,
              enableSchema:
                typeof post.enableSchema === 'boolean' ? post.enableSchema : null
            }
            : prev
        );
      }
    } catch {
      // Ignore preview fetch errors; modal will show basic data
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleApproveConfirm = async () => {
    if (!approveConfirmTask) return;
    await handleAdminApprove(approveConfirmTask);
    setShowApproveConfirmModal(false);
    setApproveConfirmTask(null);
  };

  // Helper function to determine button states based on workflow
  const getButtonStates = (task: Task) => {
    const { workflowStatus, requesterRole, editorAccepted } = task;
    const isEditorFlow = requesterRole === 'Editor';
    const isAuthorFlow = requesterRole === 'Author';

    // Check if editor has completed their work cycle (for Author flow)
    const hasEditorBeenAssigned = !!task.assignedEditorId;
    const hasEditorAccepted = editorAccepted || false;
    const hasEditorResubmitted = task.history?.some(
      (h: { type?: string }) => h.type === 'rework_resubmitted' ||
        (h.type === 'request_created' && hasEditorBeenAssigned)
    ) || false;
    const editorWorkCycleComplete = hasEditorBeenAssigned && hasEditorAccepted && hasEditorResubmitted;

    let editorButtonsEnabled = false;
    let authorButtonsEnabled = false;
    let adminButtonsEnabled = false;

    if (workflowStatus === 'approved_published') {
      // Completed - no buttons enabled
      editorButtonsEnabled = false;
      authorButtonsEnabled = false;
      adminButtonsEnabled = false;
    } else if (workflowStatus === 'pending_admin_review') {
      // Approval Pending
      if (isEditorFlow) {
        // CASE 1: Editor flow - Editor buttons disabled, Admin enabled
        editorButtonsEnabled = false;
        adminButtonsEnabled = true;
      } else if (isAuthorFlow) {
        // CASE 2: Author flow - check if phase 1 or phase 2
        if (editorWorkCycleComplete) {
          // Phase 2: Editor has worked and resubmitted
          editorButtonsEnabled = false;
          authorButtonsEnabled = false;
          adminButtonsEnabled = true;
        } else {
          // Phase 1: Initial author request
          authorButtonsEnabled = false;
          editorButtonsEnabled = false;
          adminButtonsEnabled = true;
        }
      }
    } else if (workflowStatus === 'editor_assigned_pending_review') {
      // Working - Editor assigned
      if (isAuthorFlow) {
        authorButtonsEnabled = false;
        // Editor can work and send request after accepting
        editorButtonsEnabled = hasEditorAccepted; // Only enabled after editor accepts
        adminButtonsEnabled = false;
      }
    } else if (workflowStatus === 'rework_requested') {
      // Rework requested - requester can resubmit
      if (isEditorFlow) {
        editorButtonsEnabled = true; // Editor can resubmit
        adminButtonsEnabled = false;
      } else if (isAuthorFlow) {
        // Check if rework is for author or editor
        if (hasEditorBeenAssigned && hasEditorAccepted) {
          // Editor was working, so rework goes to editor
          editorButtonsEnabled = true;
          authorButtonsEnabled = false;
        } else {
          // Rework goes to author
          authorButtonsEnabled = true;
          editorButtonsEnabled = false;
        }
        adminButtonsEnabled = false;
      }
    } else if (workflowStatus === 'rejected' || workflowStatus === 'cancelled') {
      // Rejected/cancelled - requester can still work on it
      if (isEditorFlow) {
        editorButtonsEnabled = true;
      } else if (isAuthorFlow) {
        authorButtonsEnabled = true;
      }
      adminButtonsEnabled = false;
    }

    return {
      editorButtonsEnabled,
      authorButtonsEnabled,
      adminButtonsEnabled
    };
  };

  const filteredTasks = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return tasks.filter(task => {
      const matchesStatus =
        statusFilter === 'All' ? true : task.status === statusFilter;
      const matchesModule =
        moduleFilter === 'all' ? true : task.module === moduleFilter;
      const matchesSearch =
        !term ||
        task.post.toLowerCase().includes(term) ||
        task.author.toLowerCase().includes(term) ||
        task.id.toLowerCase().includes(term);
      return matchesStatus && matchesModule && matchesSearch;
    });
  }, [searchTerm, statusFilter, moduleFilter, tasks]);

  const { totalTasks, working, approved, pending } = useMemo(() => {
    if (workflowStats) {
      const sc = workflowStats.statusCounts;
      return {
        totalTasks: workflowStats.totalDistinctPosts,
        working:
          (sc['editor_assigned_pending_review'] ?? 0) +
          (sc['rework_requested'] ?? 0),
        approved: sc['approved_published'] ?? 0,
        pending: sc['pending_admin_review'] ?? 0
      };
    }
    const tasksForStats = tasks.filter(task => {
      const matchesModule =
        moduleFilter === 'all' ? true : task.module === moduleFilter;
      return matchesModule;
    });
    return {
      totalTasks: tasksForStats.length,
      working: tasksForStats.filter(
        t =>
          t.status === 'Author: Working' ||
          t.status === 'Editor: Working' ||
          t.status === 'Author: Reworking' ||
          t.status === 'Editor: Reworking'
      ).length,
      approved: tasksForStats.filter(t => t.status === 'Completed').length,
      pending: tasksForStats.filter(t => t.status === 'Admin Review Pending').length
    };
  }, [workflowStats, tasks, moduleFilter]);

  // Determine who originally created the underlying post for display badge
  const getCreatorBadge = (task: Task) => {
    // Primary source of truth: immutable origin role stored on the post.
    // For tasks, we mirror that from the underlying post when loading.
    if (task.createdByRole) {
      const role = task.createdByRole;
      if (role === 'Author') {
        return { label: 'Author Created', color: 'blue' as const };
      }
      if (role === 'Editor') {
        return { label: 'Editor Created', color: 'purple' as const };
      }
      return { label: 'Admin Created', color: 'gray' as const };
    }

    // Fallback for legacy tasks/posts without createdByRole:
    // approximate origin from the first workflow requester role.
    if (task.requesterRole === 'Author') {
      // Covers both:
      // - Author created the post and requested publish (with or without an assigned editor)
      return { label: 'Author Created', color: 'blue' as const };
    }

    if (task.requesterRole === 'Editor') {
      // If editor also chose themselves as author, treat as editor-origin content.
      if (task.author && task.editor && task.author === task.editor) {
        return { label: 'Editor Created', color: 'purple' as const };
      }
      // Fallback for editor-driven posts
      return { label: 'Editor Created', color: 'purple' as const };
    }

    // Fallback (should rarely happen here, but kept for safety)
    return { label: 'Admin Created', color: 'gray' as const };
  };

  const statCards = [
    {
      key: 'total',
      label: 'Total Tasks',
      value: totalTasks,
      icon: ClipboardList,
      borderColor: 'bg-blue-500'
    },
    {
      key: 'working',
      label: 'Working',
      value: working,
      icon: Clock4,
      borderColor: 'bg-indigo-500'
    },
    {
      key: 'approved',
      label: 'Completed',
      value: approved,
      icon: CheckCircle2,
      borderColor: 'bg-green-500'
    },
    {
      key: 'pending',
      label: 'Approval Pending',
      value: pending,
      icon: Calendar,
      borderColor: 'bg-emerald-600'
    }
  ];

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header + Stats (inspired by Blog Management) */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-xl text-gray-900 tracking-tight">
                  Task <span className="text-blue-600">Management</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Plan, track, and review your content and marketing tasks in one place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="soft"
                color="gray"
                className="!px-4 !py-3 !rounded-md"
              >
                {moduleFilter === 'all' ? 'Total Tasks' : `${moduleFilter === 'blog' ? 'Blog' : moduleFilter === 'news-pr' ? 'News & PR' : 'Thought Leadership'} Tasks`}: {totalTasks}
              </Badge>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-3 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Add Task (static)</span>
              </button>
            </div>
          </div>

          {/* Module Tabs - All / Blogs / News & PR / Thought Leadership */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: 'All' },
              { id: 'blog' as const, label: 'Blogs' },
              { id: 'news-pr' as const, label: 'News & PR' },
              { id: 'thought' as const, label: 'Thought Leadership' }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModuleFilter(tab.id)}
                className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer ${moduleFilter === tab.id ? 'border-blue-300 bg-blue-100' : 'bg-white'
                  }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {statCards.map(card => {
              const Icon = card.icon;
              return (
                <div
                  key={card.key}
                  className="group rounded-md border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                  style={{
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)'
                  }}
                >
                  <div
                    className={`absolute left-0 top-1/2 -translate-y-1/2 ${card.borderColor}`}
                    style={{
                      width: '2px',
                      height: '66.67%',
                      borderRadius: '0 2px 2px 0'
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        {card.label}
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        {card.value}
                      </p>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-blue-50 text-blue-600 shadow-sm border border-gray-200 p-1">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* List Management (static) */}
      <div className="p-6 bg-white">
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
          {/* Filters */}
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-4 flex-wrap justify-between">
              <div className="w-full sm:w-1/2 min-w-[200px]">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Search tasks by post, author, or ID..."
                />
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Flag className="h-4 w-4 text-gray-400" />
                  <span>Status:</span>
                  <select
                    className="px-2 py-1.5 border border-gray-300 rounded-md text-sm bg-white"
                    value={statusFilter}
                    onChange={e =>
                      setStatusFilter(e.target.value as 'All' | TaskStatus)
                    }
                  >
                    <option value="All">All</option>
                    <option value="Author → Admin: Approval Pending">Author → Admin: Approval Pending</option>
                    <option value="Editor → Admin: Approval Pending">Editor → Admin: Approval Pending</option>
                    <option value="Author: Working">Author: Working</option>
                    <option value="Editor: Working">Editor: Working</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Tasks Table */}
          <div className="px-5 py-5 space-y-5">
            {error && (
              <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}
            {loading ? (
              <div className="py-12 text-center">
                <AlertCircle className="h-10 w-10 text-gray-400 mx-auto mb-3 animate-pulse" />
                <Text size="3" className="text-gray-900 mb-1">
                  Loading tasks
                </Text>
                <Text size="2" className="text-gray-600">
                  Fetching workflow tasks for blogs, news-pr, and thought leadership.
                </Text>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="py-12 text-center">
                <AlertCircle className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                <Text size="3" className="text-gray-900 mb-1">
                  No tasks found
                </Text>
                <Text size="2" className="text-gray-600">
                  There are no workflow tasks matching your filters. Try clearing filters or
                  create new content requests.
                </Text>
              </div>
            ) : (
              <>
                <Table.Root>
                  <Table.Header>
                    <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Post
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Author
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Editor
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Task Status
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Drafted
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Approved
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Published
                        </Text>
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell className="bg-transparent">
                        <Text
                          weight="medium"
                          size="2"
                          className="text-gray-600"
                        >
                          Actions
                        </Text>
                      </Table.ColumnHeaderCell>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {filteredTasks.map(task => {
                      const statusMeta = statusConfig[task.status];

                      return (
                        <Table.Row
                          key={task.id}
                          id={`task-row-${task.id}`}
                          className="hover:bg-gray-50 !text-gray-600 cursor-pointer"
                          style={{
                            borderLeftWidth: '4px',
                            borderLeftStyle: 'solid',
                            borderLeftColor: statusConfig[task.status].borderColor
                          }}
                          onClick={() => {
                            setSelectedTaskModal(task);
                          }}
                        >
                          <Table.Cell>
                            <Flex align="center" gap="3">
                              <div className="flex flex-col gap-1">
                                {task.featuredImage ? (
                                  <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={task.featuredImage}
                                      alt={task.post}
                                      className="w-full h-full object-cover"
                                      onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                      }}
                                    />
                                  </div>
                                ) : (
                                  <div className="flex-shrink-0 w-16 h-16 rounded-lg border border-gray-200 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                    <ClipboardList className="h-6 w-6 text-gray-400" />
                                  </div>
                                )}
                                {/* Origin badge just below the post image */}
                                {(() => {
                                  const creator = getCreatorBadge(task);
                                  const badgeColor =
                                    creator.color === 'blue'
                                      ? 'blue'
                                      : creator.color === 'purple'
                                        ? 'purple'
                                        : 'gray';
                                  return (
                                    <Badge
                                      variant="soft"
                                      color={badgeColor}
                                      className="w-fit text-[11px]"
                                    >
                                      {creator.label}
                                    </Badge>
                                  );
                                })()}
                              </div>
                              <Flex direction="column" gap="1" className="min-w-0 flex-1">
                                <Text
                                  size="2"
                                  weight="medium"
                                  className="text-gray-900 line-clamp-1"
                                  title={task.post}
                                >
                                  {(() => {
                                    const words = task.post.split(' ');
                                    return words.length > 5 ? words.slice(0, 5).join(' ') + '...' : task.post;
                                  })()}
                                </Text>
                                <Text size="1" className="text-gray-500">
                                  {task.postType === 'news-pr' ? 'News & PR' : task.postType === 'thought' ? 'Thought Leadership' : 'Blog'}
                                </Text>
                              </Flex>
                            </Flex>
                          </Table.Cell>
                          <Table.Cell>
                            <Flex align="center" gap="2">
                              <User className="h-4 w-4 text-gray-400" />
                              <Text size="2" className="text-gray-700">
                                {task.author}
                              </Text>
                            </Flex>
                          </Table.Cell>
                          <Table.Cell>
                            <Text size="2" className="text-gray-700">
                              {task.editor}
                            </Text>
                          </Table.Cell>
                          <Table.Cell>
                            <Flex direction="column" gap="2">
                              {/* Row 1 & 2: Only show while post is not yet published */}
                              {task.status !== 'Completed' && (
                                <>
                                  {/* Row 1: Requester → Request - Cyan */}
                                  <Badge
                                    variant="soft"
                                    className="w-full"
                                    style={{ backgroundColor: '#cffafe', color: '#164e63' }}
                                  >
                                    <User className="h-3 w-3 mr-1" />
                                    <span className="font-semibold">{task.requesterRole}</span>
                                    <span className="mx-1">→</span>
                                    <span>
                                      {task.workflowStatus === 'rework_requested'
                                        ? 'Rework Request'
                                        : task.workflowStatus === 'rejected' || task.workflowStatus === 'cancelled'
                                          ? 'Reject Request'
                                          : task.workflowStatus === 'editor_assigned_pending_review' &&
                                            task.requesterRole === 'Author'
                                            ? 'Author Submission Completed'
                                            : task.requesterRole === 'Author'
                                              ? 'Review & Assign Editor Request'
                                              : 'Review & Publish Request'}
                                    </span>
                                  </Badge>
                                  {/* Row 2: Approver → Status - Pink */}
                                  {(() => {
                                    let approverText = '';
                                    let approverStatus = '';

                                    if (task.workflowStatus === 'pending_admin_review') {
                                      approverText = 'Admin';
                                      approverStatus = 'Approval Pending';
                                    } else if (task.workflowStatus === 'editor_assigned_pending_review') {
                                      approverText = 'Editor';
                                      approverStatus = 'Working on post';
                                    } else if (task.workflowStatus === 'approved_published') {
                                      approverText = 'Admin';
                                      approverStatus = 'Approved';
                                    } else if (task.workflowStatus === 'rework_requested') {
                                      if (task.assignedEditorId) {
                                        approverText = 'Editor';
                                        approverStatus = 'Rework';
                                      } else {
                                        approverText =
                                          task.requesterRole === 'Editor' ? 'Editor' : 'Author';
                                        approverStatus = 'Rework';
                                      }
                                    } else if (
                                      task.workflowStatus === 'rejected' ||
                                      task.workflowStatus === 'cancelled'
                                    ) {
                                      approverText =
                                        task.requesterRole === 'Editor' ? 'Editor' : 'Author';
                                      approverStatus =
                                        task.workflowStatus === 'rejected'
                                          ? 'Rejected'
                                          : 'Cancelled';
                                    } else {
                                      approverText =
                                        task.requesterRole === 'Editor' ? 'Editor' : 'Author';
                                      approverStatus =
                                        approverText === 'Editor' ? 'Working on post' : 'Working';
                                    }

                                    return (
                                      <Badge
                                        variant="soft"
                                        className="w-full"
                                        style={{ backgroundColor: '#fce7f3', color: '#831843' }}
                                      >
                                        <UserCheck className="h-3 w-3 mr-1" />
                                        <span className="font-semibold">{approverText}</span>
                                        <span className="mx-1">→</span>
                                        <span>{approverStatus}</span>
                                      </Badge>
                                    );
                                  })()}
                                </>
                              )}
                              {/* Row 3: Final Status - Purple (always visible) */}
                              {(() => {
                                let StatusIcon = FileText;
                                let statusText = statusMeta.label;

                                if (task.status === 'Completed') {
                                  // Final published state
                                  StatusIcon = CheckCircle2;
                                  statusText = 'Post published';
                                } else if (task.status === 'Admin Review Pending') {
                                  // Both Phase 1 and Phase 2 admin review share the same label
                                  StatusIcon = Clock4;
                                  statusText = 'Admin review pending';
                                } else if (task.status === 'Author: Working') {
                                  StatusIcon = FileText;
                                  statusText = 'Author working on post';
                                } else if (task.status === 'Editor: Working') {
                                  StatusIcon = FileText;
                                  statusText = 'Editor working on post';
                                } else if (task.status === 'Author: Reworking') {
                                  StatusIcon = FileText;
                                  statusText = 'Author reworking post';
                                } else if (task.status === 'Editor: Reworking') {
                                  StatusIcon = FileText;
                                  statusText = 'Editor reworking post';
                                } else {
                                  StatusIcon = FileText;
                                  statusText = task.status;
                                }

                                return (
                                  <Badge variant="soft" className="w-full" style={{ backgroundColor: '#f3e8ff', color: '#581c87' }}>
                                    <StatusIcon className="h-3 w-3 mr-1" />
                                    Current Task status: {statusText}
                                  </Badge>
                                );
                              })()}
                            </Flex>
                          </Table.Cell>
                          <Table.Cell>
                            <Text size="2" className="text-gray-700">
                              {task.draftDate !== '—' ? task.draftDate : <span className="text-gray-400">—</span>}
                            </Text>
                          </Table.Cell>
                          <Table.Cell>
                            <Text size="2" className="text-gray-700">
                              {task.approvedDate !== '—' ? task.approvedDate : <span className="text-gray-400">—</span>}
                            </Text>
                          </Table.Cell>
                          <Table.Cell>
                            <Text size="2" className="text-gray-700">
                              {task.publishedDate !== '—' ? task.publishedDate : <span className="text-gray-400">—</span>}
                            </Text>
                          </Table.Cell>
                          <Table.Cell>
                            <Flex align="center" gap="2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openPreview(task);
                                }}
                                className="inline-flex items-center justify-center rounded-md border border-blue-200 bg-white px-2.5 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 transition-colors"
                                title="View Post"
                              >
                                <Eye className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTaskModal(task);
                                }}
                                className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                title="View Details"
                              >
                                Details
                              </button>
                            </Flex>
                          </Table.Cell>
                        </Table.Row>
                      );
                    })}
                  </Table.Body>
                </Table.Root>

                <Box className="px-4 py-3 bg-gradient-to-r from-blue-50 to-gray-50 rounded-b-md border-t border-gray-100">
                  <Flex justify="between" align="center" wrap="wrap" gap="3">
                    <Text size="2" className="text-gray-700">
                      Showing{' '}
                      <Text weight="medium">{filteredTasks.length}</Text> task
                      {filteredTasks.length !== 1 ? 's' : ''} on this page
                      {totalDistinctPosts > 0 && (
                        <>
                          {' '}
                          · Page <Text weight="medium">{page}</Text> of{' '}
                          <Text weight="medium">{totalPages}</Text> (
                          <Text weight="medium">{totalDistinctPosts}</Text> posts total)
                        </>
                      )}
                    </Text>
                    <Flex align="center" gap="2">
                      <button
                        type="button"
                        disabled={page <= 1 || loading}
                        onClick={() => void loadTasks(page - 1)}
                        className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={page >= totalPages || loading}
                        onClick={() => void loadTasks(page + 1)}
                        className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </Flex>
                  </Flex>
                  <Text size="1" className="mt-2 block text-gray-500">
                    Tasks are derived from Blog, News-PR, and Thought Leadership publish
                    workflow requests. Stats reflect all matching workflow activity for the
                    current filter.
                  </Text>
                </Box>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Rework modal (always above task details modal) */}
      {reworkId && (
        <div className="fixed inset-0 z-[10010] flex items-center justify-center bg-black/40">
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
                  if (reworkTask) {
                    setSelectedTaskModal(reworkTask);
                  }
                  setReworkTask(null);
                }}
                className="rounded-md border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAdminRework}
                className="inline-flex items-center rounded-md bg-purple-600 px-3 py-1 text-xs font-medium text-white hover:bg-purple-700"
              >
                Send Rework
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject modal (always above task details modal) */}
      {rejectId && (
        <div className="fixed inset-0 z-[10010] flex items-center justify-center bg-black/40">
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
                  if (rejectTask) {
                    setSelectedTaskModal(rejectTask);
                  }
                  setRejectTask(null);
                }}
                className="rounded-md border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAdminReject}
                className="inline-flex items-center rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700"
              >
                Reject Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approve confirmation modal for Admin - rich layout matching admin theme (top-most) */}
      {showApproveConfirmModal && approveConfirmTask && (
        <div className="fixed inset-0 z-[10020] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-4xl mx-4 rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
            {(() => {
              const isAuthorAssignPhase =
                approveConfirmTask.requesterRole === 'Author' &&
                approveConfirmTask.workflowStatus === 'pending_admin_review' &&
                !approveConfirmTask.assignedEditorId;

              const heading = isAuthorAssignPhase
                ? 'Assign an editor for this post'
                : 'Approve & publish this post';

              const subText = isAuthorAssignPhase
                ? 'Author has requested a review. Check the post details and choose the best editor to work on it.'
                : 'Editor has requested final approval. Check the post details before making it live.';

              const source = previewTask?.id === approveConfirmTask.id ? previewTask : approveConfirmTask;

              return (
                <>
                  {/* Header */}
                  <div className="px-5 md:px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 via-white to-purple-50 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-base md:text-xl font-semibold text-gray-900 truncate">
                        {heading}
                      </h2>
                      <p className="mt-1 text-xs md:text-sm text-gray-700 max-w-2xl line-clamp-2">
                        {subText}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-medium text-cyan-800 border border-cyan-100">
                        <User className="h-3 w-3 mr-1" />
                        {approveConfirmTask.requesterRole === 'Author'
                          ? 'Author → Admin request'
                          : 'Editor → Admin request'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const task = approveConfirmTask;
                          setShowApproveConfirmModal(false);
                          setApproveConfirmTask(null);
                          if (task) {
                            setSelectedTaskModal(task);
                          }
                        }}
                        className="mt-1 inline-flex items-center rounded-full bg-white/80 border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50 shadow-sm"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Close
                      </button>
                    </div>
                  </div>

                  {/* Content – stacked card layout */}
                  <div className="max-h-[75vh] overflow-y-auto bg-gray-50/60">
                    {/* Preview card */}
                    <div className="m-4 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                      <div className="relative">
                        <div className="h-44 md:h-60 w-full overflow-hidden bg-gray-100">
                          {source?.featuredImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={source.featuredImage}
                              alt={source.featuredImageAlt || source.post || 'Featured image'}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-gray-400 text-xs">
                              No featured image
                            </div>
                          )}
                        </div>
                        <div className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-medium text-gray-700 shadow-sm border border-gray-200">
                          <FileText className="h-3 w-3 mr-1" />
                          {source?.postType === 'news-pr'
                            ? 'News & PR'
                            : source?.postType === 'thought'
                              ? 'Thought Leadership'
                              : 'Blog'}
                        </div>
                      </div>

                      <div className="p-4 md:p-5 space-y-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                            Post title
                          </p>
                          <p className="text-sm md:text-lg font-semibold text-gray-900 leading-snug">
                            {source?.post || 'Untitled'}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                            Quick summary
                          </p>
                          <p className="text-xs md:text-sm text-gray-700 line-clamp-4">
                            {source && 'excerpt' in source && source.excerpt
                              ? source.excerpt
                              : 'No excerpt available for this post.'}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs md:text-sm">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                              Author
                            </p>
                            <p className="mt-0.5 text-gray-900">
                              {source && 'author' in source && source.author
                                ? source.author
                                : approveConfirmTask.author || '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                              Requester role
                            </p>
                            <p className="mt-0.5 text-gray-900">
                              {approveConfirmTask.requesterRole}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Workflow + assignment */}
                    <div className="mx-4 mb-4 space-y-4">
                      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 space-y-2 shadow-sm">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                          Workflow summary
                        </p>
                        <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 space-y-1 text-xs md:text-sm text-gray-700">
                          <p className="flex items-center gap-2">
                            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            <span>
                              Current status:{' '}
                              <span className="font-medium !text-gray-900">
                                {approveConfirmTask.workflowStatus === 'pending_admin_review'
                                  ? 'Pending Admin Review'
                                  : approveConfirmTask.workflowStatus === 'editor_assigned_pending_review'
                                    ? 'Editor Assigned (Working)'
                                    : approveConfirmTask.workflowStatus === 'rework_requested'
                                      ? 'Rework Requested'
                                      : approveConfirmTask.workflowStatus === 'approved_published'
                                        ? 'Approved & Published'
                                        : approveConfirmTask.workflowStatus}
                              </span>
                            </span>
                          </p>
                          <p className="mt-1">
                            Request created by:{' '}
                            <span className="font-medium">
                              {approveConfirmTask.requesterRole === 'Author'
                                ? 'Author'
                                : 'Editor'}
                            </span>
                          </p>
                        </div>
                      </div>

                      {isAuthorAssignPhase && (
                        <div className="rounded-xl border border-blue-100 bg-white px-4 py-3 space-y-2 shadow-sm">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                            Assign editor to this request
                          </p>
                          <select
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={assignId === approveConfirmTask.id ? assignedEditorId : ''}
                            onChange={e => {
                              setAssignId(approveConfirmTask.id);
                              setAssignedEditorId(e.target.value);
                            }}
                          >
                            <option value="">
                              {availableEditors.length
                                ? 'Select an editor'
                                : 'No editors available'}
                            </option>
                            {availableEditors.map(editor => (
                              <option key={editor.id} value={editor.id}>
                                {editor.name} {editor.email ? `(${editor.email})` : ''}
                              </option>
                            ))}
                          </select>
                          <p className="text-[11px] md:text-xs text-gray-500">
                            The selected editor will see this post in their workflow and will be able
                            to raise a Review &amp; Publish Request after editing.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="px-5 md:px-6 py-4 border-t border-gray-200 bg-white flex justify-end gap-3 md:gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          const task = approveConfirmTask;
                          setShowApproveConfirmModal(false);
                          setApproveConfirmTask(null);
                          if (task) {
                            setSelectedTaskModal(task);
                          }
                        }}
                        className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={!!actionLoadingId}
                        onClick={handleApproveConfirm}
                        className="inline-flex items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-60 shadow-sm"
                      >
                        {actionLoadingId ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : null}
                        {isAuthorAssignPhase ? 'Confirm & assign editor' : 'Confirm & publish'}
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Task Details Modal */}
      {selectedTaskModal && !reworkId && !rejectId && !showApproveConfirmModal && (
        <Dialog.Root open={!!selectedTaskModal} onOpenChange={(open) => !open && setSelectedTaskModal(null)}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9997]" />
            <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-xl z-[9998] border border-gray-200 overflow-hidden flex flex-col">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-gray-50 flex items-center justify-between">
                <div>
                  <Dialog.Title className="text-xl font-semibold text-gray-900">
                    Task Details
                  </Dialog.Title>
                  <Dialog.Description className="text-sm text-gray-600 mt-1">
                    Complete information and workflow timeline
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="rounded-full p-2 hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {/* Featured Image Preview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-3">
                    Post Preview
                  </h3>
                  <div className="rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                    <div className="h-44 md:h-56 w-full bg-gray-100 flex items-center justify-center">
                      {selectedTaskModal.featuredImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={selectedTaskModal.featuredImage}
                          alt={selectedTaskModal.post}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-xs text-gray-400">
                          No featured image available
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Post Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Post Information
                  </h3>

                  <div className="grid grid-cols-1 border border-gray-200 rounded-lg divide-y divide-gray-200">

                    <div className=" p-4 grid grid-cols-3 gap-4">
                      <div>

                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Post Title
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.post}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Post ID
                        </label>
                        <p className="text-sm text-gray-600 mt-1 font-mono">{selectedTaskModal.id}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Post Type
                        </label>
                        <p className="text-sm text-gray-900 mt-1 capitalize">
                          {selectedTaskModal.postType === 'news-pr' ? 'News & PR' : selectedTaskModal.postType === 'thought' ? 'Thought Leadership' : 'Blog'}
                        </p>
                      </div>
                    </div>

                    <div className=" p-4 grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Requester Role
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.requesterRole}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Author
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.author || '—'}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Editor
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.editor || '—'}</p>
                      </div>
                    </div>

                    <div className=" p-4 grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Draft Date
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.draftDate}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Approved Date
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.approvedDate}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Published Date
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedTaskModal.publishedDate}</p>
                      </div>
                    </div>

                    <div className="p-4  gap-4">
                      {selectedTaskModal.publicPath && (
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            Public Path
                          </label>
                          <p className="text-sm text-blue-600 mt-1 break-all">
                            <a
                              href={selectedTaskModal.publicPath}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {selectedTaskModal.publicPath}
                            </a>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Workflow Timeline
                  </h3>
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <PostTimeline
                      workflowStatus={selectedTaskModal.workflowStatus}
                      requesterRole={selectedTaskModal.requesterRole}
                      history={selectedTaskModal.history || []}
                      assignedEditorId={selectedTaskModal.assignedEditorId ?? null}
                      editorAccepted={selectedTaskModal.editorAccepted ?? false}
                      createdByRole={selectedTaskModal.createdByRole}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Actions
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {/* View button - common for all roles */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTaskModal(null);
                        openPreview(selectedTaskModal);
                      }}
                      className="inline-flex items-center justify-center rounded-md border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Post
                    </button>

                    {/* Admin Actions */}
                    {userRole === 'Admin' && (() => {
                      const buttonStates = getButtonStates(selectedTaskModal);
                      return buttonStates.adminButtonsEnabled && (
                        <>
                          <button
                            type="button"
                            disabled={
                              actionLoadingId === selectedTaskModal.id ||
                              (selectedTaskModal.requesterRole === 'Author' &&
                                selectedTaskModal.workflowStatus === 'pending_admin_review' &&
                                !selectedTaskModal.assignedEditorId &&
                                (!assignedEditorId || assignId !== selectedTaskModal.id))
                            }
                            onClick={() => {
                              // Store task for approve modal, close details, then open approve modal
                              setApproveConfirmTask(selectedTaskModal);
                              setSelectedTaskModal(null);
                              setShowApproveConfirmModal(true);
                            }}
                            className="inline-flex items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                          >
                            {actionLoadingId === selectedTaskModal.id ? (
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                              'Approve'
                            )}
                          </button>
                          {selectedTaskModal.requesterRole === 'Author' &&
                            selectedTaskModal.workflowStatus === 'pending_admin_review' &&
                            !selectedTaskModal.assignedEditorId && (
                              <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Assign Editor
                                </label>
                                <select
                                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-white"
                                  value={assignId === selectedTaskModal.id ? assignedEditorId : ''}
                                  onChange={e => {
                                    setAssignId(selectedTaskModal.id);
                                    setAssignedEditorId(e.target.value);
                                  }}
                                >
                                  <option value="">
                                    {availableEditors.length
                                      ? 'Select an editor'
                                      : 'No editors available'}
                                  </option>
                                  {availableEditors.map(editor => (
                                    <option key={editor.id} value={editor.id}>
                                      {editor.name} {editor.email ? `(${editor.email})` : ''}
                                    </option>
                                  ))}
                                </select>
                                <p className="mt-1 text-xs text-gray-500">
                                  Choose which editor should review and work on this post.
                                </p>
                              </div>
                            )}
                          <button
                            type="button"
                            onClick={() => {
                              setReworkTask(selectedTaskModal);
                              setSelectedTaskModal(null);
                              setReworkId(selectedTaskModal.id);
                            }}
                            className="inline-flex items-center justify-center rounded-md border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 hover:bg-purple-100"
                          >
                            Request Rework
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRejectTask(selectedTaskModal);
                              setSelectedTaskModal(null);
                              setRejectId(selectedTaskModal.id);
                            }}
                            className="inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
                          >
                            Reject
                          </button>
                        </>
                      );
                    })()}

                    {/* Editor/Author Actions */}
                    {(userRole === 'Editor' || userRole === 'Author') && (() => {
                      const buttonStates = getButtonStates(selectedTaskModal);
                      const canResubmit = (userRole === 'Editor' && buttonStates.editorButtonsEnabled) ||
                        (userRole === 'Author' && buttonStates.authorButtonsEnabled);
                      const canCancel = selectedTaskModal.workflowStatus !== 'approved_published';

                      return (
                        <>
                          {canResubmit && (
                            <button
                              type="button"
                              disabled={actionLoadingId === selectedTaskModal.id}
                              onClick={() => {
                                handleUserRequest(selectedTaskModal);
                                setSelectedTaskModal(null);
                              }}
                              className="inline-flex items-center justify-center rounded-md border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 disabled:opacity-60"
                            >
                              {actionLoadingId === selectedTaskModal.id ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              ) : (
                                'Resubmit Request'
                              )}
                            </button>
                          )}
                          {canCancel && (
                            <button
                              type="button"
                              disabled={
                                actionLoadingId === selectedTaskModal.id ||
                                selectedTaskModal.workflowStatus === 'approved_published'
                              }
                              onClick={() => {
                                handleUserCancel(selectedTaskModal);
                                setSelectedTaskModal(null);
                              }}
                              className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-60"
                            >
                              {actionLoadingId === selectedTaskModal.id ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              ) : (
                                'Cancel Request'
                              )}
                            </button>
                          )}
                          {userRole === 'Editor' &&
                            selectedTaskModal.workflowStatus === 'editor_assigned_pending_review' &&
                            !selectedTaskModal.editorAccepted && (
                              <button
                                type="button"
                                disabled={actionLoadingId === selectedTaskModal.id}
                                onClick={() => {
                                  handleEditorAccept(selectedTaskModal);
                                  setSelectedTaskModal(null);
                                }}
                                className="inline-flex items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                              >
                                {actionLoadingId === selectedTaskModal.id ? (
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                ) : (
                                  'Accept Assignment'
                                )}
                              </button>
                            )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}

      {/* Preview modal (portal to body to cover full screen including sidebar) */}
      {isClient &&
        isPreviewOpen &&
        previewTask &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
            <div className="relative w-[80vw] h-[80vh] bg-white rounded-xl shadow-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="absolute top-3 right-3 z-10 rounded-full bg-white/80 border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
              >
                Close
              </button>

              <div className="h-full overflow-y-auto">
                {previewLoading ? (
                  <div className="flex items-center justify-center py-10">
                    <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
                  </div>
                ) : (
                  <div className="flex flex-col gap-6 p-4 md:p-6">
                    <div className="border border-gray-100 rounded-lg overflow-hidden">
                      {previewTask.postType === 'blog' || previewTask.postType === 'news-pr' ? (
                        <BlogPreview
                          formData={{
                            title: previewTask.post,
                            publishDate: previewTask.draftDate,
                            author: previewTask.author,
                            tags: [],
                            excerpt: previewTask.excerpt || '',
                            content: previewTask.content || '',
                            featuredImage: previewTask.featuredImage || ''
                          }}
                          onBackToEdit={() => setPreviewTask(null)}
                          hideRecentPosts
                          hideHeader
                        />
                      ) : (
                        <ThoughtLeadershipPreview
                          formData={{
                            title: previewTask.post,
                            slug: '',
                            publishDate: previewTask.draftDate,
                            publishTime: '',
                            author: previewTask.author,
                            tags: [],
                            excerpt: previewTask.excerpt || '',
                            content: previewTask.content || '',
                            featuredImage: previewTask.featuredImage || '',
                            status: previewTask.status
                          }}
                          onBackToEdit={() => setPreviewTask(null)}
                        />
                      )}
                    </div>

                    <div className="border border-gray-200 rounded-2xl bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 md:p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">
                            SEO & Metadata Overview
                          </h3>
                          <p className="text-[11px] text-gray-500">
                            Quickly review how this post will appear in search and social.
                          </p>
                        </div>
                      </div>

                      {/* Core SEO - full width row */}
                      <div className="mb-4 text-xs md:text-sm text-gray-800">
                        <div className="space-y-2">
                          <p className="text-[11px] uppercase tracking-wide text-gray-500 font-semibold">
                            Core SEO
                          </p>
                          <div className="rounded-xl bg-white border border-gray-200 p-3 space-y-1.5">
                            <p>
                              <span className="font-semibold">Meta Title:</span>{' '}
                              {previewTask.metaTitle || 'Not set'}
                            </p>
                            <p>
                              <span className="font-semibold">Meta Description:</span>{' '}
                              {previewTask.metaDescription || 'Not set'}
                            </p>
                            <div>
                              <span className="font-semibold">Focus Keywords:</span>{' '}
                              {previewTask.focusKeywords ? (
                                <span className="inline-flex flex-wrap gap-1 mt-1">
                                  {(Array.isArray(previewTask.focusKeywords)
                                    ? previewTask.focusKeywords
                                    : String(previewTask.focusKeywords)
                                      .split(',')
                                      .map(k => k.trim())
                                  ).map((kw, i) =>
                                    kw ? (
                                      <span
                                        key={`${kw}-${i}`}
                                        className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-2 py-0.5 text-[11px] text-blue-700"
                                      >
                                        {kw}
                                      </span>
                                    ) : null
                                  )}
                                </span>
                              ) : (
                                'Not set'
                              )}
                            </div>
                            <p>
                              <span className="font-semibold">Canonical URL:</span>{' '}
                              {previewTask.canonicalUrl ? (
                                <a
                                  href={previewTask.canonicalUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-blue-600 hover:underline break-all"
                                >
                                  {previewTask.canonicalUrl}
                                </a>
                              ) : (
                                'Not set'
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Open Graph + Twitter in second row */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs md:text-sm text-gray-800">
                        {/* Open Graph */}
                        <div className="space-y-2">
                          <p className="text-[11px] uppercase tracking-wide text-gray-500 font-semibold">
                            Open Graph
                          </p>
                          <div className="rounded-xl bg-white border border-gray-200 p-3 space-y-1.5">
                            <p>
                              <span className="font-semibold">Title:</span>{' '}
                              {previewTask.ogTitle || 'Not set'}
                            </p>
                            <p>
                              <span className="font-semibold">Description:</span>{' '}
                              {previewTask.ogDescription || 'Not set'}
                            </p>
                            <div className="mt-2 flex items-start gap-3">
                              <div className="w-16 h-16 rounded-lg border border-gray-200 overflow-hidden bg-gray-100 flex items-center justify-center text-[10px] text-gray-400">
                                {previewTask.ogImage ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={previewTask.ogImage}
                                    alt="OG preview"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span>No image</span>
                                )}
                              </div>
                              <p className="text-[11px] break-all">
                                <span className="font-semibold">Image URL:</span>{' '}
                                {previewTask.ogImage || 'Not set'}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Twitter Card */}
                        <div className="space-y-2">
                          <p className="text-[11px] uppercase tracking-wide text-gray-500 font-semibold">
                            Twitter Card
                          </p>
                          <div className="rounded-xl bg-white border border-gray-200 p-3 space-y-1.5">
                            <p>
                              <span className="font-semibold">Title:</span>{' '}
                              {previewTask.twitterTitle || 'Not set'}
                            </p>
                            <p>
                              <span className="font-semibold">Description:</span>{' '}
                              {previewTask.twitterDescription || 'Not set'}
                            </p>
                            <div className="mt-2 flex items-start gap-3">
                              <div className="w-16 h-16 rounded-lg border border-gray-200 overflow-hidden bg-gray-100 flex items-center justify-center text-[10px] text-gray-400">
                                {previewTask.twitterImage ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={previewTask.twitterImage}
                                    alt="Twitter card preview"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span>No image</span>
                                )}
                              </div>
                              <p className="text-[11px] break-all">
                                <span className="font-semibold">Image URL:</span>{' '}
                                {previewTask.twitterImage || 'Not set'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-gray-200 pt-3 text-xs md:text-sm text-gray-800">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold">Schema Markup</p>
                          {typeof previewTask.enableSchema === 'boolean' && (
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${previewTask.enableSchema
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-gray-100 text-gray-600'
                                }`}
                            >
                              {previewTask.enableSchema ? 'Enabled' : 'Disabled'}
                            </span>
                          )}
                        </div>
                        {previewTask.schemaMarkup ? (
                          <pre className="max-h-40 overflow-auto rounded bg-white border border-gray-200 p-2 text-[11px] md:text-xs whitespace-pre-wrap">
                            {previewTask.schemaMarkup}
                          </pre>
                        ) : (
                          <p className="text-xs text-gray-600">No schema configured.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </Box>
  );
}

