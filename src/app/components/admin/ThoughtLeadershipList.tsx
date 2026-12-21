"use client"
import { useRBAC } from '@/app/components/admin/RBACGuard';
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import * as Avatar from '@radix-ui/react-avatar';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Badge,
  Box,
  Button,
  Flex,
  Table,
  Text
} from '@radix-ui/themes';
import {
  Calendar,
  Check,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileQuestion,
  FileText,
  Filter,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Tag,
  Trash2,
  User
} from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type CSSProperties } from 'react';

interface ThoughtLeadership {
  _id: string;
  title: string;
  slug: string;
  author: string;
  status: 'Draft' | 'Published' | 'Scheduled';
  publishDate?: string;
  tags: string[];
  featuredImage?: string;
  views: number;
  lastModified?: string;
  createdAt: string;
  updatedAt: string;
  indexed?: boolean;
  createdByRole?: 'Author' | 'Editor' | 'Admin';
}

interface ThoughtLeadershipFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedAuthor: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
}

interface ThoughtLeadershipListProps {
  filters: ThoughtLeadershipFilters;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  authorFilter: string;
  onAuthorFilterChange: (value: string) => void;
  dateRangeFilter: string;
  onDateRangeFilterChange: (value: string) => void;
  authors: string[];
}

interface ThoughtLeadershipResponse {
  thoughtLeadership: ThoughtLeadership[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

const statusConfig = {
  Published: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
  Draft: { color: 'bg-yellow-100 text-yellow-800', icon: FileText },
  Scheduled: { color: 'bg-blue-100 text-blue-800', icon: Clock }
};

export default function ThoughtLeadershipList({
  filters,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  authorFilter,
  onAuthorFilterChange,
  dateRangeFilter,
  onDateRangeFilterChange,
  authors
}: ThoughtLeadershipListProps) {
  const [thoughtLeadership, setThoughtLeadership] = useState<ThoughtLeadership[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedThoughtLeadership, setSelectedThoughtLeadership] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalThoughtLeadership, setTotalThoughtLeadership] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasFiltersApplied, setHasFiltersApplied] = useState(false);
  const [faqPresenceBySlug, setFaqPresenceBySlug] = useState<Record<string, 'yes' | 'no' | 'loading' | 'error'>>({});
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    scheduled: 0,
    views: 0
  });
  const { data: session } = useSession();
  const { isAdmin, role: userRole } = useRBAC();
  const { showToast, removeToast, toasts } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [confirmData, setConfirmData] = useState<{
    thoughtLeadership: ThoughtLeadership | null;
    nextIndexed: boolean;
  }>({ thoughtLeadership: null, nextIndexed: true });
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    thoughtLeadershipId: string;
    thoughtLeadershipName: string;
  } | null>(null);

  const normalizedUserRole = (userRole || '').trim().toLowerCase();
  const isEditorRole = normalizedUserRole === 'editor';

  const [workflowStatuses, setWorkflowStatuses] = useState<Record<string, {
    status:
    | 'Admin Review Pending'
    | 'Author: Working'
    | 'Editor: Working'
    | 'Author: Reworking'
    | 'Editor: Reworking'
    | 'Completed';
    workflowStatus: string;
    requesterRole: 'Editor' | 'Author';
    requesterId?: string | null;
    assignedEditorId?: string | null;
    editorAccepted?: boolean;
  }>>({});

  // Memoize filters to prevent unnecessary re-renders
  const memoizedFilters = useMemo(() => filters, [filters]);

  // Check if any filters are applied
  const isFiltering = useMemo(() => {
    return (
      searchTerm.trim() !== '' ||
      filters.selectedStatus !== 'All' ||
      filters.selectedAuthor !== 'All' ||
      filters.selectedDateRange !== 'All Time' ||
      filters.dateFrom !== undefined ||
      filters.dateTo !== undefined
    );
  }, [searchTerm, filters]);

  const fetchThoughtLeadership = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Build query parameters from filters
      const queryParams = new URLSearchParams({
        page: currentPage.toString(),
        limit: '5',
      });

      // Add filter parameters
      if (memoizedFilters.searchTerm) {
        queryParams.append('search', memoizedFilters.searchTerm);
      }
      if (memoizedFilters.selectedStatus !== 'All') {
        queryParams.append('status', memoizedFilters.selectedStatus);
      }
      if (memoizedFilters.selectedAuthor !== 'All') {
        queryParams.append('author', memoizedFilters.selectedAuthor);
      }
      if (memoizedFilters.selectedDateRange !== 'All Time') {
        queryParams.append('dateRange', memoizedFilters.selectedDateRange);
      }
      if (memoizedFilters.dateFrom) {
        queryParams.append('dateFrom', memoizedFilters.dateFrom);
      }
      if (memoizedFilters.dateTo) {
        queryParams.append('dateTo', memoizedFilters.dateTo);
      }

      const response = await fetch(`/api/admin/thought-leadership?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch thought leadership');
      }
      const data: ThoughtLeadershipResponse = await response.json();

      // Add lastModified field for display
      const thoughtLeadershipWithLastModified = data.thoughtLeadership.map(item => ({
        ...item,
        lastModified: formatLastModified(item.updatedAt)
      }));

      setThoughtLeadership(thoughtLeadershipWithLastModified);
      setTotalThoughtLeadership(data.pagination.total);
      setTotalPages(data.pagination.pages);
      setHasFiltersApplied(isFiltering);

      if (thoughtLeadershipWithLastModified.length > 0) {
        try {
          const workflowRes = await fetch('/api/admin/posts/workflow/batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              postIds: thoughtLeadershipWithLastModified.map(t => t._id),
              postType: 'thought'
            })
          });
          if (workflowRes.ok) {
            const workflowData = await workflowRes.json();
            if (workflowData.success && workflowData.statusMap) {
              setWorkflowStatuses(workflowData.statusMap);
            }
          }
        } catch (err) {
          console.warn('Failed to fetch workflow statuses for thought leadership:', err);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch thought leadership');
    } finally {
      setLoading(false);
    }
  }, [memoizedFilters, isFiltering, currentPage]);

  useLayoutEffect(() => {
    setCurrentPage(1);
  }, [
    memoizedFilters.searchTerm,
    memoizedFilters.selectedStatus,
    memoizedFilters.selectedAuthor,
    memoizedFilters.selectedDateRange,
    memoizedFilters.dateFrom,
    memoizedFilters.dateTo
  ]);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/thought-leadership/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch thought leadership stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch thought leadership stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        const parsed = Number(rawValue);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      setStatusStats({
        total: getValue('totalThoughtLeadership'),
        published: getValue('publishedThoughtLeadership'),
        draft: getValue('draftThoughtLeadership'),
        scheduled: getValue('scheduledThoughtLeadership'),
        views: getValue('totalViews')
      });
    } catch (err) {
      console.error('Failed to fetch thought leadership stats', err);
      setStatsError('Unable to load thought leadership stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Fetch thought-leadership from API when filters or page changes
  useEffect(() => {
    fetchThoughtLeadership();
  }, [currentPage, memoizedFilters, fetchThoughtLeadership]);

  useEffect(() => {
    fetchStatusCounts();
  }, [fetchStatusCounts]);

  // For current page thought-leadership, check if an FAQ exists for each slug
  useEffect(() => {
    const checkFaqs = async () => {
      if (!thoughtLeadership || thoughtLeadership.length === 0) return;
      const slugs = thoughtLeadership.map(n => n.slug);
      setFaqPresenceBySlug(prev => {
        const draft: Record<string, 'yes' | 'no' | 'loading' | 'error'> = { ...prev };
        slugs.forEach(slug => {
          if (!(slug in draft)) draft[slug] = 'loading';
        });
        return draft;
      });

      await Promise.all(slugs.map(async (slug) => {
        try {
          // Use the check-presence endpoint which doesn't apply role-based filtering
          // This ensures editors/authors can see if FAQs exist, even if they didn't create them
          const resp = await fetch(`/api/admin/faqs/check-presence?blogSlug=${encodeURIComponent(slug)}`);
          if (!resp.ok) throw new Error('fail');
          const data = await resp.json();
          const hasFAQs = data?.hasFAQs ?? false;
          setFaqPresenceBySlug(prev => ({ ...prev, [slug]: hasFAQs ? 'yes' : 'no' }));
        } catch {
          setFaqPresenceBySlug(prev => ({ ...prev, [slug]: 'error' }));
        }
      }));
    };
    checkFaqs();
  }, [thoughtLeadership]);

  const formatLastModified = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hour${Math.floor(diffInHours) > 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${Math.floor(diffInDays)} day${Math.floor(diffInDays) > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  // Helper function to truncate title to first 5 words (aligns with BlogList)
  const truncateTitle = (title: string, maxWords = 5): string => {
    const words = title.trim().split(/\s+/);
    if (words.length <= maxWords) return title;
    return words.slice(0, maxWords).join(' ') + '...';
  };

  const filteredThoughtLeadership = useMemo(() => {
    if (!isEditorRole) return thoughtLeadership;

    return thoughtLeadership.filter(item => {
      const wf = workflowStatuses[item._id];
      if (!wf) return true;

      const isAssignedToMe =
        wf.workflowStatus === 'editor_assigned_pending_review' &&
        wf.assignedEditorId === session?.user?.id;
      const hasNotAccepted = !wf.editorAccepted;

      if (isAssignedToMe && hasNotAccepted) {
        return false;
      }
      return true;
    });
  }, [thoughtLeadership, workflowStatuses, isEditorRole, session?.user?.id]);

  const handleSelectAll = () => {
    if (selectedThoughtLeadership.length === filteredThoughtLeadership.length) {
      setSelectedThoughtLeadership([]);
    } else {
      setSelectedThoughtLeadership(filteredThoughtLeadership.map(item => item._id));
    }
  };

  const handleSelectThoughtLeadership = (thoughtLeadershipId: string) => {
    if (selectedThoughtLeadership.includes(thoughtLeadershipId)) {
      setSelectedThoughtLeadership(selectedThoughtLeadership.filter(id => id !== thoughtLeadershipId));
    } else {
      setSelectedThoughtLeadership([...selectedThoughtLeadership, thoughtLeadershipId]);
    }
  };

  const handleBulkAction = async (action: 'publish' | 'unpublish' | 'delete') => {
    if (selectedThoughtLeadership.length === 0) return;

    try {
      const response = await fetch('/api/admin/thought-leadership/bulk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          thoughtLeadershipIds: selectedThoughtLeadership
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to perform bulk action');
      }

      // Refresh the thought-leadership list
      await fetchThoughtLeadership();
      setSelectedThoughtLeadership([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to perform bulk action');
    }
  };

  const handleDeleteThoughtLeadership = (thoughtLeadershipId: string) => {
    const item = thoughtLeadership.find(t => t._id === thoughtLeadershipId);
    setConfirmDialog({
      open: true,
      thoughtLeadershipId,
      thoughtLeadershipName: item ? `${item.title} - ${item.author}` : 'this thought leadership'
    });
  };

  const confirmDelete = async () => {
    if (!confirmDialog) return;
    const thoughtLeadershipId = confirmDialog.thoughtLeadershipId;

    try {
      const response = await fetch(`/api/admin/thought-leadership/${thoughtLeadershipId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to delete thought leadership' }));
        throw new Error(errorData.error || 'Failed to delete thought leadership');
      }

      // Refresh the thought-leadership list
      await fetchThoughtLeadership();
      setConfirmDialog(null);

      // Dispatch events for cross-page refresh
      window.dispatchEvent(new CustomEvent('thought-leadership-refresh'));
      window.dispatchEvent(new CustomEvent('trash-refresh'));

      // Show success message
      showToast(`Thought leadership "${confirmDialog.thoughtLeadershipName}" moved to trash successfully!`, 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete thought leadership';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    }
  };

  const toggleIndex = async (thoughtLeadershipId: string, nextIndexed: boolean) => {
    try {
      setConfirmLoading(true);
      const response = await fetch(`/api/admin/thought-leadership/${thoughtLeadershipId}/index`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ indexed: nextIndexed })
      });
      if (!response.ok) throw new Error('Failed to update index status');
      await fetchThoughtLeadership();
      setConfirmOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update index status');
    } finally {
      setConfirmLoading(false);
    }
  };

  const getStatusConfig = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.Draft;
  };

  // Determine who originally created the item for display badge
  const getCreatorBadge = (item: ThoughtLeadership) => {
    if (item.createdByRole) {
      const role = item.createdByRole;
      if (role === 'Author') {
        return { label: 'Author Created' as const, color: 'blue' as const };
      }
      if (role === 'Editor') {
        return { label: 'Editor Created' as const, color: 'purple' as const };
      }
      return { label: 'Admin Created' as const, color: 'gray' as const };
    }

    const workflowStatus = workflowStatuses[item._id];

    let label: 'Author Created' | 'Editor Created' | 'Admin Created' = 'Admin Created';
    let color: 'blue' | 'purple' | 'gray' = 'gray';

    if (workflowStatus) {
      if (workflowStatus.requesterRole === 'Author') {
        label = 'Author Created';
        color = 'blue';
      } else if (workflowStatus.requesterRole === 'Editor') {
        label = 'Editor Created';
        color = 'purple';
      }
    }

    return { label, color };
  };



  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <FileText className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Thought Leadership
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <Button onClick={fetchThoughtLeadership} variant="soft" color="red">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Box>
    );
  }

  // Empty state when no thought-leadership exist
  if (!loading && thoughtLeadership.length === 0 && !hasFiltersApplied) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex flex-col justify-center items-center gap-3">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
            <FileText className="h-6 w-6 text-gray-400" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            No Thought Leadership Created Yet
          </Text>
          <Text size="2" className="text-gray-600 mb-6">
            Get started by creating your first thought leadership post. Share your thoughts, insights, and stories with your audience.
          </Text>
          <Button asChild>
            <Link href="/admin/thought-leadership/new">
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Thought Leadership
            </Link>
          </Button>
        </div>
      </Box>
    );
  }

  // Empty state when filtering returns no results
  if (!loading && thoughtLeadership.length === 0 && hasFiltersApplied) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
            <Tag className="h-6 w-6 text-blue-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            No Thought Leadership Match Your Filters
          </Text>
          <Text size="2" className="text-gray-600 mb-6">
            Try adjusting your search terms or filters to find what you&apos;re looking for. You can clear all filters to see all thought leadership.
          </Text>
          <div className="flex gap-3 justify-center">
            <Button onClick={fetchThoughtLeadership} variant="soft">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                // Reset to first page and clear any local filters
                setCurrentPage(1);
                setSelectedThoughtLeadership([]);
              }}
            >
              Reset View
            </Button>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-md">
            <Text size="1" className="text-blue-700">
              <strong>Tip:</strong> Try broadening your search or check if the content you&apos;re looking for exists.
            </Text>
          </div>
        </div>
      </Box>
    );
  }

  const statCards = [
    {
      key: 'total',
      label: 'Total Content',
      value: statusStats.total,
      icon: FileText,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'published',
      label: 'Published Posts',
      value: statusStats.published,
      icon: CheckCircle,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'draft',
      label: 'Drafts',
      value: statusStats.draft,
      icon: Pencil,
      iconBg: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'bg-yellow-500',
      showLoader: true
    },
    {
      key: 'scheduled',
      label: 'Scheduled',
      value: statusStats.scheduled,
      icon: Clock,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'views',
      label: 'Total Views',
      value: statusStats.views,
      icon: Eye,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    }
  ];

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header + Stats */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-xl  text-gray-900 tracking-tight">
                  Manage <span className="text-blue-600">Thought & Leadership</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Monitor every post, status, and publication timeline from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalThoughtLeadership.toLocaleString()}
              </Badge>
              <Link href="/admin/thought-leadership/new" className="inline-flex">
                <div className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Plus className="h-3.5 w-3.5" />
                  </div>
                  <span>Create Post</span>
                </div>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              const displayValue = card.showLoader === false
                ? card.value.toLocaleString()
                : statsLoading
                  ? '--'
                  : card.value.toLocaleString();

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
                  {/* Left border - 2/3 height, centered */}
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
                      <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                    </div>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-sm ${card.iconBg} ${card.iconColor} shadow-sm transition-colors group-hover:scale-105 border border-gray-200 p-1`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  {statsError && (
                    <p className="text-[11px] text-red-500 mt-2">Stats unavailable</p>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      <div className="p-6 bg-white">
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
          {/* Search & Filters */}
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-4 flex-wrap justify-between">
              <div className="w-1/2 min-w-[160px]">
                <SearchBar
                  value={searchTerm}
                  onChange={onSearchChange}
                  placeholder="Search by title, author, or content..."
                />
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-400" />
                  <GlassmorphicSelect
                    value={statusFilter}
                    onChange={onStatusFilterChange}
                    options={[
                      { value: 'All', label: 'All Status' },
                      { value: 'Published', label: 'Published' },
                      { value: 'Draft', label: 'Draft' },
                      { value: 'Scheduled', label: 'Scheduled' }
                    ]}
                    className="min-w-[140px]"
                  />
                </div>

                <GlassmorphicSelect
                  value={authorFilter}
                  onChange={onAuthorFilterChange}
                  options={authors.map(author => ({ value: author, label: author }))}
                  placeholder="All Authors"
                  className="min-w-[140px]"
                />

                <GlassmorphicSelect
                  value={dateRangeFilter}
                  onChange={onDateRangeFilterChange}
                  options={[
                    { value: 'All Time', label: 'All Time' },
                    { value: 'Today', label: 'Today' },
                    { value: 'This Week', label: 'This Week' },
                    { value: 'This Month', label: 'This Month' },
                    { value: 'Last 3 Months', label: 'Last 3 Months' }
                  ]}
                  className="min-w-[140px]"
                />
              </div>
            </div>
          </div>

          <div className="px-5 py-5 space-y-5">
            {/* Bulk Actions */}
            {selectedThoughtLeadership.length > 0 && (
              <Box className="px-4 py-3 bg-blue-50 border border-blue-200 rounded-md">
                <Flex justify="between" align="center">
                  <Text size="2" className="text-blue-700">
                    {selectedThoughtLeadership.length} thought leadership{selectedThoughtLeadership.length > 1 ? '' : ''} selected
                  </Text>
                  <Flex gap="2">
                    <Button size="1" color="green" onClick={() => handleBulkAction('publish')}>
                      Publish
                    </Button>
                    <Button size="1" color="yellow" onClick={() => handleBulkAction('unpublish')}>
                      Unpublish
                    </Button>
                    <Button size="1" color="red" onClick={() => handleBulkAction('delete')}>
                      Delete
                    </Button>
                  </Flex>
                </Flex>
              </Box>
            )}

            {/* Thought Leadership Table */}
            <Table.Root>
              <Table.Header>
                <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
                  <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
                    <Checkbox.Root
                      checked={selectedThoughtLeadership.length === thoughtLeadership.length}
                      onCheckedChange={handleSelectAll}
                      className="h-4 w-4 rounded border border-gray-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                      <Checkbox.Indicator>
                        <Check className="h-3 w-3 text-white" />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Thought Leadership Post
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Author
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Status
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Publish Date
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Index
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      FAQ
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Views
                    </Text>
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
                    <Text weight="medium" size="2" className="text-gray-600">
                      Actions
                    </Text>
                  </Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {loading ? (
                  <Table.Row>
                    <Table.Cell colSpan={9} className="py-24">
                      <div className="flex items-center justify-center">
                        <div className="text-center">
                          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                            <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                          </div>
                          <Text size="3" weight="medium" className="text-gray-900 mb-2">
                            {isFiltering ? 'Filtering Thought Leadership...' : 'Loading Thought Leadership...'}
                          </Text>
                          <Text size="2" className="text-gray-600">
                            {isFiltering
                              ? 'Applying your filters to find matching content'
                              : 'Fetching your thought leadership posts from the database'
                            }
                          </Text>
                        </div>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ) : filteredThoughtLeadership.length === 0 ? (
                  <Table.Row>
                    <Table.Cell colSpan={9} className="py-24 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <FileQuestion className="h-12 w-12 mb-4 text-gray-400" />
                        <Text size="3" weight="medium" className="text-gray-900 mb-1">
                          No posts found
                        </Text>
                        <Text size="2">
                          {isFiltering
                            ? "We couldn't find any posts matching your filters."
                            : "There are no posts created yet."}
                        </Text>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ) : filteredThoughtLeadership.map((item) => {
                  const status = getStatusConfig(item.status);
                  const StatusIcon = status.icon;
                  const workflowStatus = workflowStatuses[item._id];

                  let rowBorderStyle: CSSProperties = {};
                  let workflowStatusDisplay = null;

                  if (workflowStatus) {
                    const isApprovalPending = workflowStatus.status === 'Admin Review Pending';
                    const isWorking =
                      workflowStatus.status === 'Author: Working' ||
                      workflowStatus.status === 'Editor: Working' ||
                      workflowStatus.status === 'Author: Reworking' ||
                      workflowStatus.status === 'Editor: Reworking';
                    const isCompleted = workflowStatus.status === 'Completed';

                    if (isApprovalPending) {
                      rowBorderStyle = { borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: '#059669' };
                      workflowStatusDisplay = (
                        <Flex direction="column" gap="2" className="ml-2">
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#cffafe', color: '#164e63' }}>
                            <User className="h-3 w-3 mr-1" />
                            <span className="font-semibold">{workflowStatus.requesterRole}</span>
                            <span className="mx-1">→</span>
                            <span>
                              {workflowStatus.workflowStatus === 'rework_requested'
                                ? 'Rework Request'
                                : workflowStatus.workflowStatus === 'rejected' || workflowStatus.workflowStatus === 'cancelled'
                                  ? 'Reject Request'
                                  : workflowStatus.requesterRole === 'Author'
                                    ? 'Review & Assign Editor Request'
                                    : 'Review & Publish Request'}
                            </span>
                          </Badge>
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#fce7f3', color: '#831843' }}>
                            <User className="h-3 w-3 mr-1" />
                            <span className="font-semibold">Admin</span>
                            <span className="mx-1">→</span>
                            <span>Approval Pending</span>
                          </Badge>
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#f3e8ff', color: '#581c87' }}>
                            <Clock className="h-3 w-3 mr-1" />
                            Current Status: Admin Review Pending
                          </Badge>
                        </Flex>
                      );
                    } else if (isWorking) {
                      rowBorderStyle = { borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: '#6366f1' };
                      const workingRole =
                        workflowStatus.status === 'Author: Working' ||
                          workflowStatus.status === 'Author: Reworking'
                          ? 'Author'
                          : 'Editor';

                      let approverText = workingRole;
                      let approverStatus = workingRole === 'Editor' ? 'Working on content' : 'Working';

                      if (workflowStatus.workflowStatus === 'editor_assigned_pending_review') {
                        approverText = 'Editor';
                        approverStatus = 'Working on content';
                      } else if (workflowStatus.workflowStatus === 'rework_requested') {
                        if (workflowStatus.assignedEditorId) {
                          approverText = 'Editor';
                          approverStatus = 'Rework';
                        } else {
                          approverText = workflowStatus.requesterRole === 'Editor' ? 'Editor' : 'Author';
                          approverStatus = 'Rework';
                        }
                      } else if (workflowStatus.workflowStatus === 'rejected' || workflowStatus.workflowStatus === 'cancelled') {
                        approverText = workflowStatus.requesterRole === 'Editor' ? 'Editor' : 'Author';
                        approverStatus = workflowStatus.workflowStatus === 'rejected' ? 'Rejected' : 'Cancelled';
                      }

                      workflowStatusDisplay = (
                        <Flex direction="column" gap="2" className="ml-2">
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#cffafe', color: '#164e63' }}>
                            <User className="h-3 w-3 mr-1" />
                            <span className="font-semibold">{workflowStatus.requesterRole}</span>
                            <span className="mx-1">→</span>
                            <span>
                              {workflowStatus.workflowStatus === 'rework_requested'
                                ? 'Rework Request'
                                : workflowStatus.workflowStatus === 'rejected' || workflowStatus.workflowStatus === 'cancelled'
                                  ? 'Reject Request'
                                  : workflowStatus.workflowStatus === 'editor_assigned_pending_review' && workflowStatus.requesterRole === 'Author'
                                    ? 'Author Submission Completed'
                                    : workflowStatus.requesterRole === 'Author'
                                      ? 'Review & Assign Editor Request'
                                      : 'Review & Publish Request'}
                            </span>
                          </Badge>
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#fce7f3', color: '#831843' }}>
                            <User className="h-3 w-3 mr-1" />
                            <span className="font-semibold">{approverText}</span>
                            <span className="mx-1">→</span>
                            <span>{approverStatus}</span>
                          </Badge>
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#f3e8ff', color: '#581c87' }}>
                            <FileText className="h-3 w-3 mr-1" />
                            {workflowStatus.status === 'Completed'
                              ? 'Current status: Post published'
                              : workflowStatus.status === 'Admin Review Pending'
                                ? 'Current status: Admin review pending'
                                : workflowStatus.status === 'Author: Working'
                                  ? 'Current status: Author working on post'
                                  : workflowStatus.status === 'Editor: Working'
                                    ? 'Current status: Editor working on post'
                                    : workflowStatus.status === 'Author: Reworking'
                                      ? 'Current status: Author reworking post'
                                      : workflowStatus.status === 'Editor: Reworking'
                                        ? 'Current status: Editor reworking post'
                                        : `Current status: ${workflowStatus.status}`}
                          </Badge>
                        </Flex>
                      );
                    } else if (isCompleted) {
                      rowBorderStyle = { borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: '#22c55e' };
                      workflowStatusDisplay = (
                        <Flex direction="column" gap="2" className="ml-2">
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#cffafe', color: '#164e63' }}>
                            <User className="h-3 w-3 mr-1" />
                            <span className="font-semibold">{workflowStatus.requesterRole}</span>
                            <span className="mx-1">→</span>
                            <span>
                              {workflowStatus.workflowStatus === 'rework_requested'
                                ? 'Rework Request'
                                : workflowStatus.workflowStatus === 'rejected' || workflowStatus.workflowStatus === 'cancelled'
                                  ? 'Reject Request'
                                  : workflowStatus.requesterRole === 'Author'
                                    ? 'Review & Assign Editor Request'
                                    : 'Review & Publish Request'}
                            </span>
                          </Badge>
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#fce7f3', color: '#831843' }}>
                            <User className="h-3 w-3 mr-1" />
                            <span className="font-semibold">Admin</span>
                            <span className="mx-1">→</span>
                            <span>Approved</span>
                          </Badge>
                          <Badge variant="soft" className="w-full" style={{ backgroundColor: '#f3e8ff', color: '#581c87' }}>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Current Status: Completed
                          </Badge>
                        </Flex>
                      );
                    }
                  }

                  const isPublished = item.status === 'Published';
                  const isApprovalPending =
                    workflowStatus &&
                    (workflowStatus.status === 'Admin Review Pending' ||
                      workflowStatus.workflowStatus === 'pending_admin_review');
                  const rowDisabled = isApprovalPending && isEditorRole && !isPublished;

                  return (
                    <Table.Row
                      key={item._id}
                      className={`hover:bg-gray-50 !text-gray-600 ${rowDisabled
                        ? 'pointer-events-none opacity-60 bg-emerald-50 cursor-not-allowed'
                        : ''
                        }`}
                      style={{ ...rowBorderStyle, verticalAlign: 'middle' }}
                    >
                      <Table.Cell>
                        <Checkbox.Root
                          checked={selectedThoughtLeadership.includes(item._id)}
                          onCheckedChange={() => handleSelectThoughtLeadership(item._id)}
                          disabled={rowDisabled}
                          className="h-4 w-4 rounded border border-gray-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Checkbox.Indicator>
                            <Check className="h-3 w-3 text-white" />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                      </Table.Cell>
                      <Table.Cell>
                        <Flex gap="3" align="center">
                          <div className="flex flex-col gap-1">
                            <Avatar.Root className="flex-shrink-0 h-16 w-24 rounded-md overflow-hidden">
                              <Avatar.Image
                                className="h-16 w-24 object-cover"
                                src={item.featuredImage || '/api/placeholder/150/100'}
                                alt={item.title}
                              />
                              <Avatar.Fallback className="h-16 w-24 bg-gray-200 flex items-center justify-center">
                                <FileText className="h-8 w-8 text-gray-400" />
                              </Avatar.Fallback>
                            </Avatar.Root>
                            {(() => {
                              const creator = getCreatorBadge(item);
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
                          <Box>
                            <Text
                              weight="medium"
                              className="text-gray-600 truncate"
                              title={item.title}
                            >
                              {truncateTitle(item.title)}
                            </Text>
                            <Flex gap="2" mt="1">
                              {item.tags.slice(0, 3).map((tag, index) => (
                                <Badge key={index} variant="soft" color="gray">
                                  {tag}
                                </Badge>
                              ))}
                              {item.tags.length > 3 && (
                                <Badge variant="soft" color="gray">
                                  +{item.tags.length - 3}
                                </Badge>
                              )}
                            </Flex>
                          </Box>
                        </Flex>
                      </Table.Cell>
                      <Table.Cell>
                        <Flex gap="2" align="center">
                          <User className="h-4 w-4 text-gray-400" />
                          <Text size="2" className="text-gray-600">
                            {item.author}
                          </Text>
                        </Flex>
                      </Table.Cell>
                      <Table.Cell>
                        {(() => {
                          const isAdminPublished =
                            item.status === 'Published' &&
                            workflowStatus &&
                            (
                              workflowStatus.status === 'Completed' ||
                              workflowStatus.workflowStatus === 'approved_published'
                            );

                          return (
                            <Flex direction="column" gap="2">
                              <Badge
                                variant="soft"
                                color={
                                  item.status === 'Published'
                                    ? 'green'
                                    : item.status === 'Draft'
                                      ? 'yellow'
                                      : 'blue'
                                }
                              >
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {item.status}
                              </Badge>
                              {!isAdminPublished && workflowStatusDisplay}
                            </Flex>
                          );
                        })()}
                      </Table.Cell>
                      <Table.Cell>
                        {item.publishDate ? (
                          <Flex gap="1" align="center">
                            <Calendar className="h-4 w-4" />
                            <Text size="2">{item.publishDate}</Text>
                          </Flex>
                        ) : (
                          <Text size="2" className="text-gray-400">
                            Not set
                          </Text>
                        )}
                      </Table.Cell>
                      <Table.Cell>
                        <Flex align="center" gap="2">
                          <Checkbox.Root
                            checked={item.indexed ?? true}
                            onCheckedChange={(checked) => {
                              const isPublished = item.status === 'Published';
                              const canEditorToggleIndex = isEditorRole && isPublished;
                              const canToggleIndex = isAdmin() || canEditorToggleIndex;
                              if (!canToggleIndex) return;
                              const next = checked === true;
                              setConfirmData({ thoughtLeadership: item, nextIndexed: next });
                              setConfirmOpen(true);
                            }}
                            disabled={!isAdmin() && !(isEditorRole && item.status === 'Published')}
                            className="relative inline-flex h-5 w-10 items-center rounded-full transition-colors bg-red-200 data-[state=checked]:bg-green-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label={(item.indexed ?? true) ? 'Indexed' : 'No Index'}
                          >
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 data-[state=checked]:translate-x-5" />
                          </Checkbox.Root>
                          <Badge variant="soft" color={(item.indexed ?? true) ? 'green' : 'red'}>
                            {(item.indexed ?? true) ? 'Indexed' : 'No Index'}
                          </Badge>
                        </Flex>
                      </Table.Cell>
                      <Table.Cell>
                        {(() => {
                          const state = faqPresenceBySlug[item.slug] || 'loading';
                          if (state === 'loading') {
                            return (
                              <Badge variant="soft" color="gray">Checking…</Badge>
                            );
                          }
                          if (state === 'error') {
                            return (
                              <Badge variant="soft" color="orange">Unknown</Badge>
                            );
                          }
                          return (
                            <Badge variant="soft" color={state === 'yes' ? 'green' : 'red'}>
                              {state === 'yes' ? 'Yes' : 'No'}
                            </Badge>
                          );
                        })()}
                      </Table.Cell>
                      <Table.Cell>
                        <Text size="2" className="text-gray-500">
                          {item.views ? item.views.toLocaleString() : '0'}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Flex gap="2">
                          <Link
                            href={`/thought-leadership/${item.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center justify-center rounded-md border border-blue-200 px-2 py-1.5 text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit cursor-pointer"
                            title="View Thought Leadership"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                              <Eye className="h-3 w-3" />
                            </div>
                          </Link>
                          <Link
                            href={`/admin/thought-leadership/${item._id}/edit`}
                            className="group inline-flex items-center justify-center rounded-md border border-blue-200 px-2 py-1.5 text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit cursor-pointer"
                            title="Edit Thought Leadership"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                              <Pencil className="h-3 w-3" />
                            </div>
                          </Link>
                          <Link
                            href={`/admin/faqs?blogSlug=${item.slug}`}
                            className="group inline-flex items-center justify-center rounded-md border border-purple-200 px-2 py-1.5 text-purple-700 shadow-sm transition-all duration-200 hover:bg-purple-50 hover:shadow min-w-fit cursor-pointer"
                            title="Manage FAQs"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-50 text-purple-600 group-hover:bg-purple-100 transition-colors">
                              <FileQuestion className="h-3 w-3" />
                            </div>
                          </Link>
                          {!rowDisabled && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteThoughtLeadership(item._id);
                              }}
                              className="group inline-flex items-center justify-center rounded-md border border-red-200 px-2 py-1.5 text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit cursor-pointer"
                              title="Delete Thought Leadership"
                            >
                              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                                <Trash2 className="h-3 w-3" />
                              </div>
                            </button>
                          )}
                        </Flex>
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
              </Table.Body>
            </Table.Root>

            {/* Pagination */}
            {totalThoughtLeadership > 0 && (
              <Box className="px-6 py-2 bg-gradient-to-r from-blue-50 to-gray-50 rounded-b-md">
                <Flex justify="between" align="center">
                  <Text size="2" className="text-gray-700">
                    Showing <Text weight="medium">{(currentPage - 1) * 5 + 1}</Text> to{' '}
                    <Text weight="medium">{Math.min(currentPage * 5, totalThoughtLeadership)}</Text> of{' '}
                    <Text weight="medium">{totalThoughtLeadership}</Text> results
                    {isFiltering && (
                      <span className="ml-2 text-blue-600 text-xs">
                        (filtered)
                      </span>
                    )}
                  </Text>
                  <Flex gap="2">
                    <button
                      className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          className={`inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm font-semibold shadow-sm transition-all duration-200 min-w-[36px] ${currentPage === pageNum
                              ? 'border-blue-300 bg-blue-100 text-blue-800 shadow'
                              : 'border-blue-200 bg-white text-blue-700 hover:bg-blue-50 hover:shadow'
                            }`}
                          onClick={() => setCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    <button
                      className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </Flex>
                </Flex>
              </Box>
            )}
          </div>
        </div>
      </div>

      {/* Confirm Index Toggle Modal */}
      <Dialog.Root open={confirmOpen} onOpenChange={(open) => !confirmLoading && setConfirmOpen(open)}>
        <Dialog.Portal>
          {/* Overlay */}
          <Dialog.Overlay className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-sm" />

          {/* Content */}
          <Dialog.Content className="fixed z-[1001] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md rounded-2xl bg-white shadow-xl border border-gray-200 overflow-hidden">
            <div className={`${confirmLoading ? 'opacity-75 pointer-events-none' : ''} transition-all`}>

              {/* Header */}
              <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/70">
                <h3 className="text-lg font-semibold text-gray-900">
                  {confirmData.nextIndexed ? 'Enable Indexing' : 'Disable Indexing'}
                </h3>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                  Are you sure you want to {confirmData.nextIndexed ? 'index' : 'no-index'} this thought leadership?
                  This action will update search engine visibility.
                </p>
              </div>

              {/* Thought Leadership Info Section */}
              {confirmData.thoughtLeadership && (
                <div className="divide-y divide-gray-100">

                  {/* Thumbnail */}
                  <div className="p-6 bg-gray-50">
                    <Avatar.Root className="block w-full h-44 rounded-lg overflow-hidden border border-gray-200">
                      <Avatar.Image
                        className="w-full h-full object-cover"
                        src={confirmData.thoughtLeadership.featuredImage || '/api/placeholder/400/200'}
                        alt={confirmData.thoughtLeadership.title}
                      />
                      <Avatar.Fallback className="w-full h-full bg-gray-200" />
                    </Avatar.Root>
                  </div>

                  {/* Thought Leadership Title & Tags */}
                  <div className="p-6 space-y-3">
                    <div>
                      <h4 className="text-base font-medium text-gray-900 line-clamp-2">
                        {confirmData.thoughtLeadership.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">Unique thought leadership identifier: <span className="text-gray-700 font-medium">{confirmData.thoughtLeadership._id}</span></p>
                    </div>

                    {confirmData.thoughtLeadership.tags?.length ? (
                      <div className="flex flex-wrap gap-1.5">
                        {confirmData.thoughtLeadership.tags.slice(0, 4).map((t, i) => (
                          <span
                            key={i}
                            className="text-[11px] px-2 py-0.5 rounded-md border border-gray-300 bg-white text-gray-700"
                          >
                            {t}
                          </span>
                        ))}
                        {confirmData.thoughtLeadership.tags.length > 4 && (
                          <span className="text-[11px] px-2 py-0.5 rounded-md border border-gray-300 bg-white text-gray-700">
                            +{confirmData.thoughtLeadership.tags.length - 4}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 italic">No tags assigned</p>
                    )}
                  </div>

                  {/* Meta Info */}
                  <div className="p-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-700 bg-gray-50">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="truncate">{confirmData.thoughtLeadership.author}</span>
                    </div>

                    <div>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] ${confirmData.thoughtLeadership.status === 'Published'
                          ? 'bg-green-50 text-green-700 border-green-300'
                          : confirmData.thoughtLeadership.status === 'Draft'
                            ? 'bg-yellow-50 text-yellow-700 border-yellow-300'
                            : 'bg-blue-50 text-blue-700 border-blue-300'
                          }`}
                      >
                        {confirmData.thoughtLeadership.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{confirmData.thoughtLeadership.publishDate || 'Not set'}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">Views:</span>
                      <span className="font-medium">{confirmData.thoughtLeadership.views ?? 0}</span>
                    </div>
                  </div>

                  {/* Indexing Status */}
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 font-medium">Current Indexing Status</span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[12px] font-medium ${(confirmData.thoughtLeadership.indexed ?? true)
                          ? 'bg-green-50 text-green-700 border-green-300'
                          : 'bg-red-50 text-red-700 border-red-300'
                          }`}
                      >
                        {(confirmData.thoughtLeadership.indexed ?? true) ? 'Indexed' : 'No Index'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer Buttons */}
              <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
                <button
                  onClick={() => setConfirmOpen(false)}
                  disabled={confirmLoading}
                  className="px-4 py-2 text-sm font-medium rounded-md border border-gray-200 text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => confirmData.thoughtLeadership && toggleIndex(confirmData.thoughtLeadership._id, confirmData.nextIndexed)}
                  disabled={confirmLoading}
                  className={`px-4 py-2 text-sm font-medium rounded-md text-white transition disabled:opacity-50 ${confirmData.nextIndexed
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                    }`}
                >
                  {confirmData.nextIndexed ? 'Yes, Index' : 'Yes, No-index'}
                </button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>

      </Dialog.Root>

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <ConfirmDialog
          open={confirmDialog.open}
          onOpenChange={(open) => {
            if (!open) {
              setConfirmDialog(null);
            } else {
              setConfirmDialog({ ...confirmDialog, open: true });
            }
          }}
          title="Move to Trash"
          description={`Are you sure you want to move "${confirmDialog.thoughtLeadershipName}" to trash? This thought leadership will be hidden from the public but can be restored later from the trash.`}
          variant="warning"
          confirmText="Yes, Move to Trash"
          onConfirm={confirmDelete}
        />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Box>
  );
}

