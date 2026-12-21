"use client"
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { CheckCircle, Clock, Filter, Plus, RefreshCw, Settings, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import ServiceMetaList from './ServiceMetaList';

interface ServiceMetaFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
}

interface ServiceMetaDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function ServiceMetaDashboard({ refreshKey, onRefresh }: ServiceMetaDashboardProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalServiceMetasCount, setTotalServiceMetasCount] = useState(0);
  const [publishedServiceMetasCount, setPublishedServiceMetasCount] = useState(0);
  const [draftServiceMetasCount, setDraftServiceMetasCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Published' | 'Draft'>('All');
  const [dateRangeFilter, setDateRangeFilter] = useState<string>('All Time');
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'draft'>('all');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    recentlyUpdated: 0
  });

  const fetchCounts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [allRes, publishedRes, draftRes] = await Promise.all([
        fetch('/api/admin/service-meta?limit=1'),
        fetch('/api/admin/service-meta?status=Published&limit=1'),
        fetch('/api/admin/service-meta?status=Draft&limit=1')
      ]);

      if (!allRes.ok || !publishedRes.ok || !draftRes.ok) throw new Error('Failed to load service meta counts');

      const allData = await allRes.json();
      const publishedData = await publishedRes.json();
      const draftData = await draftRes.json();

      setTotalServiceMetasCount(allData.pagination?.total || 0);
      setPublishedServiceMetasCount(publishedData.pagination?.total || 0);
      setDraftServiceMetasCount(draftData.pagination?.total || 0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load service meta counts');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/service-meta/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch service meta stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch service meta stats');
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

      setStatusStats({
        total: getValue('totalServiceMetas'),
        published: getValue('publishedServiceMetas'),
        draft: getValue('draftServiceMetas'),
        recentlyUpdated: getValue('recentlyUpdated')
      });
    } catch (err) {
      console.error('Failed to fetch service meta stats', err);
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
  }, [fetchCounts, fetchStatusCounts, refreshKey, internalRefreshKey, searchTerm, statusFilter]);

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Settings className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Service Pages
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

  // Create filters for each tab
  const allFilters: ServiceMetaFilters = {
    searchTerm,
    selectedStatus: statusFilter === 'All' ? 'All' : statusFilter,
    selectedDateRange: dateRangeFilter
  };
  const publishedFilters: ServiceMetaFilters = {
    searchTerm,
    selectedStatus: 'Published',
    selectedDateRange: dateRangeFilter
  };
  const draftFilters: ServiceMetaFilters = {
    searchTerm,
    selectedStatus: 'Draft',
    selectedDateRange: dateRangeFilter
  };

  const statCards = [
    {
      key: 'total',
      label: 'Total Service Pages',
      value: statusStats.total,
      icon: Settings,
      color: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'published',
      label: 'Published',
      value: statusStats.published,
      icon: CheckCircle,
      color: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'draft',
      label: 'Draft',
      value: statusStats.draft,
      icon: Clock,
      color: 'bg-yellow-500',
      showLoader: true
    },
    {
      key: 'recentlyUpdated',
      label: 'Recently Updated',
      value: statusStats.recentlyUpdated,
      icon: TrendingUp,
      color: 'bg-purple-500',
      showLoader: true
    }
  ];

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
                  Manage <span className="text-blue-600">Service Pages</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Control and manage service pages metadata and SEO settings from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalServiceMetasCount.toLocaleString()}
              </Badge>
              <Link
                href="/admin/service-meta/new"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Add Service Page</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  className="group bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{card.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                    </div>
                    <div className={`rounded-lg p-2 shadow-sm ${card.color} text-white`}>
                      <Icon className="h-5 w-5" />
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
                    aria-label="Service page status types"
                  >
                    <Tabs.Trigger
                      value="all"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'all' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'all' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Settings className="h-3.5 w-3.5" />
                      </div>
                      <span>All Service Pages</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'all' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {totalServiceMetasCount}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="published"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'published' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'published' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <CheckCircle className="h-3.5 w-3.5" />
                      </div>
                      <span>Published</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'published' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {publishedServiceMetasCount}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="draft"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'draft' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'draft' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Clock className="h-3.5 w-3.5" />
                      </div>
                      <span>Draft</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'draft' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {draftServiceMetasCount}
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
                      placeholder="Search service pages by name, slug, or content..."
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
                        <option value="All">All Status</option>
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={dateRangeFilter}
                        onChange={(e) => setDateRangeFilter(e.target.value)}
                        className="px-3 py-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm"
                      >
                        <option value="All Time">All Time</option>
                        <option value="Today">Today</option>
                        <option value="This Week">This Week</option>
                        <option value="This Month">This Month</option>
                        <option value="Last 3 Months">Last 3 Months</option>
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
                <ServiceMetaList filters={allFilters} onRefresh={refresh} />
              </Tabs.Content>

              {/* Published Tab Content */}
              <Tabs.Content
                value="published"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServiceMetaList filters={publishedFilters} onRefresh={refresh} />
              </Tabs.Content>

              {/* Draft Tab Content */}
              <Tabs.Content
                value="draft"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServiceMetaList filters={draftFilters} onRefresh={refresh} />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </Box>
  );
}


