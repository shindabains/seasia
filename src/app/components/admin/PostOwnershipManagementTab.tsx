"use client"
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Dialog from '@radix-ui/react-dialog';
import { Badge, Box, Flex, Table } from '@radix-ui/themes';
import {
  FileText,
  Loader2,
  User,
  X,
  Eye,
  Save,
  Lock,
  Calendar,
  Image as ImageIcon
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getPublicImageUrl } from '@/lib/utils/image-url';
import { FetchError, fetchJson } from '@/lib/utils/fetchJson';
type OwnershipUpdateResponse =
  | { success: true }
  | { success: false; error?: string; message?: string };

function getErrorMessageFromUnknown(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Record<string, unknown>;
  const error = record.error;
  const message = record.message;
  if (typeof error === 'string' && error) return error;
  if (typeof message === 'string' && message) return message;
  return undefined;
}


type PostType = 'blog' | 'news-pr' | 'thought';

interface Post {
  id: string;
  postId: string;
  postType: PostType;
  title: string;
  author: string;
  editor: string;
  status: string;
  createdByRole?: 'Author' | 'Editor' | 'Admin';
  createdAt?: Date;
  updatedAt?: Date;
  slug?: string;
  featuredImage?: string;
  publishDate?: string;
}

interface UserOption {
  id: string;
  name: string;
  email: string;
  role: 'Author' | 'Editor' | 'Admin';
}

interface AuthorOption {
  id: string;
  name: string;
  fullName: string;
}

