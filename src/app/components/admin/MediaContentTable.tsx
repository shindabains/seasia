"use client"
import * as Avatar from '@radix-ui/react-avatar';
import * as Dialog from '@radix-ui/react-dialog';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { CheckCircle, ChevronLeft, ChevronRight, Eye, Image as ImageIcon, Loader2, Pencil, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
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
  pageUrl?: string;
  field?: string;
  size: number;
  mimeType?: string;
  path?: string;
  dimensions?: {
    width: number;
    height: number;
  };
  uploadedAt?: string | Date;
}

// Type for MediaEditor component
interface MediaEditorItem {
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
    type: 'blog' | 'service' | 'page';
    id: string;
    title: string;
    field?: string;
  }[];
  uploadedAt: string | Date;
}

interface ContentItem {
  id: string;
  title: string;
  slug?: string;
  type: 'blog' | 'news' | 'press-release' | 'thought-leadership' | 'testimonial' | 'service';
  media: MediaItem[];
  status?: string;
  publishDate?: string;
  author?: string;
  editor?: string;
}

interface MediaContentTableProps {
  title: string;
  contentItems: ContentItem[];
  loading?: boolean;
}

export default function MediaContentTable({
  title,
  contentItems,
  loading = false
}: MediaContentTableProps) {
  const [selectedMedia, setSelectedMedia] = useState<MediaEditorItem | null>(null);
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  // Calculate pagination
  const total = contentItems.length;
  const pages = Math.ceil(total / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedItems = contentItems.slice(startIndex, endIndex);
  const [showEditor, setShowEditor] = useState(false);

  // Reset to page 1 when contentItems change
  useEffect(() => {
    setPage(1);
  }, [contentItems.length]);
  const [selectedContentItem, setSelectedContentItem] = useState<ContentItem | null>(null);
  const [showMediaModal, setShowMediaModal] = useState(false);

  const handleEditorSave = () => {
    // Refresh will be handled by parent
    // Note: onBack will be called after onSave, so we don't reopen modal here
  };

  const handleEditorBack = () => {
    // Close editor and reopen media modal
    setShowEditor(false);
    setSelectedMedia(null);
    if (selectedContentItem) {
      setShowMediaModal(true);
    }
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return 'N/A';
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

  const handleViewAll = (item: ContentItem) => {
    setSelectedContentItem(item);
    setShowMediaModal(true);
  };

  const handleEditMedia = async (media: MediaItem) => {
    // Prepare editor data first (before closing modal for smoother transition)
    const editorMediaItem: MediaEditorItem = {
      filename: media.filename,
      originalName: media.originalName,
      path: media.path || '',
      url: media.url,
      type: media.type,
      mimeType: media.mimeType || '',
      size: media.size,
      ...(media.dimensions && { dimensions: media.dimensions }),
      title: media.title || '',
      caption: media.caption || '',
      description: media.description || '',
      altText: media.altText || '',
      tags: media.tags || [],
      usedIn: selectedContentItem ? [{
        type: selectedContentItem.type === 'service' ? 'service' : 'blog',
        id: selectedContentItem.id,
        title: selectedContentItem.title,
        ...(media.field && { field: media.field })
      }] : [],
      uploadedAt: media.uploadedAt || new Date().toISOString()
    };

    // Set media data immediately for instant preview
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
          setSelectedMedia((prev: MediaEditorItem | null) => prev ? {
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
    // This allows the media modal to start closing before editor opens
    setTimeout(() => {
      setShowEditor(true);
    }, 200);
  };

  const groupedMedia = useMemo(() => {
    if (!selectedContentItem) return null;

    const featuredImages = selectedContentItem.media.filter(
      m => m.field === 'featuredImage'
    );
    const ogImages = selectedContentItem.media.filter(
      m => m.field === 'ogImage'
    );
    const twitterImages = selectedContentItem.media.filter(
      m => m.field === 'twitterImage'
    );
    const contentImages = selectedContentItem.media.filter(
      m => m.field === 'content' || (!m.field && m.type === 'image')
    );

    return {
      featuredImages,
      ogImages,
      twitterImages,
      contentImages
    };
  }, [selectedContentItem]);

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

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
          <Text size="3" weight="medium" className="text-gray-900">
            Loading {title}...
          </Text>
        </div>
      </Box>
    );
  }

  if (contentItems.length === 0) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <Text size="3" color="gray" className="block mb-2">
            No {title.toLowerCase()} content with media files found
          </Text>
        </div>
      </Box>
    );
  }

  return (
    <div className="space-y-4">
      {/* Table */}
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
              <Text weight="bold" size="2" className="text-gray-900">Content</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Date</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Author</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Editor</Text>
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
              onClick={() => handleViewAll(item)}
            >
              <Table.Cell>
                <Flex gap="3" align="center">
                  {item.media.length > 0 && item.media[0].type === 'image' ? (
                    <Avatar.Root className="flex-shrink-0 h-10 w-16 rounded-md overflow-hidden">
                      <Avatar.Image
                        className="h-10 w-16 object-cover"
                        src={item.media[0].url}
                        alt={item.title}
                      />
                      <Avatar.Fallback className="h-10 w-16 bg-gray-200 flex items-center justify-center">
                        <ImageIcon className="h-5 w-5 text-gray-400" />
                      </Avatar.Fallback>
                    </Avatar.Root>
                  ) : (
                    <div className="h-10 w-16 rounded-md bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <ImageIcon className="h-5 w-5 text-gray-400" />
                    </div>
                  )}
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
                <Text size="2" color="gray">
                  {item.author || '—'}
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Text size="2" color="gray">
                  {item.editor || '—'}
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
                        {media.field || 'content'}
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
                    color={
                      item.status === 'Published' ? 'green' :
                        item.status === 'Draft' ? 'yellow' : 'blue'
                    }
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
                    handleViewAll(item);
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

      {/* Media Editor */}
      <MediaEditor
        mediaItem={selectedMedia}
        isOpen={showEditor}
        onClose={() => {
          setShowEditor(false);
          setSelectedMedia(null);
          // Reopen media modal if we have a selected content item
          if (selectedContentItem) {
            setShowMediaModal(true);
          }
        }}
        onSave={handleEditorSave}
        onBack={handleEditorBack}
      />

      {/* Media View All Modal */}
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
              {groupedMedia && (
                <div className="p-6 space-y-6">
                  {/* Featured Images Table */}
                  {groupedMedia.featuredImages.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-md bg-blue-100 flex items-center justify-center">
                          <ImageIcon className="h-3 w-3 text-blue-600" />
                        </div>
                        <Text weight="medium" size="2" className="text-gray-900">Featured Image</Text>
                        <Badge variant="soft" color="blue" size="2">
                          {groupedMedia.featuredImages.length}
                        </Badge>
                      </div>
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
                          {groupedMedia.featuredImages.map((media, idx) => (
                            <Table.Row
                              key={idx}
                              className="hover:bg-gray-50 border-b border-gray-100"
                              style={{ verticalAlign: "middle" }}   // ★ Ensures vertical center
                            >
                              <Table.Cell className="py-4 w-[80px]">
                                <Flex gap="2" align="center">
                                  <div className="h-14 w-14 rounded-md overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                                    {media.type === "image" ? (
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
                                  <Text
                                    size="1"
                                    className="text-sm text-gray-700 block truncate"
                                    title={media.originalName}
                                  >
                                    {truncateToWords(media.originalName, 5)}
                                  </Text>
                                </Box>
                              </Table.Cell>

                              <Table.Cell className="py-4 w-[140px]">
                                <Text size="1" className="text-sm text-gray-500">
                                  {media.dimensions
                                    ? `${media.dimensions.width} × ${media.dimensions.height}`
                                    : "—"}
                                </Text>
                              </Table.Cell>

                              <Table.Cell className="py-4 w-[140px]">
                                {!media.altText ? (
                                  <Badge
                                    variant="soft"
                                    color="red"
                                    size="1"
                                    className="!text-sm !p-1 !px-2 !rounded-full"
                                  >
                                    <X className="h-2.5 w-2.5 inline mr-1" />
                                    SEO Missing
                                  </Badge>
                                ) : (
                                  <Badge
                                    variant="soft"
                                    color="green"
                                    size="1"
                                    className="!text-sm !p-1 !px-2 !rounded-full"
                                  >
                                    <CheckCircle className="h-2.5 w-2.5 inline mr-1" />
                                    SEO Complete
                                  </Badge>
                                )}
                              </Table.Cell>

                              <Table.Cell className="py-4 w-[100px]">
                                <button
                                  onClick={() => handleEditMedia(media)}
                                  className="group inline-flex items-center gap-1 rounded-md border border-blue-200 px-4 py-2 text-sm font-normal text-blue-600 transition-all duration-200 hover:bg-blue-50 min-w-fit whitespace-nowrap cursor-pointer"
                                >
                                  <div className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                                    <Pencil className="h-3 w-3" />
                                  </div>
                                  <span>Edit</span>
                                </button>
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>

                      </Table.Root>
                    </div>
                  )}

                  {/* Social Media Images Table */}
                  {(groupedMedia.ogImages.length > 0 || groupedMedia.twitterImages.length > 0) && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-md bg-purple-100 flex items-center justify-center">
                          <ImageIcon className="h-3 w-3 text-purple-600" />
                        </div>
                        <Text weight="medium" size="2" className="text-gray-900">Social Media Images</Text>
                        <Badge variant="soft" color="purple" size="2">
                          {groupedMedia.ogImages.length + groupedMedia.twitterImages.length}
                        </Badge>
                      </div>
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
                          {[...groupedMedia.ogImages, ...groupedMedia.twitterImages].map((media, idx) => (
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
                                <Text size="1" className="text-sm text-gray-500">
                                  {media.dimensions ? `${media.dimensions.width} × ${media.dimensions.height}` : '—'}
                                </Text>
                              </Table.Cell>
                              <Table.Cell className="py-4 w-[140px]">
                                {!media.altText ? (
                                  <Badge variant="soft" color="red" size="1" className="!text-sm !p-1 !px-2 !rounded-full">
                                    <X className="h-2.5 w-2.5 inline mr-1 !text-xs" />
                                    SEO Missing
                                  </Badge>
                                ) : (
                                  <Badge variant="soft" color="green" size="1" className="text-xs">
                                    <CheckCircle className="h-2.5 w-2.5 inline mr-1" />
                                    SEO Complete
                                  </Badge>
                                )}
                              </Table.Cell>
                              <Table.Cell className="py-4 w-[100px]">
                                <button
                                  onClick={() => handleEditMedia(media)}
                                  className="group inline-flex items-center gap-1 rounded-md border border-blue-200 px-4 py-2 text-sm font-normal text-blue-600 transition-all duration-200 hover:bg-blue-50 min-w-fit whitespace-nowrap cursor-pointer"
                                >
                                  <div className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                                    <Pencil className="h-2.5 w-2.5" />
                                  </div>
                                  <span>Edit</span>
                                </button>
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table.Root>
                    </div>
                  )}

                  {/* Content Images Table */}
                  {groupedMedia.contentImages.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-md bg-green-100 flex items-center justify-center">
                          <ImageIcon className="h-3 w-3 text-green-600" />
                        </div>
                        <Text weight="medium" size="2" className="text-gray-900">Content Images</Text>
                        <Badge variant="soft" color="green" size="2">
                          {groupedMedia.contentImages.length}
                        </Badge>
                      </div>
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
                          {groupedMedia.contentImages.map((media, idx) => (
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
                                  className="group inline-flex items-center gap-1 rounded-md border border-blue-200 px-4 py-2 text-sm font-normal text-blue-600 transition-all duration-200 hover:bg-blue-50 min-w-fit whitespace-nowrap cursor-pointer"
                                >
                                  <div className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                                    <Pencil className="h-3 w-3" />
                                  </div>
                                  <span>Edit</span>
                                </button>
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table.Root>
                    </div>
                  )}

                  {/* Empty State */}
                  {groupedMedia.featuredImages.length === 0 &&
                    groupedMedia.ogImages.length === 0 &&
                    groupedMedia.twitterImages.length === 0 &&
                    groupedMedia.contentImages.length === 0 && (
                      <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-3">
                          <ImageIcon className="h-6 w-6 text-gray-400" />
                        </div>
                        <Text weight="medium" size="2" className="text-gray-900 mb-1.5 tracking-tight">No Media Files</Text>
                        <Text size="1" color="gray">
                          No media files found for this content.
                        </Text>
                      </div>
                    )}
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

