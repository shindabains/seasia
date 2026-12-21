"use client"
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { Calendar, CheckCircle, Loader2, Pencil, Trash2, XCircle, Globe } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { Platform } from '@/lib/db/models';
import PlatformModal from './PlatformModal';

interface ResponseShape {
  success: boolean;
  platforms: Platform[];
}

interface PlatformListProps {
  onRefresh?: () => void;
}

export default function PlatformList({ onRefresh }: PlatformListProps) {
  const [items, setItems] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [_page, _setPage] = useState(1);
  const [_pages, setPages] = useState(0);
  const [_total, setTotal] = useState(0);
  const [deleting, setDeleting] = useState<string[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    platformId: string;
    platformName: string;
  } | null>(null);
  const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null);
  const [platformModalOpen, setPlatformModalOpen] = useState(false);
  const { showToast, removeToast, toasts } = useToast();

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/platforms');
      if (!res.ok) throw new Error('Failed to load platforms');
      const data: ResponseShape = await res.json();
      if (data.success) {
        setItems(data.platforms);
        setTotal(data.platforms.length);
        setPages(1);
      } else {
        throw new Error('Failed to load platforms');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load platforms');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Listen for platform updates
  useEffect(() => {
    const handleRefresh = () => {
      fetchItems();
      if (onRefresh) {
        onRefresh();
      }
    };

    window.addEventListener('platformsUpdated', handleRefresh);

    return () => {
      window.removeEventListener('platformsUpdated', handleRefresh);
    };
  }, [fetchItems, onRefresh]);

  const handleDelete = async (id: string) => {
    const platform = items.find(p => p._id === id);
    setConfirmDialog({
      open: true,
      platformId: id,
      platformName: platform?.name || 'this platform'
    });
  };

  const confirmDelete = async () => {
    if (!confirmDialog) return;
    const id = confirmDialog.platformId;
    setDeleting(prev => [...prev, id]);
    try {
      const res = await fetch(`/api/admin/platforms/${id}`, { method: 'DELETE' });
      if (res.ok) {
        // Refresh this list
        await fetchItems();
        // Trigger parent refresh
        if (onRefresh) {
          onRefresh();
        }
        // Dispatch events for cross-page refresh
        window.dispatchEvent(new CustomEvent('platformsUpdated'));
        setConfirmDialog(null);

        // Show success message
        showToast(`Platform "${confirmDialog.platformName}" deleted successfully!`, 'success');
      } else {
        const errorData = await res.json().catch(() => ({ error: 'Failed to delete platform' }));
        throw new Error(errorData.error || 'Failed to delete platform');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete platform';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setDeleting(prev => prev.filter(d => d !== id));
    }
  };

  const handleEdit = (platform: Platform) => {
    setEditingPlatform(platform);
    setPlatformModalOpen(true);
  };

  const formatDate = (dateString: string | Date) => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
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
              Loading Platforms...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching platforms from the database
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
            <Globe className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Platforms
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
            <Table.Cell colSpan={5} className="text-center py-12">
              <div className="flex flex-col justify-center items-center gap-3">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                  <Globe className="h-6 w-6 text-gray-400" />
                </div>
                <Text size="3" weight="medium" className="text-gray-900 mb-2">
                  No Platforms Created Yet
                </Text>
                <Text size="2" className="text-gray-600 mb-6">
                  Get started by creating your first platform to organize testimonials.
                </Text>
              </div>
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
              <Text weight="bold" size="2" className="text-gray-900">Platform</Text>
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
          {items.map((platform) => {
            const dateInfo = formatDate(platform.createdAt);

            return (
              <Table.Row key={String(platform._id || '')} className="hover:bg-gray-50">
                <Table.Cell>
                  <Flex gap="3" align="center">
                    <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-indigo-100 relative overflow-hidden">
                      {platform.logo ? (
                        <Image
                          src={platform.logo}
                          alt={platform.name}
                          width={40}
                          height={40}
                          className="w-full h-full object-contain"
                          unoptimized
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const fallback = target.parentElement?.querySelector('.platform-fallback');
                            if (fallback) {
                              (fallback as HTMLElement).style.display = 'flex';
                            }
                          }}
                        />
                      ) : null}
                      <div className="platform-fallback hidden items-center justify-center w-full h-full">
                        <Globe className="h-5 w-5" />
                      </div>
                    </div>
                    <Box className="min-w-0 flex-1">
                      <Text weight="medium" className="text-gray-900 block truncate">
                        {platform.name}
                      </Text>
                    </Box>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Box className="max-w-xs">
                    {platform.description ? (
                      <Text size="2" className="text-gray-700 line-clamp-2">
                        {platform.description}
                      </Text>
                    ) : (
                      <Text size="2" color="gray">—</Text>
                    )}
                  </Box>
                </Table.Cell>
                <Table.Cell>
                  <Badge
                    variant="soft"
                    color={platform.isActive ? 'green' : 'gray'}
                    size="2"
                  >
                    {platform.isActive ? (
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
                    <button
                      onClick={() => handleEdit(platform)}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <Pencil className="h-3 w-3" />
                      </div>
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(String(platform._id || ''))}
                      disabled={deleting.includes(String(platform._id || ''))}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                        {deleting.includes(String(platform._id || '')) ? (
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

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={confirmDialog?.open || false}
        onOpenChange={(open) => {
          if (!open) setConfirmDialog(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Platform"
        description={`Are you sure you want to delete "${confirmDialog?.platformName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />

      {/* Platform Modal */}
      <PlatformModal
        isOpen={platformModalOpen}
        onClose={() => {
          setPlatformModalOpen(false);
          setEditingPlatform(null);
        }}
        onSuccess={() => {
          fetchItems();
          setPlatformModalOpen(false);
          setEditingPlatform(null);
          // Dispatch custom event to notify other components
          window.dispatchEvent(new CustomEvent('platformsUpdated'));
          if (onRefresh) {
            onRefresh();
          }
        }}
        editingPlatform={editingPlatform}
      />

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

