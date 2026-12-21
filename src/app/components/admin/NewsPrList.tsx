"use client"
import PostTypeSelectionModal from '@/app/components/admin/PostTypeSelectionModal';
import { useRBAC } from '@/app/components/admin/RBACGuard';
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import * as Avatar from '@radix-ui/react-avatar';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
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
  Megaphone,
  Newspaper,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  User
} from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

interface NewsPr {
  _id: string;
  title: string;
  slug: string;
  author: string;
  editor?: string;
  status: 'Draft' | 'Published' | 'Scheduled' | 'Preview';
  publishDate?: string;
  tags: string[];
  featuredImage?: string;
  views: number;
  lastModified?: string;
  createdAt: string;
  updatedAt: string;
  postType: 'News' | 'Press Release';
  indexed?: boolean;
  // Immutable origin role for the underlying post (set on creation)
  createdByRole?: 'Author' | 'Editor' | 'Admin';
}

interface NewsPrFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedAuthor: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
}

interface NewsPrListProps {
  filters: NewsPrFilters;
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

interface NewsPrResponse {
  newsPr: NewsPr[];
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
  Scheduled: { color: 'bg-blue-100 text-blue-800', icon: Clock },
  Preview: { color: 'bg-purple-100 text-purple-800', icon: Eye }
};

const postTypeConfig = {
  News: { icon: Newspaper, color: 'bg-blue-100 text-blue-800' },
  'Press Release': { icon: FileText, color: 'bg-purple-100 text-purple-800' }
};

// Helper function to truncate title to first 5 words
const truncateTitle = (title: string, maxWords = 5): string => {
  const words = title.trim().split(/\s+/);
  if (words.length <= maxWords) {
    return title;
  }
  return words.slice(0, maxWords).join(' ') + '...';
};

interface NewsPrTableProps {
  newsPr: NewsPr[];
  loading: boolean;
  isTabLoading?: boolean;
  error: string | null;
  selectedNewsPr: string[];
  totalNewsPr: number;
  totalPages: number;
  currentPage: number;
  hasFiltersApplied: boolean;
  isAdmin: boolean;
  confirmOpen: boolean;
  confirmLoading: boolean;
  confirmData: {
    newsPr: NewsPr | null;
    nextIndexed: boolean;
  };
  onSelectAll: () => void;
  onSelectNewsPr: (id: string) => void;
  onBulkAction: (action: 'publish' | 'unpublish' | 'delete') => void;
  onDeleteNewsPr: (id: string) => void;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onConfirmIndex: (id: string, indexed: boolean) => void;
  onConfirmClose: () => void;
  onConfirmDataChange: (data: { newsPr: NewsPr | null; nextIndexed: boolean }) => void;
  onOpenCreateModal?: () => void;
  workflowStatuses: Record<string, {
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
  }>;
  isEditorRole: boolean;
}

function NewsPrTable({
  newsPr,
  loading,
  isTabLoading = false,
  error,
  selectedNewsPr,
  totalNewsPr,
  totalPages,
  currentPage,
  hasFiltersApplied,
  isAdmin,
  confirmOpen,
  confirmLoading,
  confirmData,
  onSelectAll,
  onSelectNewsPr,
  onBulkAction,
  onDeleteNewsPr,
  onRefresh,
  onPageChange,
  onConfirmIndex,
  onConfirmClose,
  onConfirmDataChange,
  onOpenCreateModal: _onOpenCreateModal,
  workflowStatuses,
  isEditorRole,
}: NewsPrTableProps) {
  const getStatusConfig = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.Draft;
  };

  const getPostTypeConfig = (postType: string) => {
    return postTypeConfig[postType as keyof typeof postTypeConfig] || postTypeConfig.News;
  };

