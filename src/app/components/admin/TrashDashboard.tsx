"use client"
import { useRBAC } from '@/app/components/admin/RBACGuard';
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { BookOpen, Calendar, FileText, HelpCircle, Megaphone, MessageSquare, Newspaper, RefreshCw, Tag as TagIcon, Trash2, User, Users } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import TrashContentTable from './TrashContentTable';

interface DeletedItem {
  _id: string;
  title: string;
  slug?: string;
  author?: string;
  editor?: string;
  itemType: 'Blog' | 'News-PR' | 'News & PR' | 'Thought Leadership' | 'FAQ' | 'Testimonial' | 'Category';
  deletedAt: string;
  deletedBy?: string;
  featuredImage?: string;
  tags?: string[];
  postType?: string;
}

interface GroupedTrash {
  blogs: DeletedItem[];
  'news-pr': DeletedItem[];
  'press-releases': DeletedItem[];
  'thought-leadership': DeletedItem[];
  faqs: DeletedItem[];
  testimonials: DeletedItem[];
  categories: DeletedItem[];
}

interface TrashDashboardProps {
  refreshKey?: number;
}

interface StatsResponse {
  totalDeleted: { value: string };
  deletedBlogs: { value: string };
  deletedNewsPr: { value: string };
  deletedThoughtLeadership: { value: string };
  deletedFAQs: { value: string };
  deletedTestimonials: { value: string };
  deletedCategories: { value: string };
  recentlyDeleted: { value: string };
}

