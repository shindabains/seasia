"use client"
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { Calendar, CheckCircle, ChevronLeft, ChevronRight, Loader2, Pencil, Tag, Trash2, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CategoryFilters } from './CategoryFilters';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  type?: 'news' | 'blogs' | 'thought & leadership';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ResponseShape {
  categories: Category[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

interface CategoryListProps {
  filters: CategoryFilters;
  onRefresh?: () => void;
}

export default function CategoryList({ filters, onRefresh }: CategoryListProps) {
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [deleting, setDeleting] = useState<string[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    categoryId: string;
    categoryName: string;
  } | null>(null);
  const { showToast, removeToast, toasts } = useToast();

  const memoFilters = useMemo(() => filters, [filters]);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const limit = '50';
      const params = new URLSearchParams({ page: String(page), limit });
      if (memoFilters.search) params.append('search', memoFilters.search);
      if (memoFilters.status !== 'all') params.append('status', memoFilters.status);
      if (memoFilters.type !== 'all') params.append('type', memoFilters.type);
      const res = await fetch(`/api/admin/categories?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load categories');
      const data: ResponseShape = await res.json();
      setItems(data.categories);
      setPages(data.pagination.pages);
      setTotal(data.pagination.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  }, [memoFilters, page]);

  useEffect(() => {
    setPage(1); // Reset to first page when filters change
  }, [memoFilters]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleDelete = async (id: string) => {
    const category = items.find(c => c._id === id);
    setConfirmDialog({
      open: true,
      categoryId: id,
      categoryName: category?.name || 'this category'
    });
  };

  const confirmDelete = async () => {
    if (!confirmDialog) return;
    const id = confirmDialog.categoryId;
    setDeleting(prev => [...prev, id]);
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' });
      if (res.ok) {
        // Refresh this list
        await fetchItems();
        // Trigger parent refresh (for stats and grouped view)
        if (onRefresh) {
          onRefresh();
        }
        // Dispatch events for cross-page refresh
        window.dispatchEvent(new CustomEvent('category-refresh'));
        window.dispatchEvent(new CustomEvent('trash-refresh'));
        setConfirmDialog(null);

        // Show success message
        showToast(`Category "${confirmDialog.categoryName}" moved to trash successfully!`, 'success');
      } else {
        const errorData = await res.json().catch(() => ({ error: 'Failed to delete category' }));
        throw new Error(errorData.error || 'Failed to delete category');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete category';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setDeleting(prev => prev.filter(d => d !== id));
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const getTypeBadgeColor = (type?: string): 'blue' | 'purple' | 'indigo' | 'gray' => {
    switch (type) {
      case 'blogs':
        return 'purple';
      case 'news':
        return 'blue';
      case 'thought & leadership':
        return 'indigo';
      default:
        return 'gray';
    }
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              Loading Categories...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching categories from the database
            </Text>
          </div>
        </div>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Tag className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Categories
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
        </div>
      </Box>
    );
  }

  if (items.length === 0) {
    return (
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.Cell colSpan={6} className="text-center py-12">
              {memoFilters.search || memoFilters.status !== 'all' ? (
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                    <Tag className="h-6 w-6 text-blue-600" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Categories Match Your Filters
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Try adjusting your search terms or filters to find what you&apos;re looking for.
                  </Text>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center gap-3">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <Tag className="h-6 w-6 text-gray-400" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Categories Created Yet
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Get started by creating your first category to organize your content.
                  </Text>
                </div>
              )}
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    );
  }

  return (
    <div className="space-y-4">
      {/* Table */}
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
              <Text weight="bold" size="2" className="text-gray-900">Category Name</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Type</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Description</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Status</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Created</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-900">Actions</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {items.map((category) => {
            const dateInfo = formatDate(category.createdAt);

            return (
              <Table.Row key={category._id} className="hover:bg-gray-50">
                <Table.Cell>
                  <Flex gap="3" align="center">
                    <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                      <Tag className="h-5 w-5" />
                    </div>
                    <Box className="min-w-0 flex-1">
                      <Text weight="medium" className="text-gray-900 block truncate">
                        {category.name}
                      </Text>
                      <Text size="1" color="gray" className="truncate mt-1">
                        /{category.slug}
                      </Text>
                    </Box>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  {category.type ? (
                    <Badge variant="soft" color={getTypeBadgeColor(category.type)} size="2">
                      {category.type === 'thought & leadership' ? 'Thought & Leadership' : category.type.charAt(0).toUpperCase() + category.type.slice(1)}
                    </Badge>
                  ) : (
                    <Text size="2" color="gray">—</Text>
                  )}
                </Table.Cell>
                <Table.Cell>
                  <Box className="max-w-xs">
                    {category.description ? (
                      <Text size="2" className="text-gray-700 line-clamp-2">
                        {category.description}
                      </Text>
                    ) : (
                      <Text size="2" color="gray">—</Text>
                    )}
                  </Box>
                </Table.Cell>
                <Table.Cell>
                  <Badge
                    variant="soft"
                    color={category.isActive ? 'green' : 'gray'}
                    size="2"
                  >
                    {category.isActive ? (
                      <>
                        <CheckCircle className="h-3 w-3 inline mr-1" />
                        Active
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3 inline mr-1" />
                        Inactive
                      </>
                    )}
                  </Badge>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="1" align="center">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <Text size="2">{dateInfo.date}</Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="2">
                    <Link
                      href={`/admin/categories/${category._id}/edit`}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <Pencil className="h-3 w-3" />
                      </div>
                      <span>Edit</span>
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(category._id);
                      }}
                      disabled={deleting.includes(category._id)}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                        {deleting.includes(category._id) ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Trash2 className="h-3 w-3" />
                        )}
                      </div>
                      <span>Delete</span>
                    </button>
                  </Flex>
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>

      {/* Pagination */}
      {total > 0 && (
        <Box className="px-6 py-4 bg-gray-50 rounded-md">
          <Flex justify="between" align="center">
            <Text size="2" className="text-gray-700">
              Showing <Text weight="medium">{(page - 1) * 50 + 1}</Text> to{' '}
              <Text weight="medium">{Math.min(page * 50, total)}</Text> of{' '}
              <Text weight="medium">{total}</Text> results
            </Text>
            <Flex gap="2">
              <button
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              {Array.from({ length: Math.min(5, pages) }, (_, i) => {
                let pageNum;
                if (pages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= pages - 2) {
                  pageNum = pages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    className={`inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm font-semibold shadow-sm transition-all duration-200 min-w-[36px] ${page === pageNum
                      ? 'border-blue-300 bg-blue-100 text-blue-800 shadow'
                      : 'border-blue-200 bg-white text-blue-700 hover:bg-blue-50 hover:shadow'
                      }`}
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={page === pages}
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </Flex>
          </Flex>
        </Box>
      )}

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
          title="Delete Category"
          description={`Are you sure you want to delete "${confirmDialog.categoryName}"? This will move it to trash and it can be restored later.`}
          variant="warning"
          confirmText="Yes, Delete"
          onConfirm={confirmDelete}
          loading={deleting.length > 0}
        />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
