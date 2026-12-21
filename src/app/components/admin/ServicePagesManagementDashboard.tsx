"use client"
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box } from '@radix-ui/themes';
import { Filter, Globe, Eye, EyeOff, Search, SearchX } from 'lucide-react';
import { useState, useMemo } from 'react';
import ServicePagesManagementList from './ServicePagesManagementList';

interface ServicePagesFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
  indexed?: boolean;
  isVisible?: boolean;
}

interface ServicePagesManagementDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function ServicePagesManagementDashboard({ refreshKey, onRefresh }: ServicePagesManagementDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Published' | 'Draft'>('All');
  const [dateRangeFilter, setDateRangeFilter] = useState<string>('All Time');
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'draft' | 'index' | 'no-index' | 'visible' | 'no-visible'>('all');

  // Memoize filters to prevent unnecessary re-renders and ensure search works properly
  const allFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: statusFilter === 'All' ? 'All' : statusFilter,
    selectedDateRange: dateRangeFilter
  }), [searchTerm, statusFilter, dateRangeFilter]);

  const publishedFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: 'Published',
    selectedDateRange: dateRangeFilter
  }), [searchTerm, dateRangeFilter]);

  const draftFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: 'Draft',
    selectedDateRange: dateRangeFilter
  }), [searchTerm, dateRangeFilter]);

  const indexFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: statusFilter === 'All' ? 'All' : statusFilter,
    selectedDateRange: dateRangeFilter,
    indexed: true
  }), [searchTerm, statusFilter, dateRangeFilter]);

  const noIndexFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: statusFilter === 'All' ? 'All' : statusFilter,
    selectedDateRange: dateRangeFilter,
    indexed: false
  }), [searchTerm, statusFilter, dateRangeFilter]);

  const visibleFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: statusFilter === 'All' ? 'All' : statusFilter,
    selectedDateRange: dateRangeFilter,
    isVisible: true
  }), [searchTerm, statusFilter, dateRangeFilter]);

  const noVisibleFilters: ServicePagesFilters = useMemo(() => ({
    searchTerm,
    selectedStatus: statusFilter === 'All' ? 'All' : statusFilter,
    selectedDateRange: dateRangeFilter,
    isVisible: false
  }), [searchTerm, statusFilter, dateRangeFilter]);

  const handleRefresh = () => {
    if (onRefresh) onRefresh();
  };

  return (
    <Box className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 border-b border-gray-100">
        <div className="px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-1 h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <Globe className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 tracking-tight">
                Pages <span className="text-blue-600">Management</span>
              </h2>
              <p className="mt-1 text-sm text-gray-600 max-w-xl">
                Central place to control <span className="font-medium text-gray-800">index / no‑index</span> and
                <span className="font-medium text-gray-800"> visibility</span> for all service and website pages.
              </p>
            </div>
          </div>
          <Badge variant="soft" color="gray" className="!px-3 !py-2 !rounded-full text-xs">
            Admin‑only · Changes affect live site visibility &amp; SEO
          </Badge>
        </div>
      </div>

      <Tabs.Root
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as typeof activeTab)}
        className="w-full"
      >
        <div className="p-6 bg-white">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
              <div className="space-y-4">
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
                        <Globe className="h-3.5 w-3.5" />
                      </div>
                      <span>All Pages</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="published"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'published' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <span>Published</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="draft"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'draft' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <span>Draft</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="index"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'index' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'index' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Search className="h-3.5 w-3.5" />
                      </div>
                      <span>Index</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="no-index"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'no-index' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'no-index' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <SearchX className="h-3.5 w-3.5" />
                      </div>
                      <span>No Index</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="visible"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'visible' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'visible' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Eye className="h-3.5 w-3.5" />
                      </div>
                      <span>Visible</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="no-visible"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'no-visible' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'no-visible' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <EyeOff className="h-3.5 w-3.5" />
                      </div>
                      <span>No Visible</span>
                    </Tabs.Trigger>
                  </Tabs.List>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex-1 min-w-[220px]">
                    <SearchBar
                      value={searchTerm}
                      onChange={setSearchTerm}
                      placeholder="Search service pages by name or slug..."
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

            <div className="px-5 py-5">
              <Tabs.Content
                value="all"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={allFilters} onRefresh={handleRefresh} key={`all-${refreshKey}`} />
              </Tabs.Content>

              <Tabs.Content
                value="published"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={publishedFilters} onRefresh={handleRefresh} key={`pub-${refreshKey}`} />
              </Tabs.Content>

              <Tabs.Content
                value="draft"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={draftFilters} onRefresh={handleRefresh} key={`draft-${refreshKey}`} />
              </Tabs.Content>

              <Tabs.Content
                value="index"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={indexFilters} onRefresh={handleRefresh} key={`index-${refreshKey}`} />
              </Tabs.Content>

              <Tabs.Content
                value="no-index"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={noIndexFilters} onRefresh={handleRefresh} key={`no-index-${refreshKey}`} />
              </Tabs.Content>

              <Tabs.Content
                value="visible"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={visibleFilters} onRefresh={handleRefresh} key={`visible-${refreshKey}`} />
              </Tabs.Content>

              <Tabs.Content
                value="no-visible"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <ServicePagesManagementList filters={noVisibleFilters} onRefresh={handleRefresh} key={`no-visible-${refreshKey}`} />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </Box>
  );
}


