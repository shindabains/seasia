"use client"
import * as Avatar from '@radix-ui/react-avatar';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { Eye, Loader2, Pencil, RefreshCw, Trash2, UserCheck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import AuthorPersonalInfoModal from './AuthorPersonalInfoModal';
import UserProfileCardModal from './UserProfileCardModal';
import { FetchError, fetchJson } from '@/lib/utils/fetchJson';

function getErrorMessageFromUnknown(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Record<string, unknown>;
  const error = record.error;
  const message = record.message;
  if (typeof error === 'string' && error) return error;
  if (typeof message === 'string' && message) return message;
  return undefined;
}

interface Author {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  personalData: {
    id: string;
    authorId: string;
    avatar: string | null;
    firstName: string;
    lastName: string;
    designation: string;
    officeEmail: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  } | null;
}

interface AuthorPersonalInfoListProps {
  onRefresh?: () => void;
}

type AuthorsApiResponse =
  | { success: true; authors: Author[] }
  | { success: false; error?: string; message?: string };

export default function AuthorPersonalInfoList({ onRefresh }: AuthorPersonalInfoListProps) {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [viewingAuthor, setViewingAuthor] = useState<Author | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchAuthors = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<AuthorsApiResponse>('/api/admin/authors/personal-data', { cache: 'no-store', timeoutMs: 15000 });
      if (data.success) {
        setAuthors(data.authors);
      } else {
        setError(getErrorMessageFromUnknown(data as unknown) || 'Failed to load authors');
      }
    } catch (err) {
      console.error('Error fetching authors:', err);
      if (err instanceof FetchError) {
        setError(getErrorMessageFromUnknown(err.data) || err.message || 'Failed to load authors');
      } else {
        setError('Failed to load authors');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAuthors();
  }, [fetchAuthors]);

  const handleEdit = (author: Author) => {
    setEditingAuthor(author);
    setIsEditModalOpen(true);
  };

  const handleView = (author: Author) => {
    setViewingAuthor(author);
    setIsViewModalOpen(true);
  };

  const handleDelete = async (authorId: string) => {
    if (!confirm('Are you sure you want to delete the personal information for this author? This action cannot be undone.')) {
      return;
    }

    setDeletingId(authorId);
    try {
      await fetchJson(`/api/admin/authors/personal-data/${authorId}`, {
        method: 'DELETE',
        timeoutMs: 15000
      });
      await fetchAuthors();
      if (onRefresh) {
        onRefresh();
      }
    } catch (err) {
      console.error('Error deleting author personal data:', err);
      if (err instanceof FetchError) {
        alert(getErrorMessageFromUnknown(err.data) || err.message || 'Failed to delete personal data');
      } else {
        alert('Failed to delete personal data');
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleModalClose = () => {
    setIsEditModalOpen(false);
    setEditingAuthor(null);
  };

  const handleModalSuccess = async () => {
    await fetchAuthors();
    if (onRefresh) {
      onRefresh();
    }
    setIsEditModalOpen(false);
    setEditingAuthor(null);
  };

  const handleViewModalClose = () => {
    setIsViewModalOpen(false);
    setViewingAuthor(null);
  };

  const getFullName = (author: Author) => {
    if (author.personalData) {
      const firstName = author.personalData.firstName?.trim() || '';
      const lastName = author.personalData.lastName?.trim() || '';
      if (firstName || lastName) {
        return `${firstName} ${lastName}`.trim();
      }
    }
    return author.name;
  };

  const getAvatarDisplay = (author: Author) => {
    if (author.personalData?.avatar) {
      return author.personalData.avatar;
    }
    if (author.name) {
      const initials = author.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
      return initials;
    }
    return null;
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              Loading Authors...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching author personal information from the database
            </Text>
          </div>
        </div>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <UserCheck className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Authors
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={fetchAuthors}
            className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      </Box>
    );
  }

  return (
    <>
      <Box className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table.Root>
          <Table.Header>
            <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50">
              <Table.ColumnHeaderCell className="bg-transparent">
                <Text weight="medium" size="2" className="text-gray-600">Author</Text>
              </Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="bg-transparent">
                <Text weight="medium" size="2" className="text-gray-600">Designation</Text>
              </Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="bg-transparent">
                <Text weight="medium" size="2" className="text-gray-600">Email</Text>
              </Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="bg-transparent">
                <Text weight="medium" size="2" className="text-gray-600">Status</Text>
              </Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="bg-transparent">
                <Text weight="medium" size="2" className="text-gray-600">Personal Info</Text>
              </Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="bg-transparent text-right">
                <Text weight="medium" size="2" className="text-gray-600">Actions</Text>
              </Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {authors.length === 0 ? (
              <Table.Row>
                <Table.Cell colSpan={6} className="text-center py-12">
                  <div className="flex flex-col items-center gap-3">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100">
                      <UserCheck className="h-6 w-6 text-gray-400" />
                    </div>
                    <Text size="3" weight="medium" className="text-gray-900">
                      No Authors Found
                    </Text>
                    <Text size="2" className="text-gray-600">
                      Create authors first in the Manage Users tab.
                    </Text>
                  </div>
                </Table.Cell>
              </Table.Row>
            ) : (
              authors.map((author) => (
                <Table.Row key={author.id} className="hover:bg-gray-50 transition-colors">
                  <Table.Cell>
                    <Flex align="center" gap="3">
                      <Avatar.Root className="flex-shrink-0">
                        {author.personalData?.avatar ? (
                          <Avatar.Image
                            src={author.personalData.avatar}
                            alt={getFullName(author)}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <Avatar.Fallback className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
                            {getAvatarDisplay(author)}
                          </Avatar.Fallback>
                        )}
                      </Avatar.Root>
                      <Box>
                        <Text size="2" weight="medium" className="text-gray-900">
                          {getFullName(author)}
                        </Text>
                        <Text size="1" className="text-gray-500">
                          {author.email}
                        </Text>
                      </Box>
                    </Flex>
                  </Table.Cell>
                  <Table.Cell>
                    <Text size="2" className="text-gray-700">
                      {author.personalData?.designation || '-'}
                    </Text>
                  </Table.Cell>
                  <Table.Cell>
                    <Text size="2" className="text-gray-700">
                      {author.personalData?.officeEmail || author.email}
                    </Text>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge
                      color={author.status === 'Active' ? 'green' : 'gray'}
                      variant="soft"
                    >
                      {author.status}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    {author.personalData ? (
                      <Badge color="blue" variant="soft">
                        <UserCheck className="h-3 w-3 mr-1" />
                        Complete
                      </Badge>
                    ) : (
                      <Badge color="orange" variant="soft">
                        Incomplete
                      </Badge>
                    )}
                  </Table.Cell>
                  <Table.Cell>
                    <Flex gap="2" justify="end">
                      <button
                        onClick={() => handleView(author)}
                        className="group inline-flex items-center justify-center rounded-md border border-blue-200 px-2 py-1.5 text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit cursor-pointer"
                        title="View Profile"
                      >
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                          <Eye className="h-3 w-3" />
                        </div>
                      </button>
                      <button
                        onClick={() => handleEdit(author)}
                        className="group inline-flex items-center justify-center rounded-md border border-blue-200 px-2 py-1.5 text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit cursor-pointer"
                        title="Edit Personal Info"
                      >
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                          <Pencil className="h-3 w-3" />
                        </div>
                      </button>
                      {author.personalData && (
                        <button
                          onClick={() => handleDelete(author.id)}
                          disabled={deletingId === author.id}
                          className="group inline-flex items-center justify-center rounded-md border border-red-200 px-2 py-1.5 text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Delete Personal Info"
                        >
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                            {deletingId === author.id ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <Trash2 className="h-3 w-3" />
                            )}
                          </div>
                        </button>
                      )}
                    </Flex>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table.Root>
      </Box>

      {/* Edit Modal */}
      <AuthorPersonalInfoModal
        isOpen={isEditModalOpen}
        onClose={handleModalClose}
        onSuccess={handleModalSuccess}
        author={editingAuthor}
      />

      {/* View Modal */}
      {viewingAuthor && (
        <UserProfileCardModal
          isOpen={isViewModalOpen}
          onClose={handleViewModalClose}
          userInfo={{
            id: viewingAuthor.id,
            name: viewingAuthor.name,
            email: viewingAuthor.email,
            role: viewingAuthor.role
          }}
          personalDetails={viewingAuthor.personalData ? {
            id: viewingAuthor.personalData.id,
            userId: viewingAuthor.personalData.authorId,
            avatar: viewingAuthor.personalData.avatar,
            firstName: viewingAuthor.personalData.firstName,
            lastName: viewingAuthor.personalData.lastName,
            designation: viewingAuthor.personalData.designation,
            officeEmail: viewingAuthor.personalData.officeEmail,
            description: viewingAuthor.personalData.description,
            createdAt: viewingAuthor.personalData.createdAt,
            updatedAt: viewingAuthor.personalData.updatedAt
          } : null}
          loading={false}
        />
      )}
    </>
  );
}

