"use client"
import * as Dialog from '@radix-ui/react-dialog';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { CheckCircle, ChevronLeft, ChevronRight, Edit, Eye, Image as ImageIcon, Loader2, User, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import MediaEditor from './MediaEditor';

interface MediaItem {
  filename: string;
  originalName: string;
  url: string;
  type: 'image' | 'video' | 'document';
  title?: string;
  caption?: string;
  description?: string;
  altText?: string;
  tags?: string[];
  field?: string; // 'clientCompanyLogo' or 'avatar'
  size: number;
  mimeType?: string;
  path?: string;
  dimensions?: {
    width: number;
    height: number;
  };
  uploadedAt?: string | Date;
}

interface ContentItem {
  id: string;
  title: string;
  slug?: string;
  type: 'testimonial';
  media: MediaItem[];
  status?: string;
  publishDate?: string;
  author?: string;
}

interface TestimonialMediaTableProps {
  contentItems: ContentItem[];
  loading?: boolean;
}

export default function TestimonialMediaTable({
  contentItems,
  loading = false
}: TestimonialMediaTableProps) {
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedContentItem, setSelectedContentItem] = useState<ContentItem | null>(null);
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<{
    filename: string;
    originalName: string;
    path: string;
    url: string;
    type: 'image' | 'video' | 'document';
    mimeType: string;
    size: number;
    dimensions?: {
      width: number;
      height: number;
    };
    title?: string;
    caption?: string;
    description?: string;
    altText?: string;
    tags?: string[];
    usedIn: {
      type: 'blog' | 'service' | 'page' | 'testimonial';
      id: string;
      title: string;
      field?: string;
    }[];
    uploadedAt: string | Date;
  } | null>(null);
  const [showEditor, setShowEditor] = useState(false);

  // Calculate pagination
  const total = contentItems.length;
  const pages = Math.ceil(total / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedItems = contentItems.slice(startIndex, endIndex);

  // Reset to page 1 when contentItems change
  useEffect(() => {
    setPage(1);
  }, [contentItems.length]);

  const formatDate = (date: string | Date | undefined): string => {
    if (!date) return 'N/A';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const truncateToWords = (text: string, maxWords = 5): string => {
    const words = text.split(/\s+/);
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(' ') + '...';
  };

  const truncateSlug = (slug: string, maxParts = 5): string => {
    // Slugs are typically hyphen-separated, so split by hyphens
    const parts = slug.split('-');
    if (parts.length <= maxParts) return slug;
    return parts.slice(0, maxParts).join('-') + '...';
  };

  const getFieldLabel = (field?: string): string => {
    if (field === 'clientCompanyLogo') return 'Company Logo';
    if (field === 'avatar') return 'Client Image';
    return 'Unknown';
  };

  const getFieldIcon = (field?: string) => {
    if (field === 'avatar') return User;
    return ImageIcon;
  };

  const handleEditMedia = async (media: MediaItem) => {
    // Prepare editor data
    const editorMediaItem = {
      filename: media.filename,
      originalName: media.originalName,
      path: media.path || '',
      url: media.url,
      type: media.type,
      mimeType: media.mimeType || 'image/jpeg',
      size: media.size,
      ...(media.dimensions && { dimensions: media.dimensions }),
      title: media.title || '',
      caption: media.caption || '',
      description: media.description || '',
      altText: media.altText || '',
      tags: media.tags || [],
      usedIn: selectedContentItem ? [{
        type: 'testimonial' as const,
        id: selectedContentItem.id,
        title: selectedContentItem.title,
        ...(media.field && { field: media.field })
      }] : [],
      uploadedAt: media.uploadedAt || new Date().toISOString()
    };

    // Set media data immediately
    setSelectedMedia(editorMediaItem);

    // Close media modal first
    setShowMediaModal(false);

    // Fetch full media data in parallel (non-blocking)
    const fetchFullData = async () => {
      try {
        const encodedFilename = encodeURIComponent(media.filename);
        const response = await fetch(`/api/admin/media/${encodedFilename}`);
        if (response.ok) {
          const fullMediaData = await response.json();
          // Update with full data if available
          setSelectedMedia((prev) => prev ? {
            ...prev,
            path: fullMediaData?.path || prev.path,
            mimeType: fullMediaData?.mimeType || prev.mimeType,
            title: fullMediaData?.title || prev.title,
            caption: fullMediaData?.caption || prev.caption,
            description: fullMediaData?.description || prev.description,
            altText: fullMediaData?.altText || prev.altText,
            tags: fullMediaData?.tags || prev.tags,
            uploadedAt: fullMediaData?.createdAt || prev.uploadedAt
          } : null);
        }
      } catch (apiError) {
        console.warn('Could not fetch full media data, using available data:', apiError);
      }
    };

    // Start fetching in background
    fetchFullData();

    // Open editor after a brief delay for smooth transition
    setTimeout(() => {
      setShowEditor(true);
    }, 200);
  };

  const handleEditorSave = () => {
    // Refresh will be handled by parent component
    setShowEditor(false);
    setSelectedMedia(null);
    // Trigger refresh by dispatching custom event
    window.dispatchEvent(new CustomEvent('mediaUpdated'));
  };

  const handleEditorBack = () => {
    // Close editor and reopen media modal
    setShowEditor(false);
    setSelectedMedia(null);
    if (selectedContentItem) {
      setShowMediaModal(true);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
        <span className="text-gray-600">Loading testimonial media...</span>
      </div>
    );
  }

  if (contentItems.length === 0) {
    return (
      <div className="text-center py-12">
        <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Testimonial Media</h3>
        <p className="text-sm text-gray-500">No client images or company logos found in testimonials.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Table */}
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
              <Text weight="bold" size="2" className="text-gray-900">Testimonial</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Date</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Media Files</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Status</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-900">Action</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {paginatedItems.map((item) => (
            <Table.Row
              key={item.id}
              className="hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => {
                setSelectedContentItem(item);
                setShowMediaModal(true);
              }}
            >
              <Table.Cell>
                <Flex gap="3" align="center">
                  <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                    <User className="h-5 w-5" />
                  </div>
                  <Box className="min-w-0 flex-1">
                    <Text weight="medium" className="text-gray-900 block truncate" title={item.title}>
                      {truncateToWords(item.title, 5)}
                    </Text>
                    {item.slug && (
                      <Text size="1" color="gray" className="truncate mt-1" title={item.slug}>
                        /{truncateSlug(item.slug, 5)}
                      </Text>
                    )}
                  </Box>
                </Flex>
              </Table.Cell>
              <Table.Cell>
                <Text size="2" color="gray">
                  {formatDate(item.publishDate)}
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Box className="max-w-xs">
                  <Text size="2" className="text-gray-700 mb-1">
                    {item.media.length} {item.media.length === 1 ? 'file' : 'files'}
                  </Text>
                  <Flex wrap="wrap" gap="1">
                    {item.media.slice(0, 2).map((media, idx) => (
                      <Badge
                        key={idx}
                        variant="soft"
                        color="gray"
                        size="1"
                      >
                        {getFieldLabel(media.field)}
                      </Badge>
                    ))}
                    {item.media.length > 2 && (
                      <Badge variant="soft" color="gray" size="1">
                        +{item.media.length - 2}
                      </Badge>
                    )}
                  </Flex>
                </Box>
              </Table.Cell>
              <Table.Cell>
                {item.status ? (
                  <Badge
                    variant="soft"
                    color={item.status === 'Active' ? 'green' : 'gray'}
                    size="2"
                  >
                    {item.status}
                  </Badge>
                ) : (
                  <Text size="2" color="gray">—</Text>
                )}
              </Table.Cell>
              <Table.Cell>
                <button
                  className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedContentItem(item);
                    setShowMediaModal(true);
                  }}
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                    <Eye className="h-3 w-3" />
                  </div>
                  <span>View All</span>
                </button>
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
              Showing <Text weight="medium">{startIndex + 1}</Text> to{' '}
              <Text weight="medium">{Math.min(endIndex, total)}</Text> of{' '}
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

      {/* Media View Modal */}
      <Dialog.Root open={showMediaModal} onOpenChange={setShowMediaModal}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] animate-in fade-in" />
          <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl max-h-[90vh] bg-white rounded-2xl shadow-2xl z-[101] overflow-hidden flex flex-col border border-gray-200">
            {/* Header */}
            <div className="px-6 py-5 bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                  <Dialog.Title className="text-lg font-medium text-gray-900 tracking-tight truncate">
                    {selectedContentItem?.title}
                  </Dialog.Title>
                </div>
                <Text size="1" className="text-gray-600 ml-3">
                  {selectedContentItem?.media.length || 0} {selectedContentItem?.media.length === 1 ? 'media file' : 'media files'}
                </Text>
              </div>
              <Dialog.Close asChild>
                <button className="flex-shrink-0 text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all p-2 rounded-lg">
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
              {selectedContentItem?.media && selectedContentItem.media.length > 0 ? (
                <div className="p-6">
                  <Table.Root>
                    <Table.Header>
                      <Table.Row className="border-b border-gray-100">
                        <Table.ColumnHeaderCell className="py-4 w-[80px]">
                          <Text size="1" className="text-sm font-medium text-gray-700">Preview</Text>
                        </Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell className="py-4">
                          <Text size="1" className="text-sm font-medium text-gray-700">Filename</Text>
                        </Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell className="py-4 w-[140px]">
                          <Text size="1" className="text-sm font-medium text-gray-700">Type</Text>
                        </Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell className="py-4 w-[140px]">
                          <Text size="1" className="text-sm font-medium text-gray-700">Dimensions</Text>
                        </Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell className="py-4 w-[140px]">
                          <Text size="1" className="text-sm font-medium text-gray-700">Status</Text>
                        </Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell className="py-4 w-[100px]">
                          <Text size="1" className="text-sm font-medium text-gray-700">Actions</Text>
                        </Table.ColumnHeaderCell>
                      </Table.Row>
                    </Table.Header>
                    <Table.Body>
                      {selectedContentItem.media.map((media, idx) => {
                        const FieldIcon = getFieldIcon(media.field);
                        return (
                          <Table.Row
                            key={idx}
                            className="hover:bg-gray-50 border-b border-gray-100"
                            style={{ verticalAlign: "middle" }}
                          >
                            <Table.Cell className="py-4 w-[80px]">
                              <Flex gap="2" align="center">
                                <div className="h-14 w-14 rounded-md overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                                  {media.type === 'image' ? (
                                    <Image
                                      src={media.url}
                                      alt={media.altText || media.originalName}
                                      width={56}
                                      height={56}
                                      className="object-cover w-full h-full"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                      <ImageIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                  )}
                                </div>
                              </Flex>
                            </Table.Cell>
                            <Table.Cell className="py-4">
                              <Box className="min-w-0 flex-1">
                                <Text size="1" className="text-sm text-gray-700 block truncate" title={media.originalName}>
                                  {truncateToWords(media.originalName, 5)}
                                </Text>
                              </Box>
                            </Table.Cell>
                            <Table.Cell className="py-4 w-[140px]">
                              <Badge variant="soft" color="blue" size="1" className="text-xs">
                                <FieldIcon className="h-2.5 w-2.5 inline mr-1" />
                                {getFieldLabel(media.field)}
                              </Badge>
                            </Table.Cell>
                            <Table.Cell className="py-4 w-[140px]">
                              <Text size="1" className="text-sm text-gray-500">
                                {media.dimensions ? `${media.dimensions.width} × ${media.dimensions.height}` : '—'}
                              </Text>
                            </Table.Cell>
                            <Table.Cell className="py-4 w-[140px]">
                              {!media.altText ? (
                                <Badge variant="soft" color="red" size="1" className="!text-sm !p-1 !px-2 !rounded-full">
                                  <X className="h-2.5 w-2.5 inline mr-1" />
                                  SEO Missing
                                </Badge>
                              ) : (
                                <Badge variant="soft" color="green" size="1" className="!text-sm !p-1 !px-2 !rounded-full">
                                  <CheckCircle className="h-2.5 w-2.5 inline mr-1" />
                                  SEO Complete
                                </Badge>
                              )}
                            </Table.Cell>
                            <Table.Cell className="py-4 w-[100px]">
                              <button
                                onClick={() => handleEditMedia(media)}
                                className="group inline-flex items-center gap-1 rounded-md border border-blue-200 px-2 py-1 text-xs font-normal text-blue-600 transition-all duration-200 hover:bg-blue-50 min-w-fit whitespace-nowrap cursor-pointer"
                              >
                                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                                  <Edit className="h-2.5 w-2.5" />
                                </div>
                                <span>Edit</span>
                              </button>
                            </Table.Cell>
                          </Table.Row>
                        );
                      })}
                    </Table.Body>
                  </Table.Root>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-3">
                    <ImageIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <Text weight="medium" size="2" className="text-gray-900 mb-1.5 tracking-tight">No Media Files</Text>
                  <Text size="1" color="gray">
                    No media files found for this testimonial.
                  </Text>
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Media Editor */}
      <MediaEditor
        mediaItem={selectedMedia ? {
          ...selectedMedia,
          usedIn: selectedMedia.usedIn.filter(
            (item): item is Extract<typeof item, { type: 'blog' | 'service' | 'page' }> =>
              item.type !== 'testimonial'
          )
        } : null}
        isOpen={showEditor}
        onClose={() => {
          setShowEditor(false);
          setSelectedMedia(null);
        }}
        onSave={handleEditorSave}
        onBack={handleEditorBack}
      />
    </div>
  );
}

