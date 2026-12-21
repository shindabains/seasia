"use client"
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import * as Avatar from '@radix-ui/react-avatar';
import { Badge, Box, Flex, Table, Text } from '@radix-ui/themes';
import { Calendar, CheckCircle, ChevronLeft, ChevronRight, Eye, Loader2, Pencil, Trash2, User, UserCheck, XCircle } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import UserProfileCardModal from './UserProfileCardModal';
import { FetchError, fetchJson } from '@/lib/utils/fetchJson';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Author';
  status: 'Active' | 'Inactive';
  lastLogin: string | null;
  avatar: string;
  createdAt: string;
}

interface PersonalDetails {
  id: string;
  userId: string;
  avatar: string | null;
  firstName: string;
  lastName: string;
  designation: string;
  officeEmail: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

type PersonalDetailsResponse =
  | { success: true; user: { id: string; name: string; email: string; role: string }; personalDetails: PersonalDetails }
  | { success: false; error?: string };

function getErrorMessageFromUnknown(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Record<string, unknown>;
  const error = record.error;
  const message = record.message;
  if (typeof error === 'string' && error) return error;
  if (typeof message === 'string' && message) return message;
  return undefined;
}

export interface UserFilters {
  search: string;
  role: 'All' | 'Admin' | 'Editor' | 'Author';
  status: 'All' | 'Active' | 'Inactive';
}

interface ResponseShape {
  users: User[];
  pagination?: { page: number; limit: number; total: number; pages: number };
}

interface UserListProps {
  filters: UserFilters;
  onEditUser?: (user: User) => void;
  onDeleteUser?: (user: User) => void;
  onRefresh?: () => void;
}

export default function UserList({ filters, onEditUser, onDeleteUser }: UserListProps) {
  const [items, setItems] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [total, setTotal] = useState(0);
  const { showToast, removeToast, toasts } = useToast();
  const { data: session } = useSession();
  
  // Profile view modal state
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [_selectedUserForView, setSelectedUserForView] = useState<User | null>(null);
  const [profileUserInfo, setProfileUserInfo] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
  const [profilePersonalDetails, setProfilePersonalDetails] = useState<{
    id: string;
    userId: string;
    avatar: string | null;
    firstName: string;
    lastName: string;
    designation: string;
    officeEmail: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  } | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  const memoFilters = useMemo(() => filters, [filters]);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const limit = '50';
      const params = new URLSearchParams({ page: String(page), limit });
      if (memoFilters.search) params.append('search', memoFilters.search);
      if (memoFilters.role !== 'All') params.append('role', memoFilters.role);
      if (memoFilters.status !== 'All') params.append('status', memoFilters.status);
      const res = await fetch(`/api/admin/users?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load users');
      const data: ResponseShape = await res.json();
      setItems(data.users);
      setPages(data.pagination?.pages || 1);
      setTotal(data.pagination?.total || 0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load users');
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

  const handleDelete = (id: string) => {
    const user = items.find(u => u.id === id);
    const isCurrentUser = session?.user?.email === user?.email;
    
    if (isCurrentUser) {
      showToast('You cannot delete your own account', 'error');
      return;
    }

    if (onDeleteUser && user) {
      onDeleteUser(user);
    }
  };

  const handleViewProfile = async (user: User) => {
    setSelectedUserForView(user);
    setIsProfileModalOpen(true);
    setLoadingProfile(true);
    setProfileUserInfo(null);
    setProfilePersonalDetails(null);

    try {
      const data = await fetchJson<PersonalDetailsResponse>(`/api/admin/users/${user.id}/personal-details`, { cache: 'no-store' });

      if (data.success) {
        setProfileUserInfo(data.user);
        setProfilePersonalDetails(data.personalDetails);
      } else {
        showToast(getErrorMessageFromUnknown(data as unknown) || 'Failed to load user profile', 'error');
        setIsProfileModalOpen(false);
      }
    } catch (err) {
      console.error('Error fetching user profile:', err);
      if (err instanceof FetchError) {
        showToast(getErrorMessageFromUnknown(err.data) || err.message || 'Failed to load user profile', 'error');
      } else {
        showToast('Failed to load user profile', 'error');
      }
      setIsProfileModalOpen(false);
    } finally {
      setLoadingProfile(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const getRoleBadgeColor = (role: string): 'red' | 'purple' | 'indigo' | 'gray' => {
    switch (role) {
      case 'Admin':
        return 'red';
      case 'Editor':
        return 'purple';
      case 'Author':
        return 'indigo';
      default:
        return 'gray';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Admin':
        return User;
      case 'Editor':
        return User;
      case 'Author':
        return UserCheck;
      default:
        return User;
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
              Loading Users...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching users from the database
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
            <User className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Users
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
              {memoFilters.search || memoFilters.status !== 'All' ? (
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Users Match Your Filters
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Try adjusting your search terms or filters to find what you&apos;re looking for.
                  </Text>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center gap-3">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <User className="h-6 w-6 text-gray-400" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Users Found
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Get started by creating your first user account.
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
              <Text weight="bold" size="2" className="text-gray-900">User</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Role</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Status</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-900">Last Login</Text>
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
          {items.map((user) => {
            const dateInfo = formatDate(user.createdAt);
            const isCurrentUser = session?.user?.email === user.email;
            const RoleIcon = getRoleIcon(user.role);

            return (
              <Table.Row key={user.id} className="hover:bg-gray-50">
                <Table.Cell>
                  <Flex gap="3" align="center">
                    <Avatar.Root className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-blue-100">
                      <Avatar.Fallback className="text-sm font-medium">
                        {user.avatar || user.name.charAt(0).toUpperCase()}
                      </Avatar.Fallback>
                    </Avatar.Root>
                    <Box className="min-w-0 flex-1">
                      <Text weight="medium" className="text-gray-900 block truncate">
                        {user.name}
                        {isCurrentUser && (
                          <Badge variant="soft" color="blue" size="1" className="ml-2">
                            You
                          </Badge>
                        )}
                      </Text>
                      <Text size="1" color="gray" className="truncate mt-1">
                        {user.email}
                      </Text>
                    </Box>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Badge variant="soft" color={getRoleBadgeColor(user.role)} size="2">
                    <RoleIcon className="h-3 w-3 inline mr-1" />
                    {user.role}
                  </Badge>
                </Table.Cell>
                <Table.Cell>
                  <Badge
                    variant="soft"
                    color={user.status === 'Active' ? 'green' : 'gray'}
                    size="2"
                  >
                    {user.status === 'Active' ? (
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
                  {user.lastLogin ? (
                    <Flex gap="1" align="center">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <Text size="2">{formatDate(user.lastLogin).date}</Text>
                    </Flex>
                  ) : (
                    <Text size="2" color="gray">Never</Text>
                  )}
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
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewProfile(user);
                      }}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-green-200 px-2 py-1.5 text-sm font-semibold text-green-700 shadow-sm transition-all duration-200 hover:bg-green-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                      title="View user profile"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-green-600 group-hover:bg-green-100 transition-colors">
                        <Eye className="h-3 w-3" />
                      </div>
                      <span>View</span>
                    </button>
                    {onEditUser && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditUser(user);
                        }}
                        className="group inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-2 py-1.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer"
                      >
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                          <Pencil className="h-3 w-3" />
                        </div>
                        <span>Edit</span>
                      </button>
                    )}
                    {onDeleteUser && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(user.id);
                        }}
                        disabled={isCurrentUser}
                        className="group inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2 py-1.5 text-sm font-semibold text-red-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        title={isCurrentUser ? "Cannot delete your own account" : "Delete user"}
                      >
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600 group-hover:bg-red-100 transition-colors">
                          <Trash2 className="h-3 w-3" />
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

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* User Profile Card Modal */}
      <UserProfileCardModal
        isOpen={isProfileModalOpen}
        onClose={() => {
          setIsProfileModalOpen(false);
          setSelectedUserForView(null);
          setProfileUserInfo(null);
          setProfilePersonalDetails(null);
        }}
        userInfo={profileUserInfo}
        personalDetails={profilePersonalDetails}
        loading={loadingProfile}
      />
    </div>
  );
}
