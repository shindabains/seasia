"use client"
import { Badge, Box, Button, Flex, Table, Text } from '@radix-ui/themes';
import { ArrowRight, Calendar, CheckCircle, ChevronLeft, ChevronRight, ExternalLink, Loader2, Pencil, Plus, Trash2, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { RedirectFilters } from './RedirectFilters';

interface RedirectItem {
  _id: string
  sourceUrl?: string
  destinationUrl?: string
  type: 301 | 302
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface ResponseShape {
  redirects: RedirectItem[]
  pagination: { page: number; limit: number; total: number; pages: number }
}

interface RedirectListProps {
  filters: RedirectFilters;
  onRefresh?: () => void;
}

export default function RedirectList({ filters, onRefresh }: RedirectListProps) {
  const [items, setItems] = useState<RedirectItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(0)
  const [total, setTotal] = useState(0)

  const memoFilters = useMemo(() => filters, [filters])

  const fetchItems = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({ page: String(page), limit: '10' })
      if (memoFilters.search) params.append('search', memoFilters.search)
      if (memoFilters.status !== 'all') params.append('status', memoFilters.status)
      if (memoFilters.redirectType && memoFilters.redirectType !== 'all') {
        params.append('redirectType', memoFilters.redirectType)
      }
      const res = await fetch(`/api/admin/redirects?${params.toString()}`)
      if (!res.ok) throw new Error('Failed to load redirections')
      const data: ResponseShape = await res.json()
      setItems(data.redirects)
      setPages(data.pagination.pages)
      setTotal(data.pagination.total)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load redirections')
    } finally {
      setLoading(false)
    }
  }, [memoFilters, page])

  useEffect(() => {
    setPage(1); // Reset to first page when filters change
  }, [memoFilters]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this redirection?')) return
    const res = await fetch(`/api/admin/redirects/${id}`, { method: 'DELETE' })
    if (res.ok) {
      await fetchItems()
      if (onRefresh) {
        onRefresh();
      }
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMs = now.getTime() - date.getTime()
    const diffInHours = diffInMs / (1000 * 60 * 60)
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24)

    if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hour${Math.floor(diffInHours) > 1 ? 's' : ''} ago`
    } else if (diffInDays < 7) {
      return `${Math.floor(diffInDays)} day${Math.floor(diffInDays) > 1 ? 's' : ''} ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              Loading Redirects...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching redirect data from the database
            </Text>
          </div>
        </div>
      </Box>
    )
  }

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <XCircle className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Redirects
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <Button onClick={fetchItems} variant="soft" color="red">
            Try Again
          </Button>
        </div>
      </Box>
    )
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
                    <ArrowRight className="h-6 w-6 text-blue-600" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Redirects Match Your Filters
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Try adjusting your search terms or filters to find what you&apos;re looking for.
                  </Text>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center gap-3">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Redirects Created Yet
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Get started by creating your first redirect rule to manage URL routing.
                  </Text>
                  <Link
                    href="/admin/redirects/new"
                    className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Plus className="h-3.5 w-3.5" />
                    </div>
                    <span>Create Redirect</span>
                  </Link>
                </div>
              )}
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    )
  }

  return (
    <div className="space-y-4">
      {/* Table */}
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
              <Text weight="bold" size="2" className="text-gray-900">Source URL</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Destination URL</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Type</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Status</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Updated</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-900">Actions</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {items.map((item) => (
            <Table.Row key={item._id} className="hover:bg-gray-50">
              <Table.Cell>
                <Flex gap="2" align="center">
                  <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                  <Text size="2" className="text-gray-900 truncate font-mono max-w-xs">
                    {item.sourceUrl || '—'}
                  </Text>
                </Flex>
              </Table.Cell>
              <Table.Cell>
                {item.destinationUrl ? (
                  <Text size="2" className="text-gray-700 truncate font-mono max-w-xs">
                    {item.destinationUrl}
                  </Text>
                ) : (
                  <Text size="2" color="gray">—</Text>
                )}
              </Table.Cell>
              <Table.Cell>
                <Badge variant="soft" color="blue" size="2">
                  {item.type}
                </Badge>
              </Table.Cell>
              <Table.Cell>
                <Badge
                  variant="soft"
                  color={item.isActive ? 'green' : 'gray'}
                  size="2"
                >
                  {item.isActive ? (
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
                  <Text size="2">{formatDate(item.updatedAt)}</Text>
                </Flex>
              </Table.Cell>
              <Table.Cell>
                <Flex gap="2">
                  {item.destinationUrl && (
                    <a
                      href={item.destinationUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <ExternalLink className="h-3 w-3" />
                      </div>
                      <span>Open</span>
                    </a>
                  )}
                  <Link
                    href={`/admin/redirects/${item._id}/edit`}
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
                      handleDelete(item._id);
                    }}
                    className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                      <Trash2 className="h-3 w-3" />
                    </div>
                    <span>Delete</span>
                  </button>
                </Flex>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      {/* Pagination */}
      {pages > 1 && (
        <Box className="px-6 py-4 bg-gray-50 rounded-md">
          <Flex justify="between" align="center">
            <Text size="2" className="text-gray-700">
              Showing <Text weight="medium">{(page - 1) * 10 + 1}</Text> to{' '}
              <Text weight="medium">{Math.min(page * 10, total)}</Text> of{' '}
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
    </div>
  )
}