export default function PostOwnershipManagementTab() {
  const { data: _session } = useSession();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | string>('All');
  const [moduleFilter, setModuleFilter] = useState<'all' | PostType>('all');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [availableUsers, setAvailableUsers] = useState<UserOption[]>([]);
  const [availableAuthors, setAvailableAuthors] = useState<AuthorOption[]>([]);
  const [selectedAuthor, setSelectedAuthor] = useState('');
  const [selectedEditor, setSelectedEditor] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState<'Author' | 'Editor' | 'Admin'>('Admin');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Load posts
  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (moduleFilter !== 'all') {
        params.append('postType', moduleFilter);
      }
      if (searchTerm) {
        params.append('search', searchTerm);
      }
      if (statusFilter !== 'All') {
        params.append('status', statusFilter);
      }

      const res = await fetch(`/api/admin/posts/ownership?${params.toString()}`, {
        cache: 'no-store'
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to load posts');
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.posts)) {
        setPosts(data.posts);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, [moduleFilter, searchTerm, statusFilter]);

  // Load available editors (from users collection)
  const loadEditors = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/users?role=Editor&status=All&limit=1000');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.users)) {
          const editors = data.users
            .filter((user: { refreshToken?: boolean }) => user.refreshToken) // Active users
            .map((user: { id: string; name: string; email: string }) => ({
              id: user.id,
              name: user.name || user.email || 'Unnamed Editor',
              email: user.email || '',
              role: 'Editor' as const
            }));
          setAvailableUsers(editors);
        }
      }
    } catch (err) {
      console.warn('Failed to load editors:', err);
    }
  }, []);

  // Load available authors (from authors-official-data)
  const loadAuthors = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/authors/personal-data');
      if (response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.authors)) {
          const authorsList = data.authors
            .filter((author: { personalData?: { firstName?: string; lastName?: string } | null }) => {
              // Include authors that have personalData
              return author.personalData !== null && author.personalData !== undefined;
            })
            .map((author: { id: string; name: string; personalData?: { firstName?: string; lastName?: string } | null }) => {
              const firstName = author.personalData?.firstName?.trim() || '';
              const lastName = author.personalData?.lastName?.trim() || '';
              const fullName = `${firstName} ${lastName}`.trim();
              // Use fullName if available, otherwise fall back to author.name
              const displayName = fullName || author.name || '';
              return {
                id: author.id,
                name: author.name,
                fullName: displayName
              };
            })
            .filter((author: { fullName: string; name: string }) => {
              // Only filter out if both fullName and name are empty
              return author.fullName.trim().length > 0 || author.name.trim().length > 0;
            });
          setAvailableAuthors(authorsList);
        }
      }
    } catch (err) {
      console.warn('Failed to load authors:', err);
    }
  }, []);

  useEffect(() => {
    loadPosts();
    loadEditors();
    loadAuthors();
  }, [loadPosts, loadEditors, loadAuthors]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return posts.filter(post => {
      const matchesModule = moduleFilter === 'all' ? true : post.postType === moduleFilter;
      const matchesStatus = statusFilter === 'All' ? true : post.status === statusFilter;
      const matchesSearch =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.author.toLowerCase().includes(term) ||
        post.editor.toLowerCase().includes(term);
      return matchesModule && matchesStatus && matchesSearch;
    });
  }, [posts, searchTerm, statusFilter, moduleFilter]);

  // Get unique statuses for filter
  const uniqueStatuses = useMemo(() => {
    const statuses = new Set(posts.map(p => p.status));
    return Array.from(statuses).sort();
  }, [posts]);

  // Handle post click - open modal
  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    // Set initial values - check authors list and editors list separately
    // Also check if current author is an editor
    const authorInList = availableAuthors.find(a => a.fullName === post.author || a.name === post.author);
    const editorAsAuthor = availableUsers.find(u => u.name === post.author);
    const editorInList = availableUsers.find(u => u.name === post.editor);
    
    // Prefer author from authors list, but fall back to editor if found
    if (authorInList) {
      setSelectedAuthor(authorInList.fullName || authorInList.name);
    } else if (editorAsAuthor) {
      setSelectedAuthor(editorAsAuthor.name);
    } else {
      setSelectedAuthor('');
    }
    
    setSelectedEditor(editorInList ? editorInList.name : '');
    setSelectedOrigin(post.createdByRole || 'Admin');
    setIsModalOpen(true);
  };

  // Handle save - show password modal first
  const handleSave = () => {
    if (!selectedPost) return;
    if (!selectedAuthor || !selectedEditor) {
      setError('Please select both author and editor');
      return;
    }
    setShowPasswordModal(true);
    setPasswordError('');
    setAdminPassword('');
  };

  // Verify password and update
  const handlePasswordVerifyAndSave = async () => {
    if (!selectedPost || !adminPassword) {
      setPasswordError('Please enter your password');
      return;
    }

    setIsSaving(true);
    setPasswordError('');

    try {
      // Verify password
      await fetchJson('/api/auth/verify-password', {
        method: 'POST',
        body: { password: adminPassword },
        timeoutMs: 10000
      });

      // Update post ownership
      const data = await fetchJson<OwnershipUpdateResponse>('/api/admin/posts/ownership/update', {
        method: 'POST',
        timeoutMs: 15000,
        body: {
        postId: selectedPost.postId,
        postType: selectedPost.postType,
        author: selectedAuthor,
        editor: selectedEditor,
        createdByRole: selectedOrigin,
        password: adminPassword
        }
      });

      if (data.success) {
        // Close modals and reload
        setShowPasswordModal(false);
        setIsModalOpen(false);
        setSelectedPost(null);
        setAdminPassword('');
        await loadPosts();
        setError(null);
      }
    } catch (err: unknown) {
      if (err instanceof FetchError && err.status === 401) {
        setPasswordError('Invalid password. Please try again.');
      } else {
        const message =
          err instanceof FetchError
            ? (getErrorMessageFromUnknown(err.data) || err.message)
            : 'Failed to update post ownership';
        setPasswordError(message || 'Failed to update post ownership');
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Get post type label
  const getPostTypeLabel = (type: PostType) => {
    switch (type) {
      case 'blog':
        return 'Blog';
      case 'news-pr':
        return 'News & PR';
      case 'thought':
        return 'Thought Leadership';
      default:
        return type;
    }
  };

  // Get status badge color
  const getStatusColor = (status: string): 'green' | 'gray' | 'blue' => {
    switch (status) {
      case 'Published':
        return 'green';
      case 'Draft':
        return 'gray';
      case 'Scheduled':
        return 'blue';
      default:
        return 'gray';
    }
  };

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-xl text-gray-900 tracking-tight">
                  Post <span className="text-blue-600">Ownership Management</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Reassign roles and change post origin for all posts in the system.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="soft"
                color="gray"
                className="!px-4 !py-3 !rounded-md"
              >
                Total Posts: {filteredPosts.length}
              </Badge>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            {/* Module Filter */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all' as const, label: 'All' },
                { id: 'blog' as const, label: 'Blogs' },
                { id: 'news-pr' as const, label: 'News & PR' },
                { id: 'thought' as const, label: 'Thought Leadership' }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setModuleFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    moduleFilter === tab.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-md text-sm border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              {uniqueStatuses.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {/* Search */}
            <div className="flex-1 min-w-[200px]">
              <SearchBar
                value={searchTerm}
                onChange={(value) => setSearchTerm(value)}
                placeholder="Search posts, authors, editors..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="px-6 py-3 bg-red-50 border-b border-red-100">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell>Post</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Type</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Author</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Editor</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Published Date</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Origin</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {loading ? (
              <Table.Row>
                <Table.Cell colSpan={8} className="text-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto text-gray-400" />
                  <p className="text-sm text-gray-500 mt-2">Loading posts...</p>
                </Table.Cell>
              </Table.Row>
            ) : filteredPosts.length === 0 ? (
              <Table.Row>
                <Table.Cell colSpan={8} className="text-center py-8">
                  <p className="text-sm text-gray-500">No posts found</p>
                </Table.Cell>
              </Table.Row>
            ) : (
              filteredPosts.map(post => (
                <Table.Row key={post.id} className="hover:bg-gray-50">
                  <Table.Cell>
                    <Flex gap="3" align="center">
                       <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                         {post.featuredImage ? (
                           (() => {
                             const isRelative = post.featuredImage.startsWith('/');
                             const imageSrc = isRelative ? post.featuredImage : getPublicImageUrl(post.featuredImage);
                             return (
                               // eslint-disable-next-line @next/next/no-img-element
                               <img
                                 src={imageSrc}
                                 alt={post.title}
                                 className="w-full h-full object-cover"
                                 onError={(e) => {
                                   (e.target as HTMLImageElement).style.display = 'none';
                                   const parent = (e.target as HTMLImageElement).parentElement;
                                   if (parent) {
                                     parent.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200"><svg class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>';
                                   }
                                 }}
                               />
                             );
                           })()
                         ) : (
                           <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                             <ImageIcon className="h-6 w-6 text-gray-400" />
                           </div>
                         )}
                       </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate" title={post.title}>
                          {post.title}
                        </p>
                      </div>
                    </Flex>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge variant="soft" color="blue">
                      {getPostTypeLabel(post.postType)}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{post.author || '—'}</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{post.editor || '—'}</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge variant="soft" color={getStatusColor(post.status)}>
                      {post.status}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    {post.publishDate ? (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-gray-400" />
                        <span className="text-sm text-gray-700">
                          {new Date(post.publishDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </Table.Cell>
                  <Table.Cell>
                    <Badge
                      variant="soft"
                      color={
                        post.createdByRole === 'Author'
                          ? 'blue'
                          : post.createdByRole === 'Editor'
                            ? 'purple'
                            : 'gray'
                      }
                    >
                      {post.createdByRole || 'Admin'}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    <button
                      type="button"
                      onClick={() => handlePostClick(post)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Manage
                    </button>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table.Root>
      </div>

      {/* Post Details Modal */}
      <Dialog.Root open={isModalOpen && !showPasswordModal} onOpenChange={(open) => {
        if (!open) {
          setIsModalOpen(false);
          setSelectedPost(null);
        }
      }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl z-50 border border-gray-200 overflow-hidden flex flex-col">
            {selectedPost && (
              <>
                {/* Header */}
                <div className="px-6 py-5 bg-gradient-to-r from-blue-50 via-white to-purple-50 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                  <div className="flex-1 min-w-0">
                    <Dialog.Title className="text-xl font-semibold text-gray-900">
                      Post Ownership Management
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-gray-600 mt-1">
                      Reassign roles and change post origin
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="flex-shrink-0 text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all p-2 rounded-xl"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto bg-gray-50/60">
                  {/* Featured Image Card */}
                  {selectedPost.featuredImage && (
                    <div className="m-4 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                      <div className="relative">
                         <div className="h-44 md:h-60 w-full overflow-hidden bg-gray-100">
                           {(() => {
                             const isRelative = selectedPost.featuredImage!.startsWith('/');
                             const imageSrc = isRelative ? selectedPost.featuredImage! : getPublicImageUrl(selectedPost.featuredImage!);
                             return (
                               // eslint-disable-next-line @next/next/no-img-element
                               <img
                                 src={imageSrc}
                                 alt={selectedPost.title}
                                 className="w-full h-full object-cover"
                                 onError={(e) => {
                                   (e.target as HTMLImageElement).style.display = 'none';
                                   const parent = (e.target as HTMLImageElement).parentElement;
                                   if (parent) {
                                     parent.innerHTML = '<div class="h-full w-full flex items-center justify-center text-gray-400 text-xs">No featured image</div>';
                                   }
                                 }}
                               />
                             );
                           })()}
                         </div>
                        <div className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-medium text-gray-700 shadow-sm border border-gray-200">
                          <FileText className="h-3 w-3 mr-1" />
                          {getPostTypeLabel(selectedPost.postType)}
                        </div>
                      </div>
                      <div className="p-4 md:p-5 space-y-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                            Post title
                          </p>
                          <p className="text-sm md:text-lg font-semibold text-gray-900 leading-snug">
                            {selectedPost.title}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs md:text-sm">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                              Status
                            </p>
                            <p className="mt-0.5">
                              <Badge variant="soft" color={getStatusColor(selectedPost.status)}>
                                {selectedPost.status}
                              </Badge>
                            </p>
                          </div>
                          {selectedPost.publishDate && (
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                                Published Date
                              </p>
                              <p className="mt-0.5 text-gray-900 flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-gray-400" />
                                {new Date(selectedPost.publishDate).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                          )}
                        </div>
                        {selectedPost.slug && (
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                              Slug
                            </p>
                            <p className="mt-0.5 text-xs text-gray-700 font-mono break-all">
                              {selectedPost.slug}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Post Information (if no featured image) */}
                  {!selectedPost.featuredImage && (
                    <div className="m-4 rounded-xl border border-gray-200 bg-white shadow-sm p-4 md:p-5 space-y-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                          Post title
                        </p>
                        <p className="text-sm md:text-lg font-semibold text-gray-900 leading-snug">
                          {selectedPost.title}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs md:text-sm">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                            Post Type
                          </p>
                          <p className="mt-0.5 text-gray-900">
                            {getPostTypeLabel(selectedPost.postType)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                            Status
                          </p>
                          <p className="mt-0.5">
                            <Badge variant="soft" color={getStatusColor(selectedPost.status)}>
                              {selectedPost.status}
                            </Badge>
                          </p>
                        </div>
                      </div>
                      {selectedPost.slug && (
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                            Slug
                          </p>
                          <p className="mt-0.5 text-xs text-gray-700 font-mono break-all">
                            {selectedPost.slug}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Current Assignment */}
                  <div className="mx-4 mb-4 space-y-4">
                    <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 space-y-2 shadow-sm">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                        Current Assignment
                      </p>
                      <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 space-y-2 text-xs md:text-sm">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                              Current Author
                            </p>
                            <p className="mt-0.5 text-gray-900">{selectedPost.author || '—'}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                              Current Editor
                            </p>
                            <p className="mt-0.5 text-gray-900">{selectedPost.editor || '—'}</p>
                          </div>
                        </div>
                        <div className="pt-2 border-t border-gray-200">
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                            Current Origin
                          </p>
                          <Badge
                            variant="soft"
                            color={
                              selectedPost.createdByRole === 'Author'
                                ? 'blue'
                                : selectedPost.createdByRole === 'Editor'
                                  ? 'purple'
                                  : 'gray'
                            }
                          >
                            {selectedPost.createdByRole || 'Admin'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Change Assignment */}
                    <div className="rounded-xl border border-blue-100 bg-white px-4 py-3 space-y-3 shadow-sm">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                        Change Assignment
                      </p>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">
                            Select Author
                          </label>
                          <select
                            value={selectedAuthor}
                            onChange={(e) => setSelectedAuthor(e.target.value)}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="">
                              {selectedPost?.author && 
                               !availableAuthors.find(a => a.fullName === selectedPost.author || a.name === selectedPost.author) &&
                               !availableUsers.find(u => u.name === selectedPost.author)
                                ? `${selectedPost.author} (not in list)`
                                : 'Select an author'}
                            </option>
                            {/* Authors from authors-official-data */}
                            {availableAuthors.map(author => (
                              <option key={`author-${author.id}`} value={author.fullName || author.name}>
                                {author.fullName || author.name} (Author)
                              </option>
                            ))}
                            {/* Editors (can also be assigned as authors) */}
                            {availableUsers.map(editor => (
                              <option key={`editor-${editor.id}`} value={editor.name}>
                                {editor.name} {editor.email ? `(${editor.email})` : ''} (Editor)
                              </option>
                            ))}
                          </select>
                          {selectedPost?.author && 
                           !availableAuthors.find(a => a.fullName === selectedPost.author || a.name === selectedPost.author) &&
                           !availableUsers.find(u => u.name === selectedPost.author) && (
                            <p className="mt-1 text-[11px] text-amber-600">
                              Current author &quot;{selectedPost.author}&quot; is not in the active authors or editors list. Please select a new author.
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">
                            Select Editor
                          </label>
                          <select
                            value={selectedEditor}
                            onChange={(e) => setSelectedEditor(e.target.value)}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="">
                              {selectedPost?.editor && !availableUsers.find(u => u.name === selectedPost.editor)
                                ? `${selectedPost.editor} (not in list)`
                                : 'Select an editor'}
                            </option>
                            {availableUsers.map(user => (
                              <option key={user.id} value={user.name}>
                                {user.name} {user.email ? `(${user.email})` : ''}
                              </option>
                            ))}
                          </select>
                          {selectedPost?.editor && !availableUsers.find(u => u.name === selectedPost.editor) && (
                            <p className="mt-1 text-[11px] text-amber-600">
                              Current editor &quot;{selectedPost.editor}&quot; is not in the active users list. Please select a new editor.
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">
                            Change Post Origin
                          </label>
                          <select
                            value={selectedOrigin}
                            onChange={(e) => setSelectedOrigin(e.target.value as 'Author' | 'Editor' | 'Admin')}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="Author">Author</option>
                            <option value="Editor">Editor</option>
                            <option value="Admin">Admin</option>
                          </select>
                          <p className="mt-1 text-[11px] text-gray-500">
                            This changes the origin of creation for this post
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 border-t border-gray-200 bg-white flex justify-end gap-3 md:gap-4 flex-shrink-0">
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
                    >
                      Cancel
                    </button>
                  </Dialog.Close>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={!selectedAuthor || !selectedEditor}
                    className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Password Verification Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Verify Password</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowPasswordModal(false);
                  setAdminPassword('');
                  setPasswordError('');
                  // Don't close the main modal, just go back to it
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-6 space-y-4">
              <p className="text-sm text-gray-600">
                Please enter your password to confirm the ownership changes.
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setPasswordError('');
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your password"
                  autoFocus
                />
                {passwordError && (
                  <p className="mt-1 text-sm text-red-600">{passwordError}</p>
                )}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowPasswordModal(false);
                  setAdminPassword('');
                  setPasswordError('');
                  // Don't close the main modal, just go back to it
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePasswordVerifyAndSave}
                disabled={isSaving || !adminPassword}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Confirm & Save
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </Box>
  );
}

