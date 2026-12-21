"use client"
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { ArrowRight, CheckCircle, Filter, FileText, List, Plus, RefreshCw, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import type { RedirectFilters } from './RedirectFilters';
import RedirectList from './RedirectList';

interface RedirectDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function RedirectDashboard({ refreshKey, onRefresh }: RedirectDashboardProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalRedirectsCount, setTotalRedirectsCount] = useState(0);
  const [_activeRedirectsCount, setActiveRedirectsCount] = useState(0);
  const [_inactiveRedirectsCount, setInactiveRedirectsCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'inactive'>('all');
  const [redirectTypeTab, setRedirectTypeTab] = useState<'internal-pages' | 'posts'>('internal-pages');
  const [statsLoading, setStatsLoading] = useState(true);
  const [_statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    recentlyUpdated: 0,
    internalPages: { total: 0, active: 0, inactive: 0 },
    posts: { total: 0, active: 0, inactive: 0 }
  });

  const fetchCounts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [allRes, activeRes, inactiveRes, internalPagesRes, internalPagesActiveRes, internalPagesInactiveRes, postsRes, postsActiveRes, postsInactiveRes] = await Promise.all([
        fetch('/api/admin/redirects?limit=1'),
        fetch('/api/admin/redirects?status=active&limit=1'),
        fetch('/api/admin/redirects?status=inactive&limit=1'),
        fetch('/api/admin/redirects?redirectType=internal-pages&limit=1'),
        fetch('/api/admin/redirects?redirectType=internal-pages&status=active&limit=1'),
        fetch('/api/admin/redirects?redirectType=internal-pages&status=inactive&limit=1'),
        fetch('/api/admin/redirects?redirectType=posts&limit=1'),
        fetch('/api/admin/redirects?redirectType=posts&status=active&limit=1'),
        fetch('/api/admin/redirects?redirectType=posts&status=inactive&limit=1')
      ]);

      // Check all responses
      if (!allRes.ok || !activeRes.ok || !inactiveRes.ok || 
          !internalPagesRes.ok || !internalPagesActiveRes.ok || !internalPagesInactiveRes.ok ||
          !postsRes.ok || !postsActiveRes.ok || !postsInactiveRes.ok) {
        throw new Error('Failed to load redirect counts');
      }

      const allData = await allRes.json();
      const activeData = await activeRes.json();
      const inactiveData = await inactiveRes.json();
      const internalPagesData = await internalPagesRes.json();
      const internalPagesActiveData = await internalPagesActiveRes.json();
      const internalPagesInactiveData = await internalPagesInactiveRes.json();
      const postsData = await postsRes.json();
      const postsActiveData = await postsActiveRes.json();
      const postsInactiveData = await postsInactiveRes.json();

      setTotalRedirectsCount(allData.pagination?.total || 0);
      setActiveRedirectsCount(activeData.pagination?.total || 0);
      setInactiveRedirectsCount(inactiveData.pagination?.total || 0);

      // Update stats with separate counts
      setStatusStats(prev => ({
        ...prev,
        internalPages: {
          total: internalPagesData.pagination?.total || 0,
          active: internalPagesActiveData.pagination?.total || 0,
          inactive: internalPagesInactiveData.pagination?.total || 0
        },
        posts: {
          total: postsData.pagination?.total || 0,
          active: postsActiveData.pagination?.total || 0,
          inactive: postsInactiveData.pagination?.total || 0
        }
      }));

      // Debug logging removed for production
    } catch (e) {
      console.error('[RedirectDashboard] Error fetching counts:', e);
      setError(e instanceof Error ? e.message : 'Failed to load redirect counts');
    } finally {
      setLoading(false);
      setStatsLoading(false);
    }
  }, []);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/redirects/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch redirect stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch redirect stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        if (typeof rawValue === 'string') {
          if (rawValue.includes('K')) {
            return Math.round(parseFloat(rawValue) * 1000);
          }
          if (rawValue.includes('M')) {
            return Math.round(parseFloat(rawValue) * 1000000);
          }
          return parseInt(rawValue) || 0;
        }
        const parsed = Number(rawValue);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      setStatusStats(prev => ({
        ...prev,
        total: getValue('totalRedirects'),
        active: getValue('activeRedirects'),
        inactive: getValue('inactiveRedirects'),
        recentlyUpdated: getValue('recentlyUpdated'),
        // Preserve internalPages and posts data if they exist
        internalPages: prev.internalPages || { total: 0, active: 0, inactive: 0 },
        posts: prev.posts || { total: 0, active: 0, inactive: 0 }
      }));
    } catch (err) {
      console.error('Failed to fetch redirect stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Refresh function that can be called from child components
  const refresh = useCallback(() => {
    setInternalRefreshKey(prev => prev + 1);
    fetchCounts();
    fetchStatusCounts();
    if (onRefresh) {
      onRefresh();
    }
  }, [fetchCounts, fetchStatusCounts, onRefresh]);

  useEffect(() => {
    fetchCounts();
    fetchStatusCounts();
  }, [fetchCounts, fetchStatusCounts, refreshKey, internalRefreshKey, searchTerm, statusFilter, redirectTypeTab]);

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <ArrowRight className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Redirects
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={() => {
              fetchCounts();
              fetchStatusCounts();
            }}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  // Create filters for each tab - use tab-specific status, statusFilter dropdown is for global filtering
  // When statusFilter is set to a specific status, it overrides the tab's default status
  const getTabStatus = (tabDefaultStatus: 'all' | 'active' | 'inactive') => {
    if (statusFilter !== 'all') return statusFilter;
    return tabDefaultStatus;
  };

  // Get current redirect type stats with safe fallback
  const currentTypeStats = redirectTypeTab === 'internal-pages' 
    ? (statusStats.internalPages ?? { total: 0, active: 0, inactive: 0 })
    : (statusStats.posts ?? { total: 0, active: 0, inactive: 0 });

  const allFilters: RedirectFilters = { 
    search: searchTerm, 
    status: getTabStatus('all'),
    redirectType: redirectTypeTab
  };
  const activeFilters: RedirectFilters = { 
    search: searchTerm, 
    status: getTabStatus('active'),
    redirectType: redirectTypeTab
  };
  const inactiveFilters: RedirectFilters = { 
    search: searchTerm, 
    status: getTabStatus('inactive'),
    redirectType: redirectTypeTab
  };

  // statCards removed - not currently used in the UI

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header + Stats */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-2xl font-medium text-gray-900 tracking-tight">
                  Manage <span className="text-blue-600">Redirections</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Control and manage URL redirections and routing rules from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalRedirectsCount.toLocaleString()}
              </Badge>
              <Link
                href="/admin/redirects/new"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Add Redirection</span>
              </Link>
            </div>
          </div>

          {/* Redirect Type Tabs */}
          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 border border-gray-200 rounded-lg p-1 bg-white shadow-sm">
              <button
                onClick={() => setRedirectTypeTab('internal-pages')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  redirectTypeTab === 'internal-pages'
                    ? 'bg-blue-100 text-blue-700 border border-blue-200 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Internal Pages</span>
                {!loading && (
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    redirectTypeTab === 'internal-pages' ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {currentTypeStats?.total || 0}
                  </span>
                )}
              </button>
              <button
                onClick={() => setRedirectTypeTab('posts')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  redirectTypeTab === 'posts'
                    ? 'bg-blue-100 text-blue-700 border border-blue-200 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <List className="h-4 w-4" />
                <span>Posts</span>
                {!loading && (
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    redirectTypeTab === 'posts' ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {statusStats.posts?.total || 0}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Stats Cards - Show stats for current redirect type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br bg-blue-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {redirectTypeTab === 'internal-pages' ? 'Internal Pages' : 'Posts'} Total
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {statsLoading ? '--' : (currentTypeStats?.total || 0).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg p-2 shadow-sm bg-blue-500 text-white">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </div>
            <div className="group bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br bg-green-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {redirectTypeTab === 'internal-pages' ? 'Internal Pages' : 'Posts'} Active
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {statsLoading ? '--' : (currentTypeStats?.active || 0).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg p-2 shadow-sm bg-green-500 text-white">
                  <CheckCircle className="h-5 w-5" />
                </div>
              </div>
            </div>
            <div className="group bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br bg-gray-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {redirectTypeTab === 'internal-pages' ? 'Internal Pages' : 'Posts'} Inactive
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {statsLoading ? '--' : (currentTypeStats?.inactive || 0).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg p-2 shadow-sm bg-gray-500 text-white">
                  <XCircle className="h-5 w-5" />
                </div>
              </div>
            </div>
            <div className="group bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br bg-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total Redirects</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {statsLoading ? '--' : statusStats.total.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg p-2 shadow-sm bg-purple-500 text-white">
                  <RefreshCw className="h-5 w-5" />
                </div>
              </div>
            </div>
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
                {/* Status Tabs (All, Active, Inactive) */}
                <div className="flex items-center gap-3 flex-wrap">
                  <Tabs.List
                    className="inline-flex items-center gap-2"
                    aria-label="Redirect status types"
                  >
                    <Tabs.Trigger
                      value="all"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'all' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'all' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <List className="h-3.5 w-3.5" />
                      </div>
                      <span>All {redirectTypeTab === 'internal-pages' ? 'Pages' : 'Posts'}</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'all' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {redirectTypeTab === 'internal-pages' ? (currentTypeStats?.total || 0) : (statusStats.posts?.total || 0)}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="active"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'active' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'active' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <CheckCircle className="h-3.5 w-3.5" />
                      </div>
                      <span>Active</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'active' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {redirectTypeTab === 'internal-pages' ? (currentTypeStats?.active || 0) : (statusStats.posts?.active || 0)}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="inactive"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'inactive' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'inactive' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <XCircle className="h-3.5 w-3.5" />
                      </div>
                      <span>Inactive</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'inactive' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {redirectTypeTab === 'internal-pages' ? (currentTypeStats?.inactive || 0) : (statusStats.posts?.inactive || 0)}
                        </span>
                      )}
                    </Tabs.Trigger>
                  </Tabs.List>
                </div>

                {/* Search and Filter Controls */}
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex-1 min-w-[220px]">
                    <SearchBar
                      value={searchTerm}
                      onChange={setSearchTerm}
                      placeholder="Search redirects by source, destination, or notes..."
                    />
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-400" />
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                        className="px-3 py-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm"
                      >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Table Content */}
            <div className="px-5 py-5">
              {/* All Tab Content */}
              <Tabs.Content
                value="all"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <RedirectList filters={allFilters} onRefresh={refresh} />
              </Tabs.Content>

              {/* Active Tab Content */}
              <Tabs.Content
                value="active"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <RedirectList filters={activeFilters} onRefresh={refresh} />
              </Tabs.Content>

              {/* Inactive Tab Content */}
              <Tabs.Content
                value="inactive"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <RedirectList filters={inactiveFilters} onRefresh={refresh} />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </Box>
  );
}

