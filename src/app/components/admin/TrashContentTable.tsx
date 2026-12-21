"use client"
import * as Avatar from '@radix-ui/react-avatar';
import * as Checkbox from '@radix-ui/react-checkbox';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { Calendar, Check, ChevronLeft, ChevronRight, FileText, Image as ImageIcon, Loader2, RotateCcw, Tag as TagIcon, Trash2, User } from 'lucide-react';
import { useEffect, useState } from 'react';

interface DeletedItem {
  _id: string;
  title: string;
  slug?: string;
  author?: string;
  /**
   * Editor (logged-in user) who last edited the item before it was deleted.
   * Optional for backwards compatibility.
   */
  editor?: string;
  itemType: 'Blog' | 'News-PR' | 'News & PR' | 'Thought Leadership' | 'FAQ' | 'Testimonial' | 'Category';
  deletedAt: string;
  deletedBy?: string;
  featuredImage?: string;
  tags?: string[];
  postType?: string;
}

interface TrashContentTableProps {
  title: string;
  items: DeletedItem[];
  loading?: boolean;
  onRestore?: (itemId: string, itemType?: string) => Promise<void>;
  onPermanentDelete?: (itemId: string, itemType?: string) => Promise<void>;
  onBulkRestore?: (itemIds: string[], itemType: string) => Promise<void>;
  onBulkDelete?: (itemIds: string[], itemType: string) => Promise<void>;
  restoring?: string[];
  deleting?: string[];
  isAdmin?: boolean;
}

const itemTypeConfig = {
  'Blog': { color: 'bg-blue-100 text-blue-800', icon: FileText },
  'News-PR': { color: 'bg-purple-100 text-purple-800', icon: FileText },
  'News & PR': { color: 'bg-purple-100 text-purple-800', icon: FileText },
  'Thought Leadership': { color: 'bg-indigo-100 text-indigo-800', icon: FileText },
  'FAQ': { color: 'bg-yellow-100 text-yellow-800', icon: FileText },
  'Testimonial': { color: 'bg-green-100 text-green-800', icon: User },
  'Category': { color: 'bg-orange-100 text-orange-800', icon: TagIcon }
};