export default function TrashDashboard({ refreshKey }: TrashDashboardProps) {
  const [grouped, setGrouped] = useState<GroupedTrash | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [authorFilter, setAuthorFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('All Time');
  const [authors, setAuthors] = useState<string[]>(['All']);
  const [restoring, setRestoring] = useState<string[]>([]);
  const [deleting, setDeleting] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'blogs' | 'news-pr' | 'press-releases' | 'thought-leadership' | 'testimonials' | 'faqs' | 'categories'>('blogs');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    variant: 'danger' | 'warning' | 'info';
    confirmText?: string;
    onConfirm: () => void | Promise<void>;
  } | null>(null);
  const { isAdmin } = useRBAC();
  const { showToast, removeToast, toasts } = useToast();

  // Load authors from user management
  const loadAuthors = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        if (data.users && Array.isArray(data.users)) {
          const authorNames = data.users
            .filter((user: { refreshToken?: string; role: string; name: string }) =>
              user.refreshToken && ['Author', 'Editor', 'Admin'].includes(user.role)
            )
            .map((user: { name: string }) => user.name)
            .filter((name: string) => name && name.trim().length > 0);
          const allAuthors = ['All', ...authorNames];
          setAuthors(allAuthors);
        }
      }
    } catch (err) {
      console.warn('Failed to load authors from API:', err);
    }
  }, []);

  useEffect(() => {
    loadAuthors();
  }, [loadAuthors]);

  const fetchTrashItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/trash/list?limit=1000');
      if (!response.ok) throw new Error('Failed to load trash items');
      const data = await response.json();

      // Group items by type
      const grouped: GroupedTrash = {
        blogs: [],
        'news-pr': [],
        'press-releases': [],
        'thought-leadership': [],
        faqs: [],
        testimonials: [],
        categories: []
      };

      data.items.forEach((item: DeletedItem) => {
        if (item.itemType === 'Blog') {
          grouped.blogs.push(item);
        } else if (item.itemType === 'News & PR' || item.itemType === 'News-PR') {
          // Separate News and Press Releases based on postType or tags
          const isPressRelease = item.postType === 'Press Release' ||
            item.tags?.includes('Press Release') ||
            (item.tags && !item.tags.includes('News') && item.tags.some(tag => tag.toLowerCase().includes('press')));

          if (isPressRelease) {
            grouped['press-releases'].push(item);
          } else {
            grouped['news-pr'].push(item);
          }
        } else if (item.itemType === 'Thought Leadership') {
          grouped['thought-leadership'].push(item);
        } else if (item.itemType === 'FAQ') {
          grouped.faqs.push(item);
        } else if (item.itemType === 'Testimonial') {
          grouped.testimonials.push(item);
        } else if (item.itemType === 'Category') {
          grouped.categories.push(item);
        }
      });

      setGrouped(grouped);

      // Extract unique authors from trash items and update authors list
      const allAuthorsFromTrash = new Set<string>();
      data.items.forEach((item: DeletedItem) => {
        if (item.author && item.author.trim()) {
          allAuthorsFromTrash.add(item.author);
        }
      });
      
      // Merge with existing authors from users API
      setAuthors(prevAuthors => {
        const combinedAuthors = new Set(['All']);
        prevAuthors.forEach(author => {
          if (author !== 'All') combinedAuthors.add(author);
        });
        allAuthorsFromTrash.forEach(author => combinedAuthors.add(author));
        
        const sortedAuthors = Array.from(combinedAuthors).sort((a, b) => {
          if (a === 'All') return -1;
          if (b === 'All') return 1;
          return a.localeCompare(b);
        });
        
        return sortedAuthors.length > 1 ? sortedAuthors : prevAuthors;
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load trash items');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/trash/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch trash stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch trash stats');
      }

      setStats(data.stats);
    } catch (err) {
      console.error('Failed to fetch trash stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTrashItems();
    fetchStats();
  }, [fetchTrashItems, fetchStats, refreshKey]);

  useEffect(() => {
    const handleTrashRefresh = () => {
      fetchTrashItems();
      fetchStats();
    };

    window.addEventListener('trash-refresh', handleTrashRefresh);
    return () => {
      window.removeEventListener('trash-refresh', handleTrashRefresh);
    };
  }, [fetchTrashItems, fetchStats]);

  // Filter items based on search term, author, and date
  const filterItems = useMemo(() => {
    if (!grouped) return null;

    const lowerSearch = searchTerm.toLowerCase();
    const now = new Date();
    let dateFilterStart: Date | null = null;
    let dateFilterEnd: Date | null = null;

    // Calculate date range
    if (dateRangeFilter !== 'All Time') {
      dateFilterEnd = new Date(now);
      switch (dateRangeFilter) {
        case 'Last 7 Days':
          dateFilterStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'Last 30 Days':
          dateFilterStart = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case 'Last 90 Days':
          dateFilterStart = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          break;
        case 'Last Year':
          dateFilterStart = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
          break;
      }
    }

    const filterItem = (item: DeletedItem) => {
      // Search filter
      const matchesSearch = !searchTerm.trim() || 
        item.title.toLowerCase().includes(lowerSearch) ||
        (item.slug && item.slug.toLowerCase().includes(lowerSearch)) ||
        (item.author && item.author.toLowerCase().includes(lowerSearch)) ||
        (item.editor && item.editor.toLowerCase().includes(lowerSearch)) ||
        (item.tags && item.tags.some(tag => tag.toLowerCase().includes(lowerSearch)));

      // Author filter
      const matchesAuthor = authorFilter === 'All' || 
        (item.author && item.author === authorFilter) ||
        (item.editor && item.editor === authorFilter);

      // Date filter
      let matchesDate = true;
      if (dateFilterStart && dateFilterEnd) {
        const deletedDate = new Date(item.deletedAt);
        matchesDate = deletedDate >= dateFilterStart && deletedDate <= dateFilterEnd;
      }

      return matchesSearch && matchesAuthor && matchesDate;
    };

    return {
      blogs: grouped.blogs.filter(filterItem),
      'news-pr': grouped['news-pr'].filter(filterItem),
      'press-releases': grouped['press-releases'].filter(filterItem),
      'thought-leadership': grouped['thought-leadership'].filter(filterItem),
      faqs: grouped.faqs.filter(filterItem),
      testimonials: grouped.testimonials.filter(filterItem),
      categories: grouped.categories.filter(filterItem)
    };
  }, [grouped, searchTerm, authorFilter, dateRangeFilter]);

  const handleRestore = async (itemId: string, itemType?: string) => {
    // Find the item to get its type
    const allItems = [
      ...(grouped?.blogs || []),
      ...(grouped?.['news-pr'] || []),
      ...(grouped?.['press-releases'] || []),
      ...(grouped?.['thought-leadership'] || []),
      ...(grouped?.faqs || []),
      ...(grouped?.testimonials || []),
      ...(grouped?.categories || []),
    ];
    const item = allItems.find(i => i._id === itemId);
    const type = itemType || item?.itemType || 'Category';

    setConfirmDialog({
      open: true,
      title: 'Restore Item',
      description: 'Are you sure you want to restore this item? This will move it back to its original location and make it visible again.',
      variant: 'info',
      onConfirm: async () => {
        setRestoring(prev => [...prev, itemId]);
        try {
          // Call restore API - encode itemType to handle special characters like '&'
          const encodedType = encodeURIComponent(type);
          const response = await fetch(`/api/admin/trash/${itemId}/restore?itemType=${encodedType}`, {
            method: 'POST',
          });

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Failed to restore item' }));
            throw new Error(errorData.error || 'Failed to restore item');
          }

          const data = await response.json();
          if (data.success) {
            // Refresh trash items list
            await fetchTrashItems();

            // Trigger trash stats refresh
            window.dispatchEvent(new CustomEvent('trash-refresh'));

            // Trigger item-type specific refreshes
            if (type === 'Category') {
              window.dispatchEvent(new CustomEvent('category-refresh'));
            }
            if (type === 'Testimonial') {
              window.dispatchEvent(new CustomEvent('testimonial-refresh'));
            }
            if (type === 'Blog') {
              window.dispatchEvent(new CustomEvent('blog-refresh'));
            }
            if (type === 'Thought Leadership') {
              window.dispatchEvent(new CustomEvent('thought-leadership-refresh'));
            }
            if (type === 'News & PR' || type === 'News-PR') {
              window.dispatchEvent(new CustomEvent('news-pr-refresh'));
            }

            // Show success message
            showToast('Item restored successfully!', 'success');
          } else {
            throw new Error(data.error || 'Failed to restore item');
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to restore item';
          setError(errorMessage);
          showToast(errorMessage, 'error');
        } finally {
          setRestoring(prev => prev.filter(id => id !== itemId));
        }
      }
    });
  };

  const handlePermanentDelete = async (itemId: string, itemType?: string) => {
    // Find the item to get its type
    const allItems = [
      ...(grouped?.blogs || []),
      ...(grouped?.['news-pr'] || []),
      ...(grouped?.['press-releases'] || []),
      ...(grouped?.['thought-leadership'] || []),
      ...(grouped?.faqs || []),
      ...(grouped?.testimonials || []),
      ...(grouped?.categories || []),
    ];
    const item = allItems.find(i => i._id === itemId);
    const type = itemType || item?.itemType || 'Category';

    setConfirmDialog({
      open: true,
      title: 'Permanently Delete Item',
      description: 'Are you sure you want to permanently delete this item? This action cannot be undone and the item will be completely removed from the database.',
      variant: 'danger',
      confirmText: 'Yes, Delete Permanently',
      onConfirm: async () => {
        setDeleting(prev => [...prev, itemId]);
        try {
          // Call permanent delete API
          const encodedType = encodeURIComponent(type);
          const response = await fetch(`/api/admin/trash/${itemId}?itemType=${encodedType}`, {
            method: 'DELETE',
          });

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Failed to delete item' }));
            throw new Error(errorData.error || 'Failed to permanently delete item');
          }

          const data = await response.json();
          if (data.success) {
            // Refresh trash items list
            await fetchTrashItems();

            // Trigger trash stats refresh
            window.dispatchEvent(new CustomEvent('trash-refresh'));

            if (type === 'Testimonial') {
              window.dispatchEvent(new CustomEvent('testimonial-refresh'));
            }
            if (type === 'Thought Leadership') {
              window.dispatchEvent(new CustomEvent('thought-leadership-refresh'));
            }

            // Show success message
            showToast('Item permanently deleted successfully!', 'success');
          } else {
            throw new Error(data.error || 'Failed to permanently delete item');
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to permanently delete item';
          setError(errorMessage);
          showToast(errorMessage, 'error');
        } finally {
          setDeleting(prev => prev.filter(id => id !== itemId));
        }
      }
    });
  };

  const handleBulkRestore = async (itemIds: string[], itemType: string) => {
    setConfirmDialog({
      open: true,
      title: 'Restore Multiple Items',
      description: `Are you sure you want to restore ${itemIds.length} item(s)? This will move them back to their original locations and make them visible again.`,
      variant: 'info',
      confirmText: `Yes, Restore ${itemIds.length} Item(s)`,
      onConfirm: async () => {
        setRestoring(prev => [...prev, ...itemIds]);
        try {
          const response = await fetch('/api/admin/trash/bulk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'restore',
              itemIds,
              itemType
            })
          });

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Failed to restore items' }));
            throw new Error(errorData.error || 'Failed to restore items');
          }

          const data = await response.json();
          if (data.success) {
            await fetchTrashItems();
            window.dispatchEvent(new CustomEvent('trash-refresh'));
            if (itemType === 'Category') {
              window.dispatchEvent(new CustomEvent('category-refresh'));
            }
            if (itemType === 'Testimonial') {
              window.dispatchEvent(new CustomEvent('testimonial-refresh'));
            }
            if (itemType === 'Blog') {
              window.dispatchEvent(new CustomEvent('blog-refresh'));
            }
            if (itemType === 'Thought Leadership') {
              window.dispatchEvent(new CustomEvent('thought-leadership-refresh'));
            }
            if (itemType === 'News & PR' || itemType === 'News-PR') {
              window.dispatchEvent(new CustomEvent('news-pr-refresh'));
            }

            // Show success message
            showToast(`${itemIds.length} item(s) restored successfully!`, 'success');
          } else {
            throw new Error(data.error || 'Failed to restore items');
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to restore items';
          setError(errorMessage);
          showToast(errorMessage, 'error');
        } finally {
          setRestoring(prev => prev.filter(id => !itemIds.includes(id)));
        }
      }
    });
  };

  const handleBulkDelete = async (itemIds: string[], itemType: string) => {
    setConfirmDialog({
      open: true,
      title: 'Permanently Delete Multiple Items',
      description: `Are you sure you want to permanently delete ${itemIds.length} item(s)? This action cannot be undone and all selected items will be completely removed from the database.`,
      variant: 'danger',
      confirmText: `Yes, Delete ${itemIds.length} Item(s) Permanently`,
      onConfirm: async () => {
        setDeleting(prev => [...prev, ...itemIds]);
        try {
          const response = await fetch('/api/admin/trash/bulk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'delete',
              itemIds,
              itemType
            })
          });

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Failed to delete items' }));
            throw new Error(errorData.error || 'Failed to permanently delete items');
          }

          const data = await response.json();
          if (data.success) {
            await fetchTrashItems();
            window.dispatchEvent(new CustomEvent('trash-refresh'));
            if (itemType === 'Testimonial') {
              window.dispatchEvent(new CustomEvent('testimonial-refresh'));
            }
            if (itemType === 'Thought Leadership') {
              window.dispatchEvent(new CustomEvent('thought-leadership-refresh'));
            }
            if (itemType === 'News & PR' || itemType === 'News-PR') {
              window.dispatchEvent(new CustomEvent('news-pr-refresh'));
            }

            // Show success message
            showToast(`${itemIds.length} item(s) permanently deleted successfully!`, 'success');
          } else {
            throw new Error(data.error || 'Failed to permanently delete items');
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to permanently delete items';
          setError(errorMessage);
          showToast(errorMessage, 'error');
        } finally {
          setDeleting(prev => prev.filter(id => !itemIds.includes(id)));
        }
      }
    });
  };

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Trash2 className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Trash Items
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={() => fetchTrashItems()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  const getItemCount = (key: keyof GroupedTrash): number => {
    const data = filterItems || grouped;
    if (!data) return 0;
    return data[key]?.length || 0;
  };

  const getValue = (key: keyof StatsResponse) => {
    if (!stats) return 0;
    const rawValue = stats[key]?.value;
    const parsed = Number(rawValue);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const statCards = [
    {
      key: 'totalDeleted' as keyof StatsResponse,
      label: 'Total Deleted',
      value: getValue('totalDeleted'),
      icon: Trash2,
      iconBg: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'bg-red-500',
      showLoader: true
    },
    {
      key: 'deletedBlogs' as keyof StatsResponse,
      label: 'Deleted Blogs',
      value: getValue('deletedBlogs'),
      icon: BookOpen,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'deletedNewsPr' as keyof StatsResponse,
      label: 'Deleted News-PR',
      value: getValue('deletedNewsPr'),
      icon: Newspaper,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'deletedThoughtLeadership' as keyof StatsResponse,
      label: 'Deleted Thought Leadership',
      value: getValue('deletedThoughtLeadership'),
      icon: FileText,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    },
    {
      key: 'deletedTestimonials' as keyof StatsResponse,
      label: 'Deleted Testimonials',
      value: getValue('deletedTestimonials'),
      icon: Users,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'deletedCategories' as keyof StatsResponse,
      label: 'Deleted Categories',
      value: getValue('deletedCategories'),
      icon: TagIcon,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'bg-orange-500',
      showLoader: true
    }
  ];

  const totalItems = grouped
    ? (grouped.blogs?.length || 0) + 
      (grouped['news-pr']?.length || 0) + 
      (grouped['press-releases']?.length || 0) +
      (grouped['thought-leadership']?.length || 0) +
      (grouped.faqs?.length || 0) +
      (grouped.testimonials?.length || 0) +
      (grouped.categories?.length || 0)
    : 0;

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header + Stats */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-xl  text-gray-900 tracking-tight">
                  Manage <span className="text-blue-600">Trash</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                View and restore deleted items. Items in trash can be recovered or permanently deleted.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalItems.toLocaleString()}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              const displayValue = card.showLoader === false
                ? card.value.toLocaleString()
                : statsLoading
                  ? '--'
                  : card.value.toLocaleString();

              return (
                <div
                  key={card.key}
                  className="group rounded-md border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                  style={{
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                >
                  {/* Left border - 2/3 height, centered */}
                  <div
                    className={`absolute left-0 top-1/2 -translate-y-1/2 ${card.borderColor}`}
                    style={{
                      width: '2px',
                      height: '66.67%',
                      borderRadius: '0 2px 2px 0',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{card.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                    </div>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-sm ${card.iconBg} ${card.iconColor} shadow-sm transition-colors group-hover:scale-105 border border-gray-200 p-1`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  {statsError && (
                    <p className="text-[11px] text-red-500 mt-2">Stats unavailable</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <Tabs.Root value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)} className="w-full">
        <div className="p-6 bg-white">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            {/* Search & Filters with Integrated Tabs */}
            <div className="px-5 py-4 border-b border-gray-100">
              <div className="space-y-4">
                {/* Tabs styled like Create Content button */}
                <div className="flex items-center gap-3 flex-wrap">
                  <Tabs.List
                    className="inline-flex items-center gap-2"
                    aria-label="Trash content types"
                  >
                    <Tabs.Trigger
                      value="blogs"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'blogs' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'blogs' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <BookOpen className="h-3.5 w-3.5" />
                      </div>
                      <span>Blogs</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'blogs' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('blogs')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="news-pr"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'news-pr' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'news-pr' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Newspaper className="h-3.5 w-3.5" />
                      </div>
                      <span>News</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'news-pr' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('news-pr')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="press-releases"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'press-releases' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'press-releases' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Megaphone className="h-3.5 w-3.5" />
                      </div>
                      <span>Press Releases</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'press-releases' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('press-releases')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="thought-leadership"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'thought-leadership' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'thought-leadership' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <FileText className="h-3.5 w-3.5" />
                      </div>
                      <span>Thought Leadership</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'thought-leadership' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('thought-leadership')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="testimonials"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'testimonials' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'testimonials' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <MessageSquare className="h-3.5 w-3.5" />
                      </div>
                      <span>Testimonials</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'testimonials' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('testimonials')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="faqs"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'faqs' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'faqs' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <HelpCircle className="h-3.5 w-3.5" />
                      </div>
                      <span>FAQs</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'faqs' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('faqs')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="categories"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'categories' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'categories' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <TagIcon className="h-3.5 w-3.5" />
                      </div>
                      <span>Categories</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'categories' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('categories')}
                        </span>
                      )}
                    </Tabs.Trigger>
                  </Tabs.List>
                </div>

                {/* Search and Filter Controls */}
                <div className="flex items-center gap-4 flex-wrap justify-between">
                  <div className="w-1/2 min-w-[160px]">
                    <SearchBar
                      value={searchTerm}
                      onChange={setSearchTerm}
                      placeholder="Search deleted items by title, content, or tags..."
                    />
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <GlassmorphicSelect
                        value={authorFilter}
                        onChange={setAuthorFilter}
                        options={authors.map(author => ({ value: author, label: author }))}
                        placeholder="All Authors"
                        className="min-w-[160px]"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <GlassmorphicSelect
                        value={dateRangeFilter}
                        onChange={setDateRangeFilter}
                        options={[
                          { value: 'All Time', label: 'All Time' },
                          { value: 'Last 7 Days', label: 'Last 7 Days' },
                          { value: 'Last 30 Days', label: 'Last 30 Days' },
                          { value: 'Last 90 Days', label: 'Last 90 Days' },
                          { value: 'Last Year', label: 'Last Year' }
                        ]}
                        className="min-w-[160px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Table Content */}
            <div className="px-5 py-5">
              {/* Blogs Tab Content */}
              <Tabs.Content
                value="blogs"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="Blogs"
                  items={filterItems?.blogs || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>

              {/* News Tab Content */}
              <Tabs.Content
                value="news-pr"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="News"
                  items={filterItems?.['news-pr'] || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>

              {/* Press Releases Tab Content */}
              <Tabs.Content
                value="press-releases"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="Press Releases"
                  items={filterItems?.['press-releases'] || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>

              {/* Thought Leadership Tab Content */}
              <Tabs.Content
                value="thought-leadership"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="Thought Leadership"
                  items={filterItems?.['thought-leadership'] || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>

              {/* Testimonials Tab Content */}
              <Tabs.Content
                value="testimonials"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="Testimonials"
                  items={filterItems?.testimonials || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>

              {/* FAQs Tab Content */}
              <Tabs.Content
                value="faqs"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="FAQs"
                  items={filterItems?.faqs || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>

              {/* Categories Tab Content */}
              <Tabs.Content
                value="categories"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TrashContentTable
                  title="Categories"
                  items={filterItems?.categories || []}
                  loading={loading}
                  onRestore={handleRestore}
                  onPermanentDelete={handlePermanentDelete}
                  onBulkRestore={handleBulkRestore}
                  onBulkDelete={handleBulkDelete}
                  restoring={restoring}
                  deleting={deleting}
                  isAdmin={isAdmin()}
                />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>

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
          title={confirmDialog.title}
          description={confirmDialog.description}
          variant={confirmDialog.variant}
          confirmText={confirmDialog.confirmText || 'Confirm'}
          onConfirm={confirmDialog.onConfirm}
          loading={restoring.length > 0 || deleting.length > 0}
        />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Box>
  );
}

