"use client"
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { Calendar, CheckCircle, ChevronLeft, ChevronRight, Loader2, Pencil, Star, Trash2, User, XCircle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface Testimonial {
  _id: string;
  clientName: string;
  clientDesignation: string;
  clientCompany: string;
  clientCompanyLogo: string;
  rating: number;
  platformLogo?: string;
  review: string;
  projectLink?: string;
  avatar?: string;
  isActive: boolean;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ResponseShape {
  testimonials: Testimonial[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

interface TestimonialFilters {
  search: string;
  status: 'all' | 'active' | 'inactive';
}

export default function TestimonialList({ filters }: { filters: TestimonialFilters }) {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [deleting, setDeleting] = useState<string[]>([]);
  const [togglingFeatured, setTogglingFeatured] = useState<string[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    testimonialId: string;
    testimonialName: string;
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
      const res = await fetch(`/api/admin/testimonials?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load testimonials');
      const data: ResponseShape = await res.json();
      setItems(data.testimonials);
      setPages(data.pagination.pages);
      setTotal(data.pagination.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load testimonials');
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
    const testimonial = items.find(t => t._id === id);
    setConfirmDialog({
      open: true,
      testimonialId: id,
      testimonialName: testimonial ? `${testimonial.clientName} - ${testimonial.clientCompany}` : 'this testimonial'
    });
  };

  const confirmDelete = async () => {
    if (!confirmDialog) return;
    const id = confirmDialog.testimonialId;
    setDeleting(prev => [...prev, id]);
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' });
      if (res.ok) {
        // Refresh this list
        await fetchItems();
        // Dispatch events for cross-page refresh
        window.dispatchEvent(new CustomEvent('testimonial-refresh'));
        window.dispatchEvent(new CustomEvent('trash-refresh'));
        setConfirmDialog(null);

        // Show success message
        showToast(`Testimonial "${confirmDialog.testimonialName}" moved to trash successfully!`, 'success');
      } else {
        const errorData = await res.json().catch(() => ({ error: 'Failed to delete testimonial' }));
        throw new Error(errorData.error || 'Failed to delete testimonial');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete testimonial';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setDeleting(prev => prev.filter(d => d !== id));
    }
  };

  const handleToggleFeatured = async (id: string, currentFeatured: boolean) => {
    setTogglingFeatured(prev => [...prev, id]);
    try {
      const res = await fetch(`/api/admin/testimonials/${id}/featured`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFeatured: !currentFeatured })
      });
      
      if (res.ok) {
        await fetchItems();
        window.dispatchEvent(new CustomEvent('testimonial-refresh'));
        showToast(
          `Testimonial ${!currentFeatured ? 'set as' : 'removed from'} featured successfully!`,
          'success'
        );
      } else {
        const errorData = await res.json().catch(() => ({ error: 'Failed to update featured status' }));
        throw new Error(errorData.error || 'Failed to update featured status');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update featured status';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setTogglingFeatured(prev => prev.filter(d => d !== id));
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, idx) => (
          <Star key={`full-${idx}`} className="text-yellow-400 w-4 h-4 fill-current" />
        ))}
        {hasHalfStar && (
          <Star className="text-yellow-400 w-4 h-4 fill-current opacity-50" />
        )}
        {[...Array(emptyStars)].map((_, idx) => (
          <Star key={`empty-${idx}`} className="text-gray-300 w-4 h-4" />
        ))}
        <span className="ml-1 text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
      </div>
    );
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
              Loading Testimonials...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching testimonials from the database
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
            <Star className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Testimonials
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
            <Table.Cell colSpan={8} className="text-center py-12">
              {memoFilters.search || memoFilters.status !== 'all' ? (
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                    <Star className="h-6 w-6 text-blue-600" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Testimonials Match Your Filters
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Try adjusting your search terms or filters to find what you&apos;re looking for.
                  </Text>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center gap-3">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <Star className="h-6 w-6 text-gray-400" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Testimonials Created Yet
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Get started by creating your first testimonial to showcase client feedback.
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
              <Text weight="bold" size="2" className="text-gray-900">Client</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Company</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Review</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Rating</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Platform</Text>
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
          {items.map((testimonial) => {
            const dateInfo = formatDate(testimonial.createdAt);

            return (
              <Table.Row key={testimonial._id} className="hover:bg-gray-50">
                <Table.Cell>
                  <Flex gap="3" align="center">
                    <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                      <User className="h-5 w-5" />
                    </div>
                    <Box className="min-w-0 flex-1">
                      <Text weight="medium" className="text-gray-900 block truncate">
                        {testimonial.clientName}
                      </Text>
                      <Text size="1" color="gray" className="truncate mt-1">
                        {testimonial.clientDesignation}
                      </Text>
                    </Box>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Text size="2" className="text-gray-700 truncate">
                    {testimonial.clientCompany}
                  </Text>
                </Table.Cell>
                <Table.Cell>
                  <Box className="max-w-xs">
                    <Text size="2" className="text-gray-700 line-clamp-2">
                      {testimonial.review}
                    </Text>
                  </Box>
                </Table.Cell>
                <Table.Cell>
                  {renderStars(testimonial.rating)}
                </Table.Cell>
                <Table.Cell>
                  {testimonial.platformLogo ? (
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-6 relative">
                        <Image
                          src={testimonial.platformLogo}
                          alt="Platform"
                          width={48}
                          height={24}
                          className="w-full h-full object-contain"
                          unoptimized
                        />
                      </div>
                    </div>
                  ) : (
                    <Text size="2" color="gray">—</Text>
                  )}
                </Table.Cell>
                <Table.Cell>
                  <Badge
                    variant="soft"
                    color={testimonial.isActive ? 'green' : 'gray'}
                    size="2"
                  >
                    {testimonial.isActive ? (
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
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFeatured(testimonial._id, testimonial.isFeatured || false);
                    }}
                    disabled={togglingFeatured.includes(testimonial._id)}
                    className={`group inline-flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      testimonial.isFeatured
                        ? 'border-yellow-200 text-yellow-700 hover:bg-yellow-50'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                    title={testimonial.isFeatured ? 'Remove from featured' : 'Set as featured'}
                  >
                    <div className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                      testimonial.isFeatured
                        ? 'bg-yellow-50 text-yellow-600 group-hover:bg-yellow-100'
                        : 'bg-gray-50 text-gray-600 group-hover:bg-gray-100'
                    }`}>
                      {togglingFeatured.includes(testimonial._id) ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Sparkles className={`h-3 w-3 ${testimonial.isFeatured ? 'fill-current' : ''}`} />
                      )}
                    </div>
                    <span>{testimonial.isFeatured ? 'Featured' : 'Set Featured'}</span>
                  </button>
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
                      href={`/admin/testimonials/${testimonial._id}/edit`}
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
                        handleDelete(testimonial._id);
                      }}
                      disabled={deleting.includes(testimonial._id)}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                        {deleting.includes(testimonial._id) ? (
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
          title="Delete Testimonial"
          description={`Are you sure you want to delete "${confirmDialog.testimonialName}"? This will move it to trash and it can be restored later.`}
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