export default function TrashContentTable({
  title,
  items,
  loading = false,
  onRestore,
  onPermanentDelete,
  onBulkRestore,
  onBulkDelete,
  restoring = [],
  deleting = [],
  isAdmin = false
}: TrashContentTableProps) {
  const [page, setPage] = useState(1);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const itemsPerPage = 10;

  // Calculate pagination
  const total = items.length;
  const pages = Math.ceil(total / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedItems = items.slice(startIndex, endIndex);

  // Reset to page 1 when items change
  useEffect(() => {
    setPage(1);
    setSelectedItems(new Set()); // Clear selection when items change
  }, [items.length]);

  // Get item type from first item (all items in a table should be same type)
  const itemType = items.length > 0 ? items[0].itemType : 'Category';

  // Select all on current page
  const allSelectedOnPage = paginatedItems.length > 0 && paginatedItems.every(item => selectedItems.has(item._id));

  const handleSelectAll = () => {
    if (allSelectedOnPage) {
      // Deselect all on current page
      const newSelected = new Set(selectedItems);
      paginatedItems.forEach(item => newSelected.delete(item._id));
      setSelectedItems(newSelected);
    } else {
      // Select all on current page
      const newSelected = new Set(selectedItems);
      paginatedItems.forEach(item => newSelected.add(item._id));
      setSelectedItems(newSelected);
    }
  };

  const handleSelectItem = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const handleBulkRestore = async () => {
    if (selectedItems.size === 0) return;
    if (onBulkRestore) {
      await onBulkRestore(Array.from(selectedItems), itemType);
      setSelectedItems(new Set());
    }
  };

  const handleBulkDelete = async () => {
    if (selectedItems.size === 0) return;
    if (onBulkDelete) {
      await onBulkDelete(Array.from(selectedItems), itemType);
      setSelectedItems(new Set());
    }
  };

  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  const formatDeletedDate = (dateString: string): string => {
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
      return formatDate(dateString);
    }
  };

  const truncateTitle = (title: string, wordLimit = 5): string => {
    if (!title) return '';
    const words = title.trim().split(/\s+/);
    if (words.length <= wordLimit) return title;
    return `${words.slice(0, wordLimit).join(' ')}…`;
  };

  const getItemTypeConfig = (type: string) => {
    return itemTypeConfig[type as keyof typeof itemTypeConfig] || itemTypeConfig['Blog'];
  };

  const handleRestore = async (itemId: string, itemType: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRestore) {
      await onRestore(itemId, itemType);
    }
  };

  const handlePermanentDelete = async (itemId: string, itemType: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onPermanentDelete) {
      await onPermanentDelete(itemId, itemType);
    }
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-red-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              Loading {title}...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching deleted items from the database
            </Text>
          </div>
        </div>
      </Box>
    );
  }

  if (items.length === 0) {
    return (
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.Cell colSpan={7} className="text-center py-12">
              <div className="flex flex-col justify-center items-center gap-3">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                  <Trash2 className="h-6 w-6 text-gray-400" />
                </div>
                <Text size="3" weight="medium" className="text-gray-900 mb-2">
                  No Deleted {title} Items Found
                </Text>
                <Text size="2" className="text-gray-600 mb-6">
                  The trash is empty for this content type. Deleted items will appear here.
                </Text>
              </div>
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    );
  }

  return (
    <>
      {/* Bulk Actions Bar */}
      {selectedItems.size > 0 && (
        <Box className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <Flex justify="between" align="center">
            <Text size="2" weight="medium" className="text-blue-900">
              {selectedItems.size} item(s) selected
            </Text>
            <Flex gap="2">
              <button
                onClick={handleBulkRestore}
                disabled={restoring.length > 0 || deleting.length > 0}
                className="group inline-flex items-center gap-1.5 rounded-md border border-green-200 px-2 py-1.5 text-sm font-semibold text-green-700 shadow-sm transition-all duration-200 hover:bg-green-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-green-600 group-hover:bg-green-100 transition-colors">
                  <RotateCcw className="h-3 w-3" />
                </div>
                <span>Restore Selected</span>
              </button>
              {isAdmin && (
                <button
                  onClick={handleBulkDelete}
                  disabled={restoring.length > 0 || deleting.length > 0}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                    <Trash2 className="h-3 w-3" />
                  </div>
                  <span>Delete Selected</span>
                </button>
              )}
            </Flex>
          </Flex>
        </Box>
      )}

      {/* Table */}
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg" style={{ width: '50px', minWidth: '50px' }}>
              <Checkbox.Root
                checked={allSelectedOnPage}
                onCheckedChange={handleSelectAll}
                className="flex h-4 w-4 items-center justify-center rounded border border-gray-300 bg-white data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
              >
                <Checkbox.Indicator>
                  <Check className="h-3 w-3 text-white" />
                </Checkbox.Indicator>
              </Checkbox.Root>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Content</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">
                {items.length > 0 && items[0].itemType === 'Category' ? 'Category Type' : 'Author'}
              </Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Editor</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Deleted Date</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Type</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-900">Actions</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {paginatedItems.map((item) => {
            const typeConfig = getItemTypeConfig(item.itemType);
            const TypeIcon = typeConfig.icon;
            const isRestoring = restoring.includes(item._id);
            const isDeleting = deleting.includes(item._id);
            const isItemSelected = selectedItems.has(item._id);

            return (
              <Table.Row key={item._id} className={`hover:bg-gray-50 transition-colors ${isItemSelected ? 'bg-blue-50' : ''}`}>
                <Table.Cell>
                  <Checkbox.Root
                    checked={isItemSelected}
                    onCheckedChange={() => handleSelectItem(item._id)}
                    disabled={isRestoring || isDeleting}
                    className="flex h-4 w-4 items-center justify-center rounded border border-gray-300 bg-white data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 disabled:opacity-50"
                  >
                    <Checkbox.Indicator>
                      <Check className="h-3 w-3 text-white" />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="3" align="center">
                    {item.featuredImage ? (
                      <Avatar.Root className="flex-shrink-0 h-10 w-16 rounded-md overflow-hidden">
                        <Avatar.Image
                          className="h-10 w-16 object-cover"
                          src={item.featuredImage}
                          alt={item.title}
                        />
                        <Avatar.Fallback className="h-10 w-16 bg-gray-200 flex items-center justify-center">
                          <ImageIcon className="h-5 w-5 text-gray-400" />
                        </Avatar.Fallback>
                      </Avatar.Root>
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                        <TypeIcon className="h-5 w-5" />
                      </div>
                    )}
                    <Box className="min-w-0 flex-1">
                      <Text weight="medium" className="text-gray-900 block truncate">
                        {truncateTitle(item.title)}
                      </Text>
                      {item.slug && (
                        <Text size="1" color="gray" className="truncate mt-1">
                          /{item.slug}
                        </Text>
                      )}
                      {item.tags && item.tags.length > 0 && (
                        <Flex wrap="wrap" gap="1" mt="1">
                          {item.tags.slice(0, 2).map((tag, idx) => (
                            <Badge key={idx} variant="soft" color="gray" size="1">
                              {tag}
                            </Badge>
                          ))}
                          {item.tags.length > 2 && (
                            <Badge variant="soft" color="gray" size="1">
                              +{item.tags.length - 2}
                            </Badge>
                          )}
                        </Flex>
                      )}
                    </Box>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  {item.itemType === 'Category' ? (
                    item.tags && item.tags.length > 0 ? (
                      <Flex gap="1" wrap="wrap">
                        {item.tags.map((tag, idx) => {
                          const categoryTypeColors: Record<string, 'blue' | 'purple' | 'indigo' | 'gray'> = {
                            'news': 'blue',
                            'blogs': 'purple',
                            'thought & leadership': 'indigo',
                          };
                          const badgeColor = categoryTypeColors[tag.toLowerCase()] || 'gray';
                          return (
                            <Badge key={idx} variant="soft" color={badgeColor} size="2">
                              {tag === 'thought & leadership' ? 'Thought & Leadership' : tag.charAt(0).toUpperCase() + tag.slice(1)}
                            </Badge>
                          );
                        })}
                      </Flex>
                    ) : (
                      <Text size="2" color="gray">—</Text>
                    )
                  ) : (
                    item.author ? (
                      <Flex gap="2" align="center">
                        <User className="h-4 w-4 text-gray-400" />
                        <Text size="2" className="text-gray-900">{item.author}</Text>
                      </Flex>
                    ) : (
                      <Text size="2" color="gray">—</Text>
                    )
                  )}
                </Table.Cell>
                <Table.Cell>
                  {item.itemType === 'Category' ? (
                    <Text size="2" color="gray">—</Text>
                  ) : (
                    (item.editor || item.author) ? (
                      <Flex gap="2" align="center">
                        <User className="h-4 w-4 text-gray-400" />
                        <Text size="2" className="text-gray-900">{item.editor || item.author}</Text>
                      </Flex>
                    ) : (
                      <Text size="2" color="gray">—</Text>
                    )
                  )}
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="1" align="center">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <Text size="2">{formatDeletedDate(item.deletedAt)}</Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Badge variant="soft" className={typeConfig.color} size="2">
                    <TypeIcon className="h-3 w-3 mr-1" />
                    {item.itemType}
                  </Badge>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="2">
                    <button
                      onClick={(e) => handleRestore(item._id, item.itemType, e)}
                      disabled={isRestoring || isDeleting}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-green-200 px-2 py-1.5 text-sm font-semibold text-green-700 shadow-sm transition-all duration-200 hover:bg-green-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-green-600 group-hover:bg-green-100 transition-colors">
                        {isRestoring ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <RotateCcw className="h-3 w-3" />
                        )}
                      </div>
                      <span>Restore</span>
                    </button>
                    {isAdmin && (
                      <button
                        onClick={(e) => handlePermanentDelete(item._id, item.itemType, e)}
                        disabled={isRestoring || isDeleting}
                        className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                          {isDeleting ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Trash2 className="h-3 w-3" />
                          )}
                        </div>
                        <span>Delete</span>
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
      {total > 0 && (
        <Box className="px-6 py-4 bg-gray-50 rounded-md">
          <Flex justify="between" align="center">
            <Text size="2" className="text-gray-700">
              Showing <Text weight="medium">{(page - 1) * itemsPerPage + 1}</Text> to{' '}
              <Text weight="medium">{Math.min(page * itemsPerPage, total)}</Text> of{' '}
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
    </>
  );
}

