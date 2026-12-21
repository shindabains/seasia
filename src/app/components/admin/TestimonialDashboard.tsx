"use client"
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { CheckCircle, Filter, Plus, RefreshCw, Star, StarHalf, XCircle } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import PlatformModal from './PlatformModal';
import PlatformList from './PlatformList';
import TestimonialList from './TestimonialList';
import { Platform } from '@/lib/db/models';

interface TestimonialFilters {
  search: string;
  status: 'all' | 'active' | 'inactive';
}

interface StatData {
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
}

interface StatsResponse {
  totalTestimonials: StatData;
  activeTestimonials: StatData;
  inactiveTestimonials: StatData;
  averageRating: StatData;
  highRating: StatData;
  mediumRating: StatData;
  totalPlatforms: StatData;
  usingPlatforms: StatData;
  withPlatform: StatData;
  withoutPlatform: StatData;
}

interface TestimonialDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

export default function TestimonialDashboard({ refreshKey, onRefresh }: TestimonialDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'testimonials' | 'platforms'>('testimonials');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState<StatsResponse | null>(null);
  const [platformModalOpen, setPlatformModalOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/testimonials/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch testimonial stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch testimonial stats');
      }

      setStatusStats(data.stats);
    } catch (err) {
      console.error('Failed to fetch testimonial stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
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

  // Listen for platform and testimonial updates
  useEffect(() => {
    const handleRefresh = () => {
      fetchStatusCounts();
      refresh();
    };

    window.addEventListener('platformsUpdated', handleRefresh);
    window.addEventListener('testimonial-refresh', handleRefresh);
    window.addEventListener('trash-refresh', handleRefresh);

    return () => {
      window.removeEventListener('platformsUpdated', handleRefresh);
      window.removeEventListener('testimonial-refresh', handleRefresh);
      window.removeEventListener('trash-refresh', handleRefresh);
    };
  }, [fetchStatusCounts, refresh]);

  if (statsError) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Star className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Testimonials
          </Text>
          <Text size="2" className="text-red-600 mb-4">{statsError}</Text>
          <button
            onClick={() => fetchStatusCounts()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  // Create filters for the list
  const filters: TestimonialFilters = {
    search: searchTerm,
    status: statusFilter
  };

  const statCards = statusStats ? [
    {
      key: 'totalTestimonials',
      label: 'Total Testimonials',
      value: statusStats.totalTestimonials?.value || '0',
      icon: Star,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'activeTestimonials',
      label: 'Active Testimonials',
      value: statusStats.activeTestimonials?.value || '0',
      icon: CheckCircle,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'inactiveTestimonials',
      label: 'Inactive Testimonials',
      value: statusStats.inactiveTestimonials?.value || '0',
      icon: XCircle,
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-700',
      borderColor: 'bg-gray-500',
      showLoader: true
    },
    {
      key: 'averageRating',
      label: 'Average Rating',
      value: statusStats.averageRating?.value || '0',
      icon: StarHalf,
      iconBg: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'bg-yellow-500',
      showLoader: true
    },
    {
      key: 'totalPlatforms',
      label: 'Total Platforms',
      value: statusStats.totalPlatforms?.value || '0',
      icon: Star,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    },
    {
      key: 'usingPlatforms',
      label: 'Using Platforms',
      value: statusStats.usingPlatforms?.value || '0',
      icon: CheckCircle,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    }
  ] : [];

  const totalTestimonials = statusStats ? parseInt(statusStats.totalTestimonials?.value || '0') : 0;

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
                  Manage <span className="text-blue-600">Testimonials</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Organize and manage your testimonials and platforms from a single place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                Total Results: {totalTestimonials.toLocaleString()}
              </Badge>
              <Link
                href="/admin/testimonials/new"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Plus className="h-3.5 w-3.5" />
                </div>
                <span>Add Testimonial</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              const displayValue = card.showLoader === false
                ? card.value
                : statsLoading
                  ? '--'
                  : card.value;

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
                    aria-label="Testimonial management tabs"
                  >
                    <Tabs.Trigger
                      value="testimonials"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'testimonials' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'testimonials' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Star className="h-3.5 w-3.5" />
                      </div>
                      <span>All Testimonials</span>
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="platforms"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'platforms' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'platforms' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <CheckCircle className="h-3.5 w-3.5" />
                      </div>
                      <span>Platform Distribution</span>
                    </Tabs.Trigger>
                  </Tabs.List>

                  {/* Add Platform Button - Only show in Platforms tab */}
                  {activeTab === 'platforms' && (
                    <button
                      onClick={() => {
                        setEditingPlatform(null);
                        setPlatformModalOpen(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer ml-auto"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <Plus className="h-3.5 w-3.5" />
                      </div>
                      <span>Add Platform</span>
                    </button>
                  )}
                </div>

                {/* Search and Filter Controls - Only show in Testimonials tab */}
                {activeTab === 'testimonials' && (
                  <div className="flex items-center gap-4 flex-wrap justify-between">
                    <div className="w-1/2 min-w-[160px]">
                      <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search testimonials by client name, company, or review..."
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
                )}
              </div>
            </div>

            {/* Table Content */}
            <div className="px-5 py-5">
              {/* Testimonials Tab Content */}
              <Tabs.Content
                value="testimonials"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TestimonialList filters={filters} />
              </Tabs.Content>

              {/* Platforms Tab Content */}
              <Tabs.Content
                value="platforms"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <PlatformList onRefresh={refresh} />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>

      {/* Platform Modal */}
      <PlatformModal
        isOpen={platformModalOpen}
        onClose={() => {
          setPlatformModalOpen(false);
          setEditingPlatform(null);
        }}
        onSuccess={() => {
          fetchStatusCounts();
          setPlatformModalOpen(false);
          setEditingPlatform(null);
          // Dispatch custom event to notify other components
          window.dispatchEvent(new CustomEvent('platformsUpdated'));
          refresh();
        }}
        editingPlatform={editingPlatform}
      />
    </Box>
  );
}
