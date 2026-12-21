"use client"
import GlassmorphicSelect from '@/app/components/ui/GlassmorphicSelect';
import { SearchBar } from '@/app/components/ui/SearchBar';
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { BookOpen, FileImage, FileQuestion, FileText, Folder, Image as ImageIcon, Megaphone, MessageSquare, Newspaper, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import MediaContentTable from './MediaContentTable';
import TestimonialMediaTable from './TestimonialMediaTable';
import UntrackedMediaTable from './UntrackedMediaTable';

interface MediaItem {
  filename: string;
  originalName: string;
  path: string;
  url: string;
  type: 'image' | 'video' | 'document';
  mimeType: string;
  size: number;
  dimensions?: {
    width: number;
    height: number;
  };
  title?: string;
  caption?: string;
  description?: string;
  altText?: string;
  tags?: string[];
  field?: string;
  uploadedAt: string | Date;
}

interface ContentItem {
  id: string;
  title: string;
  slug?: string;
  type: 'blog' | 'news' | 'press-release' | 'thought-leadership' | 'testimonial' | 'service';
  media: MediaItem[];
  status?: string;
  publishDate?: string;
  author?: string;
  editor?: string;
}

interface GroupedMedia {
  blogs: ContentItem[];
  news: ContentItem[];
  'press-releases': ContentItem[];
  'thought-leadership': ContentItem[];
  'testimonials': ContentItem[];
  'internal-pages': ContentItem[];
  'untracked-media': MediaItem[];
}

interface MediaDashboardProps {
  refreshKey?: number;
}

interface StatData {
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
}

interface StatsResponse {
  totalMediaFiles: StatData;
  totalMediaSize: StatData;
  blogsWithMedia: StatData;
  newsWithMedia: StatData;
  thoughtLeadershipWithMedia: StatData;
  internalPagesWithMedia: StatData;
  mediaInBlogs: StatData;
  mediaInNews: StatData;
  mediaInThoughtLeadership: StatData;
  mediaInInternalPages: StatData;
}

export default function MediaDashboard({ refreshKey }: MediaDashboardProps) {
  const [grouped, setGrouped] = useState<GroupedMedia | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'blogs' | 'news' | 'press-releases' | 'thought-leadership' | 'testimonials' | 'untracked'>('blogs');
  const [authorFilter, setAuthorFilter] = useState<string>('All');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [stats, setStats] = useState<StatsResponse | null>(null);

  const fetchGroupedMedia = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/media/grouped');
      if (!res.ok) throw new Error('Failed to load media');
      const data = await res.json();
      setGrouped(data.grouped);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load media');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/media/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch media stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch media stats');
      }

      setStats(data.stats);
    } catch (err) {
      console.error('Failed to fetch media stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGroupedMedia();
  }, [fetchGroupedMedia, refreshKey]);

  // Listen for media updates
  useEffect(() => {
    const handleMediaUpdate = () => {
      fetchGroupedMedia();
      fetchStatusCounts();
    };

    window.addEventListener('mediaUpdated', handleMediaUpdate);

    return () => {
      window.removeEventListener('mediaUpdated', handleMediaUpdate);
    };
  }, [fetchGroupedMedia, fetchStatusCounts]);

  useEffect(() => {
    fetchStatusCounts();
  }, [fetchStatusCounts, refreshKey]);

  // Filter content items based on search term
  const filterContentItems = useMemo(() => {
    if (!grouped) return null;
    const hasSearch = !!searchTerm.trim();
    const lowerSearch = searchTerm.toLowerCase();

    const filterBySearch = (items: ContentItem[]): ContentItem[] => {
      if (!hasSearch) return items;
      return items.filter(item =>
        item.title.toLowerCase().includes(lowerSearch) ||
        item.media.some(m =>
          (m.title || '').toLowerCase().includes(lowerSearch) ||
          m.originalName.toLowerCase().includes(lowerSearch) ||
          m.filename.toLowerCase().includes(lowerSearch)
        )
      );
    };

    const filterByAuthor = (items: ContentItem[]): ContentItem[] => {
      if (!authorFilter || authorFilter === 'All') return items;
      return items.filter(item =>
        (item.author || '').toLowerCase() === authorFilter.toLowerCase()
      );
    };

    const applyAllFilters = (items: ContentItem[]): ContentItem[] => {
      return filterByAuthor(filterBySearch(items));
    };

    return {
      blogs: applyAllFilters(grouped.blogs),
      news: applyAllFilters(grouped.news),
      'press-releases': applyAllFilters(grouped['press-releases']),
      'thought-leadership': applyAllFilters(grouped['thought-leadership']),
      'testimonials': applyAllFilters(grouped['testimonials']),
      'internal-pages': grouped['internal-pages'] || [],
      'untracked-media': grouped['untracked-media'].filter(item =>
        (!hasSearch ||
          (item.title || '').toLowerCase().includes(lowerSearch) ||
          item.originalName.toLowerCase().includes(lowerSearch) ||
          item.filename.toLowerCase().includes(lowerSearch))
      )
    };
  }, [grouped, searchTerm, authorFilter]);

  // Build unique author list from grouped content for filter dropdown
  const authorOptions = useMemo(() => {
    if (!grouped) return ['All'];
    const authors = new Set<string>();
    const addAuthorsFrom = (items: ContentItem[]) => {
      items.forEach(item => {
        if (item.author && item.author.trim().length > 0) {
          authors.add(item.author.trim());
        }
      });
    };
    addAuthorsFrom(grouped.blogs);
    addAuthorsFrom(grouped.news);
    addAuthorsFrom(grouped['press-releases']);
    addAuthorsFrom(grouped['thought-leadership']);
    addAuthorsFrom(grouped['testimonials']);
    return ['All', ...Array.from(authors).sort((a, b) => a.localeCompare(b))];
  }, [grouped]);

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <ImageIcon className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Media
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={() => fetchGroupedMedia()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  const getItemCount = (key: keyof GroupedMedia): number => {
    const data = filterContentItems || grouped;
    if (!data) return 0;
    if (key === 'untracked-media') {
      return data[key]?.length || 0;
    }
    return data[key]?.length || 0;
  };

  const getValue = (key: keyof StatsResponse): string => {
    if (!stats) return '0';
    const rawValue = stats[key]?.value;
    return rawValue || '0';
  };

  const statCards = [
    {
      key: 'totalMediaFiles' as keyof StatsResponse,
      label: 'Total Media Files',
      value: getValue('totalMediaFiles'),
      icon: FileImage,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'totalMediaSize' as keyof StatsResponse,
      label: 'Total Media Size',
      value: getValue('totalMediaSize'),
      icon: Folder,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'blogsWithMedia' as keyof StatsResponse,
      label: 'Blogs',
      value: getValue('blogsWithMedia'),
      icon: BookOpen,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'newsWithMedia' as keyof StatsResponse,
      label: 'News',
      value: getValue('newsWithMedia'),
      icon: Newspaper,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'bg-orange-500',
      showLoader: true
    },
    {
      key: 'thoughtLeadershipWithMedia' as keyof StatsResponse,
      label: 'Thought & Leadership',
      value: getValue('thoughtLeadershipWithMedia'),
      icon: FileText,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    },
    {
      key: 'internalPagesWithMedia' as keyof StatsResponse,
      label: 'Internal Pages',
      value: getValue('internalPagesWithMedia'),
      icon: Folder,
      iconBg: 'bg-pink-50',
      iconColor: 'text-pink-600',
      borderColor: 'bg-pink-500',
      showLoader: true
    }
  ];

  const totalItems = grouped
    ? (grouped.blogs?.length || 0) + (grouped.news?.length || 0) + (grouped['press-releases']?.length || 0) + 
      (grouped['thought-leadership']?.length || 0) + (grouped['testimonials']?.length || 0) + 
      (grouped['untracked-media']?.length || 0)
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
                  Manage <span className="text-blue-600">Media Library</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm ml-4">
                Organize and manage your media files by content type from a single place.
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
                ? card.value
                : statsLoading
                  ? '--'
                  : card.value;

              return (
                <div
                  key={card.key as string}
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
                    aria-label="Media content types"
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
                      value="untracked"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${activeTab === 'untracked' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${activeTab === 'untracked' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <FileQuestion className="h-3.5 w-3.5" />
                      </div>
                      <span>Other</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${activeTab === 'untracked' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('untracked-media')}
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
                      placeholder="Search media by content title or filename..."
                    />
                  </div>

                  {/* Author Filter */}
                  <div className="flex items-center gap-2">
                    <GlassmorphicSelect
                      value={authorFilter}
                      onChange={(value) => setAuthorFilter(value)}
                      options={authorOptions.map(author => ({
                        value: author,
                        label: author === 'All' ? 'All Authors' : author
                      }))}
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
                <MediaContentTable
                  title="Blogs"
                  contentItems={filterContentItems?.blogs || []}
                  loading={loading}
                />
              </Tabs.Content>

              {/* News Tab Content */}
              <Tabs.Content
                value="news"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <MediaContentTable
                  title="News"
                  contentItems={filterContentItems?.news || []}
                  loading={loading}
                />
              </Tabs.Content>

              {/* Press Releases Tab Content */}
              <Tabs.Content
                value="press-releases"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <MediaContentTable
                  title="Press Releases"
                  contentItems={filterContentItems?.['press-releases'] || []}
                  loading={loading}
                />
              </Tabs.Content>

              {/* Thought Leadership Tab Content */}
              <Tabs.Content
                value="thought-leadership"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <MediaContentTable
                  title="Thought Leadership"
                  contentItems={filterContentItems?.['thought-leadership'] || []}
                  loading={loading}
                />
              </Tabs.Content>

              {/* Testimonials Tab Content */}
              <Tabs.Content
                value="testimonials"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <TestimonialMediaTable
                  contentItems={(filterContentItems?.testimonials || []).filter(
                    (item): item is Extract<ContentItem, { type: 'testimonial' }> => item.type === 'testimonial'
                  )}
                  loading={loading}
                />
              </Tabs.Content>

              {/* Other/Untracked Tab Content */}
              <Tabs.Content
                value="untracked"
                className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
              >
                <UntrackedMediaTable
                  mediaItems={filterContentItems?.['untracked-media'] || []}
                  loading={loading}
                />
              </Tabs.Content>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </Box>
  );
}

