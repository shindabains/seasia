"use client"
import { useRBAC } from '@/app/components/admin/RBACGuard';
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Button, Text } from '@radix-ui/themes';
import { BookOpen, FileText, Filter, HelpCircle, Loader2, Plus, RefreshCw, RotateCw } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import type { FAQFilters } from './FAQFilters';
import FAQList from './FAQList';

interface FAQDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function FAQDashboard({ refreshKey, onRefresh }: FAQDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [authorFilter, setAuthorFilter] = useState<string>('All');
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'blogs' | 'thought-leadership'>('blogs');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    blogs: 0,
    thoughtLeadership: 0
  });
  const [authors, setAuthors] = useState<string[]>(['All']);
  const { isAdmin } = useRBAC();
  const { showToast, removeToast, toasts } = useToast();
  const [syncing, setSyncing] = useState(false);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/faqs/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch FAQ stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch FAQ stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        // Handle formatted numbers like "1.2K" or "5M"
        if (typeof rawValue === 'string') {
          if (rawValue.endsWith('K')) {
            return Math.round(parseFloat(rawValue) * 1000);
          } else if (rawValue.endsWith('M')) {
            return Math.round(parseFloat(rawValue) * 1000000);
          }
          const parsed = Number(rawValue);
          return Number.isFinite(parsed) ? parsed : 0;
        }
        return 0;
      };

      setStatusStats({
        total: getValue('totalFAQs'),
        active: getValue('activeFAQs'),
        inactive: getValue('inactiveFAQs'),
        blogs: getValue('blogsFAQs'),
        thoughtLeadership: getValue('thoughtLeadershipFAQs')
      });
    } catch (err) {
      console.error('Failed to fetch FAQ stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Load authors for FAQ filtering (Authors/Editors/Admins with active refreshToken)
  const loadAuthors = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        if (data.users && Array.isArray(data.users)) {
          const authorNames = data.users
            .filter((user: { refreshToken?: string; role: string; name: string }) =>
              user.refreshToken &&
              ['Author', 'Editor', 'Admin'].includes(user.role)
            )
            .map((user: { name: string }) => user.name)
            .filter((name: string) => name && name.trim().length > 0);

          setAuthors(['All', ...authorNames]);
        }
      }
    } catch {
      // keep default "All" if loading fails
    }
  }, []);

  // Refresh function that can be called from child components
  const refresh = useCallback(() => {
    setInternalRefreshKey(prev => prev + 1);
    fetchStatusCounts();
    if (onRefresh) {
      onRefresh();
    }
  }, [fetchStatusCounts, onRefresh]);

  useEffect(() => {
    fetchStatusCounts();
  }, [fetchStatusCounts, refreshKey, internalRefreshKey]);

  useEffect(() => {
    loadAuthors();
  }, [loadAuthors]);

  // Listen for FAQ refresh events
  useEffect(() => {
    const handleRefresh = () => {
      refresh();
    };

    window.addEventListener('faq-refresh', handleRefresh);
    return () => {
      window.removeEventListener('faq-refresh', handleRefresh);
    };
  }, [refresh]);

  // Sync FAQ authors and editors with their mapped blog posts
  const handleSyncAuthors = useCallback(async () => {
    if (!isAdmin()) return;

    setSyncing(true);
    try {
      const response = await fetch('/api/admin/faqs/sync-authors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to sync FAQ authors');
      }

      showToast(
        `Sync completed! ${data.summary.updated} FAQs updated, ${data.summary.skipped} skipped, ${data.summary.errors} errors.`,
        'success'
      );

      // Refresh the FAQ list after sync
      refresh();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to sync FAQ authors';
      showToast(errorMessage, 'error');
    } finally {
      setSyncing(false);
    }
  }, [isAdmin, refresh, showToast]);

  if (statsError) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <HelpCircle className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading FAQs
          </Text>
          <Text size="2" className="text-red-600 mb-4">{statsError}</Text>
          <button
            onClick={() => refresh()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  // Create filters for each tab
  const blogsFilters: FAQFilters = {
    searchTerm,
    selectedStatus: statusFilter,
    selectedMapping: 'All',
    selectedDateRange: 'All Time',
    selectedAuthor: authorFilter,
    contentType: 'blogs'
  };

  const thoughtLeadershipFilters: FAQFilters = {
    searchTerm,
    selectedStatus: statusFilter,
    selectedMapping: 'All',
    selectedDateRange: 'All Time',
    selectedAuthor: authorFilter,
    contentType: 'thought-leadership'
  };

  const statCards = [
    {
      key: 'total',
      label: 'Total FAQs',
      value: statusStats.total,
      icon: HelpCircle,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'active',
      label: 'Active FAQs',
      value: statusStats.active,
      icon: FileText,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'inactive',
      label: 'Inactive FAQs',
      value: statusStats.inactive,
      icon: FileText,
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-700',
      borderColor: 'bg-gray-500',
      showLoader: true
    },
    {
      key: 'blogs',
      label: 'Blogs FAQs',
      value: statusStats.blogs,
      icon: BookOpen,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'thoughtLeadership',
      label: 'Thought & Leadership FAQs',
      value: statusStats.thoughtLeadership,
      icon: FileText,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    }
  ];

  const totalFAQs = statusStats.total;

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
                  Manage <span className="text-blue-600">FAQs</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Organize and manage your FAQs by content type from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalFAQs.toLocaleString()}
              </Badge>
              {isAdmin() && (
                <Button
                  onClick={handleSyncAuthors}
                  disabled={syncing}
                  className="inline-flex items-center gap-2 rounded-md border border-purple-200 bg-white px-2 py-2 text-sm font-semibold text-purple-700 shadow-sm transition-all duration-200 hover:bg-purple-50 hover:shadow cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                    {syncing ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <RotateCw className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <span>{syncing ? 'Syncing...' : 'Sync Authors'}</span>
                </Button>
              )}
              <Link
                href="/admin/faqs/new"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Add FAQ</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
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
                    aria-label="FAQ content types"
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
                      {!statsLoading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'blogs' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {statusStats.blogs}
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
                      <span>Thought & Leadership</span>
                      {!statsLoading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'thought-leadership' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {statusStats.thoughtLeadership}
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
                      placeholder="Search FAQs by question, answer, or keywords..."
                    />
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-400" />
                      <GlassmorphicSelect
                        value={statusFilter}
                        onChange={(value) => setStatusFilter(value as typeof statusFilter)}
                        options={[
                          { value: 'All', label: 'All Status' },
                          { value: 'Active', label: 'Active' },
                          { value: 'Inactive', label: 'Inactive' }
                        ]}
                        className="min-w-[140px]"
                      />
                    </div>

                    <GlassmorphicSelect
                      value={authorFilter}
                      onChange={(value) => setAuthorFilter(value)}
                      options={authors.map(author => ({ value: author, label: author }))}
                      className="min-w-[160px]"
                    />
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
                <FAQList filters={blogsFilters} />
              </Tabs.Content>

              {/* Thought & Leadership Tab Content */}
              <Tabs.Content
                value="thought-leadership"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <FAQList filters={thoughtLeadershipFilters} />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </Box>
  );
}

