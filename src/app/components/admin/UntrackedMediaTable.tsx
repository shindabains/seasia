"use client"
import { Box, Flex, Table, Text } from '@radix-ui/themes';
import { ChevronLeft, ChevronRight, Edit, ExternalLink, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import MediaEditor from './MediaEditor';

interface MediaItem {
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
  field?: string;
  uploadedAt: string | Date;
}

interface UntrackedMediaTableProps {
  mediaItems: MediaItem[];
  loading?: boolean;
}

export default function UntrackedMediaTable({
  mediaItems,
  loading = false
}: UntrackedMediaTableProps) {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  // Calculate pagination
  const total = mediaItems.length;
  const pages = Math.ceil(total / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedItems = mediaItems.slice(startIndex, endIndex);

  // Reset to page 1 when mediaItems change
  useEffect(() => {
    setPage(1);
  }, [mediaItems.length]);

  const handleEditMedia = (item: MediaItem) => {
    setSelectedMedia(item);
    setShowEditor(true);
  };

  const handleEditorSave = () => {
    // Refresh will be handled by parent
    setShowEditor(false);
    setSelectedMedia(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="h-4 w-4 text-blue-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
          <Text size="3" weight="medium" className="text-gray-900">
            Loading untracked media...
          </Text>
        </div>
      </Box>
    );
  }

  if (mediaItems.length === 0) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
            <FileText className="h-6 w-6 text-gray-400" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            No Untracked Media
          </Text>
          <Text size="2" className="text-gray-600">
            All media files are associated with content.
          </Text>
        </div>
      </Box>
    );
  }

  if (mediaItems.length === 0) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
            <FileText className="h-6 w-6 text-gray-400" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            No Untracked Media
          </Text>
          <Text size="2" className="text-gray-600">
            All media files are associated with content.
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
              <Text weight="bold" size="2" className="text-gray-900">Preview</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Filename</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Type</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Size</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Dimensions</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-900">Actions</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {paginatedItems.map((item) => (
            <Table.Row key={item.filename} className="hover:bg-gray-50 transition-colors">
              <Table.Cell>
                <div className="h-16 w-24 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
                  {item.type === 'image' ? (
                    <Image
                      src={item.url}
                      alt={item.title || item.filename}
                      width={96}
                      height={64}
                      unoptimized
                      className="h-16 w-24 object-cover"
                    />
                  ) : (
                    getFileIcon(item.type)
                  )}
                </div>
              </Table.Cell>
              <Table.Cell>
                <Box className="min-w-0">
                  <Text weight="medium" className="text-gray-900 block truncate">
                    {item.title || item.filename}
                  </Text>
                  {item.originalName !== item.filename && (
                    <Text size="1" color="gray" className="truncate mt-1">
                      Original: {item.originalName}
                    </Text>
                  )}
                </Box>
              </Table.Cell>
              <Table.Cell>
                <Text size="2" color="gray" className="capitalize">
                  {item.type}
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Text size="2" color="gray">
                  {formatFileSize(item.size)}
                </Text>
              </Table.Cell>
              <Table.Cell>
                {item.dimensions ? (
                  <Text size="2" color="gray">
                    {item.dimensions.width} × {item.dimensions.height}
                  </Text>
                ) : (
                  <Text size="2" color="gray">—</Text>
                )}
              </Table.Cell>
              <Table.Cell>
                <Flex gap="2">
                  <button
                    className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                    onClick={() => window.open(item.url, '_blank')}
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                      <ExternalLink className="h-3 w-3" />
                    </div>
                    <span>View</span>
                  </button>
                  <button
                    className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                    onClick={() => handleEditMedia(item)}
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                      <Edit className="h-3 w-3" />
                    </div>
                    <span>Edit</span>
                  </button>
                </Flex>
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
      {selectedMedia && (
        <MediaEditor
          mediaItem={{
            filename: selectedMedia.filename,
            originalName: selectedMedia.originalName,
            path: selectedMedia.path,
            url: selectedMedia.url,
            type: selectedMedia.type,
            mimeType: selectedMedia.mimeType || '',
            size: selectedMedia.size,
            ...(selectedMedia.dimensions && { dimensions: selectedMedia.dimensions }),
            ...(selectedMedia.title && { title: selectedMedia.title }),
            ...(selectedMedia.caption && { caption: selectedMedia.caption }),
            ...(selectedMedia.description && { description: selectedMedia.description }),
            ...(selectedMedia.altText && { altText: selectedMedia.altText }),
            ...(selectedMedia.tags && { tags: selectedMedia.tags }),
            usedIn: [],
            uploadedAt: selectedMedia.uploadedAt
          }}
          isOpen={showEditor}
          onClose={() => {
            setShowEditor(false);
            setSelectedMedia(null);
          }}
          onSave={handleEditorSave}
        />
      )}
    </div>
  );
}


