"use client"
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { BookOpen, FileText, Filter, Newspaper, Plus, RefreshCw, Tag } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import type { CategoryFilters } from './CategoryFilters';
import CategoryList from './CategoryList';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  type?: 'news' | 'blogs' | 'thought & leadership';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface GroupedCategories {
  blogs: Category[];
  news: Category[];
  'thought & leadership': Category[];
  uncategorized: Category[];
}

interface CategoryDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function CategoryDashboard({ refreshKey, onRefresh }: CategoryDashboardProps) {
  const [grouped, setGrouped] = useState<GroupedCategories | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'blogs' | 'news' | 'thought-leadership'>('blogs');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    blogs: 0,
    news: 0,
    thoughtLeadership: 0
  });

  const fetchGroupedCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/categories?limit=100');
      if (!res.ok) throw new Error('Failed to load categories');
      const data = await res.json();

      // Group categories by type
      const groups: GroupedCategories = {
        blogs: [],
        news: [],
        'thought & leadership': [],
        uncategorized: []
      };

      data.categories.forEach((cat: Category) => {
        if (cat.type) {
          if (groups[cat.type as keyof GroupedCategories]) {
            groups[cat.type as keyof GroupedCategories].push(cat);
          }
        } else {
          groups.uncategorized.push(cat);
        }
      });

      setGrouped(groups);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/categories/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch category stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch category stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        const parsed = Number(rawValue);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      setStatusStats({
        total: getValue('totalCategories'),
        active: getValue('activeCategories'),
        inactive: getValue('inactiveCategories'),
        blogs: getValue('blogsCategories'),
        news: getValue('newsCategories'),
        thoughtLeadership: getValue('thoughtLeadershipCategories')
      });
    } catch (err) {
      console.error('Failed to fetch category stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Refresh function that can be called from child components
  const refresh = useCallback(() => {
    setInternalRefreshKey(prev => prev + 1);
    fetchGroupedCategories();
    if (onRefresh) {
      onRefresh();
    }
  }, [fetchGroupedCategories, onRefresh]);

  useEffect(() => {
    fetchGroupedCategories();
  }, [fetchGroupedCategories, refreshKey, internalRefreshKey, searchTerm, statusFilter]);

  useEffect(() => {
    fetchStatusCounts();
  }, [fetchStatusCounts, refreshKey, internalRefreshKey]);

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Tag className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Categories
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={() => fetchGroupedCategories()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  const getItemCount = (key: keyof GroupedCategories): number => {
    if (!grouped) return 0;
    return grouped[key]?.length || 0;
  };

  // Create filters for each tab
  const blogsFilters: CategoryFilters = { search: searchTerm, status: statusFilter, type: 'blogs' };
  const newsFilters: CategoryFilters = { search: searchTerm, status: statusFilter, type: 'news' };
  const thoughtLeadershipFilters: CategoryFilters = { search: searchTerm, status: statusFilter, type: 'thought & leadership' };

  const statCards = [
    {
      key: 'total',
      label: 'Total Categories',
      value: statusStats.total,
      icon: Tag,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'active',
      label: 'Active Categories',
      value: statusStats.active,
      icon: BookOpen,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'inactive',
      label: 'Inactive Categories',
      value: statusStats.inactive,
      icon: FileText,
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-700',
      borderColor: 'bg-gray-500',
      showLoader: true
    },
    {
      key: 'blogs',
      label: 'Blogs',
      value: statusStats.blogs,
      icon: BookOpen,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'news',
      label: 'News',
      value: statusStats.news,
      icon: Newspaper,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'bg-orange-500',
      showLoader: true
    },
    {
      key: 'thoughtLeadership',
      label: 'Thought & Leadership',
      value: statusStats.thoughtLeadership,
      icon: FileText,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    }
  ];

  const totalCategories = grouped
    ? (grouped.blogs?.length || 0) + (grouped.news?.length || 0) + (grouped['thought & leadership']?.length || 0)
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
                  Manage <span className="text-blue-600">Categories</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Organize and manage your categories by content type from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalCategories.toLocaleString()}
              </Badge>
              <Link
                href="/admin/categories/new"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Add Category</span>
              </Link>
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
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
              <div className="space-y-4">
                {/* Tabs styled like Create Content button */}
                <div className="flex items-center gap-3 flex-wrap">
                  <Tabs.List
                    className="inline-flex items-center gap-2"
                    aria-label="Category content types"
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
                      value="news"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'news' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'news' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Newspaper className="h-3.5 w-3.5" />
                      </div>
                      <span>News</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'news' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('news')}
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
                      <span>PR & Thought Leadership</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'thought-leadership' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('thought & leadership')}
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
                      placeholder="Search categories by name or description..."
                    />
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-400" />
                      <GlassmorphicSelect
                        value={statusFilter}
                        onChange={(value) => setStatusFilter(value as typeof statusFilter)}
                        options={[
                          { value: 'all', label: 'All Status' },
                          { value: 'active', label: 'Active' },
                          { value: 'inactive', label: 'Inactive' }
                        ]}
                        className="min-w-[140px]"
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
                <CategoryList filters={blogsFilters} onRefresh={refresh} />
              </Tabs.Content>

              {/* News Tab Content */}
              <Tabs.Content
                value="news"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <CategoryList filters={newsFilters} onRefresh={refresh} />
              </Tabs.Content>

              {/* PR & Thought Leadership Tab Content */}
              <Tabs.Content
                value="thought-leadership"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <CategoryList filters={thoughtLeadershipFilters} onRefresh={refresh} />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </Box>
  );
}