  // Determine who originally created the item for display badge
  const getCreatorBadge = (item: NewsPr) => {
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
            Error Loading News & PR
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <Button onClick={onRefresh} variant="soft" color="red">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Box>
    );
  }

  return (
    <div className="relative">
      {/* Subtle loading overlay for tab switches */}
      {isTabLoading && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
          <div className="flex items-center gap-2 text-blue-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            <Text size="2" weight="medium">Loading...</Text>
          </div>
        </div>
      )}

      {/* Bulk Actions */}
      {selectedNewsPr.length > 0 && (
        <Box className="px-4 py-3 bg-blue-50 border border-blue-200 rounded-md">
          <Flex justify="between" align="center">
            <Text size="2" className="text-blue-700">
              {selectedNewsPr.length} item{selectedNewsPr.length > 1 ? 's' : ''} selected
            </Text>
            <Flex gap="2">
              <Button size="1" color="green" onClick={() => onBulkAction('publish')}>
                Publish
              </Button>
              <Button size="1" color="yellow" onClick={() => onBulkAction('unpublish')}>
                Unpublish
              </Button>
              <Button size="1" color="red" onClick={() => onBulkAction('delete')}>
                Delete
              </Button>
            </Flex>
          </Flex>
        </Box>
      )}

      {/* News & PR Table */}
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
              <Checkbox.Root
                checked={selectedNewsPr.length === newsPr.length && newsPr.length > 0}
                onCheckedChange={onSelectAll}
                disabled={newsPr.length === 0}
                className="h-4 w-4 rounded border border-gray-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <Checkbox.Indicator>
                  <Check className="h-3 w-3 text-white" />
                </Checkbox.Indicator>
              </Checkbox.Root>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">News & PR Item</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Type</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Author</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Editor</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Status</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Publish Date</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Index</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="medium" size="2" className="text-gray-600">Views</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="medium" size="2" className="text-gray-600">Actions</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {loading && !isTabLoading ? (
            <Table.Row>
              <Table.Cell colSpan={10} className="py-24">
                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                      <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                    </div>
                    <Text size="3" weight="medium" className="text-gray-900 mb-2">
                      {hasFiltersApplied ? 'Filtering News & PR...' : 'Loading News & PR...'}
                    </Text>
                    <Text size="2" className="text-gray-600">
                      {hasFiltersApplied
                        ? 'Applying your filters to find matching content'
                        : 'Fetching content from the database'
                      }
                    </Text>
                  </div>
                </div>
              </Table.Cell>
            </Table.Row>
          ) : newsPr.length === 0 ? (
            <Table.Row>
              <Table.Cell colSpan={10} className="py-24 text-center">
                <div className="flex flex-col items-center justify-center text-gray-500">
                  <FileQuestion className="h-12 w-12 mb-4 text-gray-400" />
                  <Text size="3" weight="medium" className="text-gray-900 mb-1">
                    No items found
                  </Text>
                  <Text size="2">
                    {hasFiltersApplied
                      ? "We couldn't find any items matching your filters."
                      : "There are no items created yet."}
                  </Text>
                </div>
              </Table.Cell>
            </Table.Row>
          ) : newsPr.map((item) => {
            const status = getStatusConfig(item.status);
            const postType = getPostTypeConfig(item.postType);
            const StatusIcon = status.icon;
            const PostTypeIcon = postType.icon;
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
                        ? 'Current status: Content published'
                        : workflowStatus.status === 'Admin Review Pending'
                          ? 'Current status: Admin review pending'
                          : workflowStatus.status === 'Author: Working'
                            ? 'Current status: Author working on content'
                            : workflowStatus.status === 'Editor: Working'
                              ? 'Current status: Editor working on content'
                              : workflowStatus.status === 'Author: Reworking'
                                ? 'Current status: Author reworking content'
                                : workflowStatus.status === 'Editor: Reworking'
                                  ? 'Current status: Editor reworking content'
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
                    checked={selectedNewsPr.includes(item._id)}
                    onCheckedChange={() => onSelectNewsPr(item._id)}
                    disabled={rowDisabled}
                    className="h-4 w-4 rounded border border-gray-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
                      <Text weight="medium" className="text-gray-600 truncate" title={item.title}>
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
                  <Badge variant="soft" className={postType.color}>
                    <PostTypeIcon className="h-3 w-3 mr-1" />
                    {item.postType}
                  </Badge>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="2" align="center">
                    <User className="h-4 w-4 text-gray-400" />
                    <Text size="2" className="text-gray-600">{item.author || '—'}</Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="2" align="center">
                    <User className="h-4 w-4 text-gray-400" />
                    <Text size="2" className="text-gray-600">{item.editor || item.author || '—'}</Text>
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
                    <Text size="2" className="text-gray-400">Not set</Text>
                  )}
                </Table.Cell>
                <Table.Cell>
                  <Flex align="center" gap="2">
                    <Checkbox.Root
                      checked={item.indexed ?? false}
                      onCheckedChange={(checked) => {
                        const isPublished = item.status === 'Published';
                        const canEditorToggleIndex = isEditorRole && isPublished;
                        const canToggleIndex = isAdmin || canEditorToggleIndex;
                        if (!canToggleIndex) return;
                        const next = checked === true;
                        onConfirmDataChange({ newsPr: item, nextIndexed: next });
                      }}
                      disabled={!isAdmin && !(isEditorRole && item.status === 'Published')}
                      className="relative inline-flex h-5 w-10 items-center rounded-full transition-colors bg-red-200 data-[state=checked]:bg-green-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label={(item.indexed ?? false) ? 'Indexed' : 'No Index'}
                    >
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 data-[state=checked]:translate-x-5" />
                    </Checkbox.Root>
                    <Badge variant="soft" color={(item.indexed ?? false) ? 'green' : 'red'}>
                      {(item.indexed ?? false) ? 'Indexed' : 'No Index'}
                    </Badge>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Text size="2" className="text-gray-500">
                    {item.views ? item.views.toLocaleString() : '0'}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="2">
                    <Link
                      href={`/news/${item.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center rounded-md border border-blue-200 px-2 py-1.5 text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit cursor-pointer"
                      title="View News"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <Eye className="h-3 w-3" />
                      </div>
                    </Link>
                    {!rowDisabled && (
                      <>
                        <Link
                          href={`/admin/news-pr/${item._id}/edit`}
                          className="group inline-flex items-center justify-center rounded-md border border-blue-200 px-2 py-1.5 text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit cursor-pointer"
                          title="Edit News"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                            <Pencil className="h-3 w-3" />
                          </div>
                        </Link>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteNewsPr(item._id);
                          }}
                          className="group inline-flex items-center justify-center rounded-md border border-red-200 px-2 py-1.5 text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit cursor-pointer"
                          title="Delete News"
                        >
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                            <Trash2 className="h-3 w-3" />
                          </div>
                        </button>
                      </>
                    )}
                  </Flex>
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>

      {/* Pagination */}
      {totalNewsPr > 0 && (
        <Box className="px-6 py-2 bg-gradient-to-r from-blue-50 to-gray-50 rounded-b-md">
          <Flex justify="between" align="center">
            <Text size="2" className="text-gray-700">
              Showing <Text weight="medium">{(currentPage - 1) * 10 + 1}</Text> to{' '}
              <Text weight="medium">{Math.min(currentPage * 10, totalNewsPr)}</Text> of{' '}
              <Text weight="medium">{totalNewsPr}</Text> results
              {hasFiltersApplied && (
                <span className="ml-2 text-blue-600 text-xs">
                  (filtered)
                </span>
              )}
            </Text>
            <Flex gap="2">
              <button
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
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
                    onClick={() => onPageChange(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </Flex>
          </Flex>
        </Box>
      )}

      {/* Confirm Index Toggle Modal */}
      <Dialog.Root open={confirmOpen} onOpenChange={() => !confirmLoading && onConfirmClose()}>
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
                  Are you sure you want to {confirmData.nextIndexed ? 'index' : 'no-index'} this news & PR item?
                  This action will update search engine visibility.
                </p>
              </div>

              {/* News & PR Info Section */}
              {confirmData.newsPr && (
                <div className="divide-y divide-gray-100">

                  {/* Thumbnail */}
                  <div className="p-6 bg-gray-50">
                    <Avatar.Root className="block w-full h-44 rounded-lg overflow-hidden border border-gray-200">
                      <Avatar.Image
                        className="w-full h-full object-cover"
                        src={confirmData.newsPr.featuredImage || '/api/placeholder/400/200'}
                        alt={confirmData.newsPr.title}
                      />
                      <Avatar.Fallback className="w-full h-full bg-gray-200" />
                    </Avatar.Root>
                  </div>

                  {/* News & PR Title & Tags */}
                  <div className="p-6 space-y-3">
                    <div>
                      <h4 className="text-base font-medium text-gray-900 line-clamp-2">
                        {confirmData.newsPr.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">Unique identifier: <span className="text-gray-700 font-medium">{confirmData.newsPr._id}</span></p>
                    </div>

                    {confirmData.newsPr.tags?.length ? (
                      <div className="flex flex-wrap gap-1.5">
                        {confirmData.newsPr.tags.slice(0, 4).map((t, i) => (
                          <span
                            key={i}
                            className="text-[11px] px-2 py-0.5 rounded-md border border-gray-300 bg-white text-gray-700"
                          >
                            {t}
                          </span>
                        ))}
                        {confirmData.newsPr.tags.length > 4 && (
                          <span className="text-[11px] px-2 py-0.5 rounded-md border border-gray-300 bg-white text-gray-700">
                            +{confirmData.newsPr.tags.length - 4}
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
                      <span className="truncate">{confirmData.newsPr.author}</span>
                    </div>

                    <div>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] ${confirmData.newsPr.status === 'Published'
                          ? 'bg-green-50 text-green-700 border-green-300'
                          : confirmData.newsPr.status === 'Draft'
                            ? 'bg-yellow-50 text-yellow-700 border-yellow-300'
                            : 'bg-blue-50 text-blue-700 border-blue-300'
                          }`}
                      >
                        {confirmData.newsPr.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{confirmData.newsPr.publishDate || 'Not set'}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">Views:</span>
                      <span className="font-medium">{confirmData.newsPr.views ?? 0}</span>
                    </div>
                  </div>

                  {/* Indexing Status */}
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 font-medium">Current Indexing Status</span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[12px] font-medium ${(confirmData.newsPr.indexed ?? false)
                          ? 'bg-green-50 text-green-700 border-green-300'
                          : 'bg-red-50 text-red-700 border-red-300'
                          }`}
                      >
                        {(confirmData.newsPr.indexed ?? false) ? 'Indexed' : 'No Index'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer Buttons */}
              <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
                <button
                  onClick={onConfirmClose}
                  disabled={confirmLoading}
                  className="px-4 py-2 text-sm font-medium rounded-md border border-gray-200 text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => confirmData.newsPr && onConfirmIndex(confirmData.newsPr._id, confirmData.nextIndexed)}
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
    </div>
  );
}

export default function NewsPrList({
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
}: NewsPrListProps) {
  const [newsPr, setNewsPr] = useState<NewsPr[]>([]);
  const [loading, setLoading] = useState(true);
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedNewsPr, setSelectedNewsPr] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalNewsPr, setTotalNewsPr] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasFiltersApplied, setHasFiltersApplied] = useState(false);
  const { showToast, removeToast, toasts } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [confirmData, setConfirmData] = useState<{
    newsPr: NewsPr | null;
    nextIndexed: boolean;
  }>({ newsPr: null, nextIndexed: true });
  const [activeTab, setActiveTab] = useState<'news' | 'press-release'>('news');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    totalNews: 0,
    totalPR: 0,
    newsDrafts: 0,
    prDrafts: 0
  });
  const [showPostTypeModal, setShowPostTypeModal] = useState(false);
  const { data: session } = useSession();
  const { isAdmin, role: userRole } = useRBAC();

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

  const handleTabChange = useCallback((value: string) => {
    const newTab = value as 'news' | 'press-release';
    // Only update if tab actually changed
    if (newTab !== activeTab) {
      setIsTabLoading(true);
      setActiveTab(newTab);
      // Reset page and clear selections when switching tabs
      setCurrentPage(1);
      setSelectedNewsPr([]);
      // Keep previous data visible while loading
    }
  }, [activeTab]);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    newsPrId: string;
    newsPrName: string;
  } | null>(null);
  const [bulkConfirmDialog, setBulkConfirmDialog] = useState<{
    open: boolean;
    action: 'publish' | 'unpublish' | 'delete';
    selectedCount: number;
  } | null>(null);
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

  const fetchNewsPr = useCallback(async (isTabSwitch = false) => {
    if (isTabSwitch) {
      setIsTabLoading(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      // Build query parameters from filters
      const queryParams = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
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

      // Add postType filter based on active tab
      const postType = activeTab === 'news' ? 'News' : 'Press Release';
      queryParams.append('postType', postType);

      const response = await fetch(`/api/admin/news-pr?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch news & PR');
      }
      const data: NewsPrResponse = await response.json();

      // Add lastModified field for display
      const newsPrWithLastModified = data.newsPr.map(item => ({
        ...item,
        lastModified: formatLastModified(item.updatedAt)
      }));

      setNewsPr(newsPrWithLastModified);
      setTotalNewsPr(data.pagination.total);
      setTotalPages(data.pagination.pages);
      setHasFiltersApplied(isFiltering);

      if (newsPrWithLastModified.length > 0) {
        try {
          const workflowRes = await fetch('/api/admin/posts/workflow/batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              postIds: newsPrWithLastModified.map(n => n._id),
              postType: 'news-pr'
            })
          });
          if (workflowRes.ok) {
            const workflowData = await workflowRes.json();
            if (workflowData.success && workflowData.statusMap) {
              setWorkflowStatuses(workflowData.statusMap);
            }
          }
        } catch (err) {
          console.warn('Failed to fetch workflow statuses for news & PR:', err);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news & PR');
    } finally {
      setLoading(false);
      setIsTabLoading(false);
    }
  }, [memoizedFilters, isFiltering, currentPage, activeTab]);

  // Track previous tab to detect tab switches
  const prevTabRef = useRef(activeTab);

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

  // Fetch news-pr from API when filters, page, or tab changes
  useEffect(() => {
    const isTabSwitch = prevTabRef.current !== activeTab;
    prevTabRef.current = activeTab;
    fetchNewsPr(isTabSwitch);
  }, [fetchNewsPr, activeTab]);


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

  const filteredNewsPr = useMemo(() => {
    if (!isEditorRole) return newsPr;

    return newsPr.filter(item => {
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
  }, [newsPr, workflowStatuses, isEditorRole, session?.user?.id]);

  const handleSelectAll = () => {
    if (selectedNewsPr.length === filteredNewsPr.length) {
      setSelectedNewsPr([]);
    } else {
      setSelectedNewsPr(filteredNewsPr.map(item => item._id));
    }
  };

  const handleSelectNewsPr = (newsPrId: string) => {
    if (selectedNewsPr.includes(newsPrId)) {
      setSelectedNewsPr(selectedNewsPr.filter(id => id !== newsPrId));
    } else {
      setSelectedNewsPr([...selectedNewsPr, newsPrId]);
    }
  };

  const handleBulkAction = (action: 'publish' | 'unpublish' | 'delete') => {
    if (selectedNewsPr.length === 0) return;

    // For delete action, show confirmation dialog
    if (action === 'delete') {
      setBulkConfirmDialog({
        open: true,
        action,
        selectedCount: selectedNewsPr.length
      });
      return;
    }

    // For other actions, proceed immediately
    performBulkAction(action);
  };

  const performBulkAction = async (action: 'publish' | 'unpublish' | 'delete') => {
    try {
      const response = await fetch('/api/admin/news-pr/bulk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          newsPrIds: selectedNewsPr
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to perform bulk action' }));
        throw new Error(errorData.error || 'Failed to perform bulk action');
      }

      const result = await response.json();

      // Refresh the news-pr list
      await fetchNewsPr();
      setSelectedNewsPr([]);

      // Dispatch events for cross-page refresh
      if (action === 'delete') {
        window.dispatchEvent(new CustomEvent('news-pr-refresh'));
        window.dispatchEvent(new CustomEvent('trash-refresh'));
      }

      // Show success message
      showToast(result.message || `${selectedNewsPr.length} news & PR updated successfully!`, 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to perform bulk action';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    }
  };

  const confirmBulkAction = async () => {
    if (!bulkConfirmDialog) return;

    const { action } = bulkConfirmDialog;
    await performBulkAction(action);
    setBulkConfirmDialog(null);
  };

  const handleDeleteNewsPr = (newsPrId: string) => {
    const item = newsPr.find(n => n._id === newsPrId);
    setConfirmDialog({
      open: true,
      newsPrId,
      newsPrName: item ? `${item.title} - ${item.author}` : 'this news & PR item'
    });
  };

  const confirmDelete = async () => {
    if (!confirmDialog) return;

    try {
      const response = await fetch(`/api/admin/news-pr/${confirmDialog.newsPrId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to delete news & PR item' }));
        throw new Error(errorData.error || 'Failed to delete news & PR item');
      }

      // Refresh the news-pr list
      await fetchNewsPr();
      setConfirmDialog(null);

      // Dispatch events for cross-page refresh
      window.dispatchEvent(new CustomEvent('news-pr-refresh'));
      window.dispatchEvent(new CustomEvent('trash-refresh'));

      // Show success message
      showToast(`News & PR "${confirmDialog.newsPrName}" moved to trash successfully!`, 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete news & PR item';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    }
  };

  const toggleIndex = async (newsPrId: string, nextIndexed: boolean) => {
    try {
      setConfirmLoading(true);
      const response = await fetch(`/api/admin/news-pr/${newsPrId}/index`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ indexed: nextIndexed })
      });
      if (!response.ok) throw new Error('Failed to update index status');
      await fetchNewsPr();
      setConfirmOpen(false);
      showToast(`Index status updated successfully!`, 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update index status';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setConfirmLoading(false);
    }
  };

  const handleConfirmDataChange = (data: { newsPr: NewsPr | null; nextIndexed: boolean }) => {
    setConfirmData(data);
    setConfirmOpen(true);
  };

  // Tab counts (derived from stats endpoint to avoid extra queries)
  const [newsCount, setNewsCount] = useState(0);
  const [prCount, setPrCount] = useState(0);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/news-pr/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch news & PR stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch news & PR stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        const parsed = Number(rawValue);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      const totalNews = getValue('totalNews');
      const totalPR = getValue('totalPR');

      setStatusStats({
        total: getValue('totalContent'),
        totalNews,
        totalPR,
        newsDrafts: getValue('newsInDrafts'),
        prDrafts: getValue('prInDrafts')
      });

      // Also keep tab badges in sync with stats
      setNewsCount(totalNews);
      setPrCount(totalPR);
    } catch (err) {
      console.error('Failed to fetch news & PR stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatusCounts();
  }, [fetchStatusCounts]);



  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <FileText className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading News & PR
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <Button onClick={() => fetchNewsPr(false)} variant="soft" color="red">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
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
      key: 'totalNews',
      label: 'Total News',
      value: statusStats.totalNews,
      icon: Newspaper,
      iconBg: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
      borderColor: 'bg-cyan-500',
      showLoader: true
    },
    {
      key: 'totalPR',
      label: 'Total PR',
      value: statusStats.totalPR,
      icon: Megaphone,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    },
    {
      key: 'newsDrafts',
      label: 'News Drafts',
      value: statusStats.newsDrafts,
      icon: Pencil,
      iconBg: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'bg-yellow-500',
      showLoader: true
    },
    {
      key: 'prDrafts',
      label: 'PR Drafts',
      value: statusStats.prDrafts,
      icon: Clock,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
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
                  Manage <span className="text-blue-600">News & PR</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Monitor every article, press release, status, and publication timeline from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalNewsPr.toLocaleString()}
              </Badge>
              <button
                onClick={() => setShowPostTypeModal(true)}
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Create Content</span>
              </button>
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
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  {/* Left border - 2/3 height, centered */}
                  <div
                    className={`absolute left-0 top-1/2 -translate-y-1/2 ${card.borderColor}`}
                    style={{
                      width: '2px',
                      height: '66.67%',
                      borderRadius: '0 2px 2px 0',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{card.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                    </div>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-sm ${card.iconBg} ${card.iconColor} shadow-sm transition-colors group-hover:scale-105 border border-gray-200 p-1`}>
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

      {/* Tabs and Content */}
      <Tabs.Root value={activeTab} onValueChange={handleTabChange} className="w-full">
        <div className="p-6 bg-white">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            {/* Search & Filters with Integrated Tabs */}
            <div className="px-5 py-4 border-b border-gray-100">
              <div className="space-y-4">
                {/* Tabs styled like Create Content button */}
                <div className="flex items-center gap-3 flex-wrap">
                  <Tabs.List
                    className="inline-flex items-center gap-2"
                    aria-label="News & PR content types"
                  >
                    <Tabs.Trigger
                      value="news"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'news' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'news' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Newspaper className="h-3.5 w-3.5" />
                      </div>
                      <span>News</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'news' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {newsCount}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="press-release"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'press-release' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'press-release' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Megaphone className="h-3.5 w-3.5" />
                      </div>
                      <span>Press Releases</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'press-release' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {prCount}
                        </span>
                      )}
                    </Tabs.Trigger>
                  </Tabs.List>
                </div>

                {/* Search and Filter Controls */}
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
                          { value: "All", label: "All Status" },
                          { value: "Published", label: "Published" },
                          { value: "Draft", label: "Draft" },
                          { value: "Scheduled", label: "Scheduled" },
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
                        { value: "All Time", label: "All Time" },
                        { value: "Today", label: "Today" },
                        { value: "This Week", label: "This Week" },
                        { value: "This Month", label: "This Month" },
                        { value: "Last 3 Months", label: "Last 3 Months" },
                      ]}
                      className="min-w-[140px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Table Content */}
            <div className="px-5 py-5">
              {/* News Tab Content */}
              <Tabs.Content
                value="news"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <NewsPrTable
                  newsPr={filteredNewsPr}
                  loading={loading}
                  error={error}
                  selectedNewsPr={selectedNewsPr}
                  totalNewsPr={totalNewsPr}
                  totalPages={totalPages}
                  currentPage={currentPage}
                  hasFiltersApplied={hasFiltersApplied}
                  isAdmin={isAdmin()}
                  confirmOpen={confirmOpen}
                  confirmLoading={confirmLoading}
                  confirmData={confirmData}
                  onSelectAll={handleSelectAll}
                  onSelectNewsPr={handleSelectNewsPr}
                  onBulkAction={handleBulkAction}
                  onDeleteNewsPr={handleDeleteNewsPr}
                  onRefresh={() => {
                    setIsTabLoading(false);
                    fetchNewsPr(false);
                  }}
                  onPageChange={setCurrentPage}
                  onConfirmIndex={toggleIndex}
                  onConfirmClose={() => setConfirmOpen(false)}
                  onConfirmDataChange={handleConfirmDataChange}
                  onOpenCreateModal={() => setShowPostTypeModal(true)}
                  workflowStatuses={workflowStatuses}
                  isEditorRole={isEditorRole}
                />
              </Tabs.Content>

              {/* Press Release Tab Content */}
              <Tabs.Content
                value="press-release"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <NewsPrTable
                  newsPr={filteredNewsPr}
                  loading={loading}
                  isTabLoading={isTabLoading}
                  error={error}
                  selectedNewsPr={selectedNewsPr}
                  totalNewsPr={totalNewsPr}
                  totalPages={totalPages}
                  currentPage={currentPage}
                  hasFiltersApplied={hasFiltersApplied}
                  isAdmin={isAdmin()}
                  confirmOpen={confirmOpen}
                  confirmLoading={confirmLoading}
                  confirmData={confirmData}
                  onSelectAll={handleSelectAll}
                  onSelectNewsPr={handleSelectNewsPr}
                  onBulkAction={handleBulkAction}
                  onDeleteNewsPr={handleDeleteNewsPr}
                  onRefresh={() => {
                    setIsTabLoading(false);
                    fetchNewsPr(false);
                  }}
                  onPageChange={setCurrentPage}
                  onConfirmIndex={toggleIndex}
                  onConfirmClose={() => setConfirmOpen(false)}
                  onConfirmDataChange={handleConfirmDataChange}
                  onOpenCreateModal={() => setShowPostTypeModal(true)}
                  workflowStatuses={workflowStatuses}
                  isEditorRole={isEditorRole}
                />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>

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
          description={`Are you sure you want to move "${confirmDialog.newsPrName}" to trash? This news & PR item will be hidden from the public but can be restored later from the trash.`}
          variant="warning"
          confirmText="Yes, Move to Trash"
          onConfirm={confirmDelete}
        />
      )}

      {/* Bulk Confirmation Dialog */}
      {bulkConfirmDialog && (
        <ConfirmDialog
          open={bulkConfirmDialog.open}
          onOpenChange={(open) => {
            if (!open) {
              setBulkConfirmDialog(null);
            } else {
              setBulkConfirmDialog({ ...bulkConfirmDialog, open: true });
            }
          }}
          title="Bulk Action Confirmation"
          description={`Are you sure you want to ${bulkConfirmDialog.action === 'delete' ? 'move' : bulkConfirmDialog.action} ${bulkConfirmDialog.selectedCount} news & PR item${bulkConfirmDialog.selectedCount > 1 ? 's' : ''} ${bulkConfirmDialog.action === 'delete' ? 'to trash? These items will be hidden from the public but can be restored later from the trash.' : '?'}`}
          variant={bulkConfirmDialog.action === 'delete' ? 'warning' : 'info'}
          confirmText={`Yes, ${bulkConfirmDialog.action === 'delete' ? 'Move to Trash' : bulkConfirmDialog.action.charAt(0).toUpperCase() + bulkConfirmDialog.action.slice(1)}`}
          onConfirm={confirmBulkAction}
        />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Post Type Selection Modal */}
      <PostTypeSelectionModal
        isOpen={showPostTypeModal}
        onClose={() => setShowPostTypeModal(false)}
      />
    </Box>
  );
}