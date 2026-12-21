"use client"
import ConfirmDialog from '@/app/components/ui/ConfirmDialog';
import * as Checkbox from '@radix-ui/react-checkbox';
import {
  Badge,
  Box,
  Flex,
  Table,
  Text
} from '@radix-ui/themes';
import {
  Calendar,
  CheckCircle,
  Clock,
  Eye,
  Globe,
  Loader2,
  RefreshCw,
  Search,
  Settings
} from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface ServiceMetaLite {
  _id: string;
  serviceName: string;
  slug: string;
  canonicalUrl: string;
  status: 'Draft' | 'Published';
  createdAt: string;
  updatedAt: string;
  lastModified?: string;
  indexed?: boolean;
  isVisible?: boolean;
  /**
   * True if this row comes from the service_meta collection,
   * false if it's a static page with no dedicated service meta yet.
   */
  hasMeta?: boolean;
}

interface ServicePagesFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
  indexed?: boolean;
  isVisible?: boolean;
}

interface ServicePagesManagementListProps {
  filters: ServicePagesFilters;
  onRefresh?: () => void;
}

interface ServiceMetaResponse {
  items: ServiceMetaLite[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

const statusConfig = {
  Published: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
  Draft: { color: 'bg-yellow-100 text-yellow-800', icon: Clock }
};

export default function ServicePagesManagementList({ filters, onRefresh }: ServicePagesManagementListProps) {
  const [serviceMetas, setServiceMetas] = useState<ServiceMetaLite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasFiltersApplied, setHasFiltersApplied] = useState(false);
  const [isUpdatingIndex, setIsUpdatingIndex] = useState(false);
  const [isUpdatingVisibility, setIsUpdatingVisibility] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [confirmData, setConfirmData] = useState<{
    page: ServiceMetaLite | null;
    type: 'index' | 'visibility';
    nextValue: boolean;
  }>({ page: null, type: 'index', nextValue: true });

  const isFiltering = useMemo(() => {
    return (
      filters.searchTerm.trim() !== '' ||
      filters.selectedStatus !== 'All' ||
      filters.selectedDateRange !== 'All Time' ||
      filters.dateFrom !== undefined ||
      filters.dateTo !== undefined ||
      filters.indexed !== undefined ||
      filters.isVisible !== undefined
    );
  }, [filters]);

  const formatLastModified = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hour${Math.floor(diffInHours) > 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${Math.floor(diffInDays)} day${Math.floor(diffInDays) > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const fetchServiceMetas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // 1) Load all service-meta records (for SEO-configured service pages)
      // Use limit=0 to fetch all records without pagination
      const metaQuery = new URLSearchParams({
        page: '1',
        limit: '0', // 0 means fetch all records
      });

      if (filters.selectedStatus !== 'All') {
        metaQuery.append('status', filters.selectedStatus);
      }

      if (filters.indexed !== undefined) {
        metaQuery.append('indexed', String(filters.indexed));
      }

      if (filters.isVisible !== undefined) {
        metaQuery.append('isVisible', String(filters.isVisible));
      }

      const [metaRes, slugsRes] = await Promise.all([
        fetch(`/api/admin/service-meta?${metaQuery.toString()}`),
        fetch('/api/all-slugs'),
      ]);

      if (!metaRes.ok) {
        throw new Error('Failed to fetch service pages meta');
      }
      if (!slugsRes.ok) {
        throw new Error('Failed to fetch site slugs');
      }

      const metaData: ServiceMetaResponse = await metaRes.json();
      const slugsPayload = await slugsRes.json().catch(() => ({ slugs: [] as string[] }));
      const allSlugsRaw: string[] = Array.isArray(slugsPayload.slugs) ? slugsPayload.slugs : [];

      // Keep only website/service pages – exclude content posts like blogs, news-pr, thought-leadership, etc.
      const allSlugs: string[] = allSlugsRaw.filter((slugPath) => {
        const normalized = String(slugPath || '').replace(/^\/+/, '');
        if (!normalized) return false;
        const lower = normalized.toLowerCase();
        if (lower.startsWith('blogs/')) return false;
        if (lower.startsWith('news-pr/')) return false;
        if (lower.startsWith('thought-leadership/')) return false;
        if (lower.startsWith('a-to-z-of-branding/')) return false;
        return true;
      });

      // Normalise meta docs and index by slug for quick lookup
      const metaBySlug = new Map<string, ServiceMetaLite>();
      metaData.items.forEach((service) => {
        const normalizedSlug = (service.slug || '').replace(/^\/+/, '');
        const withLastModified: ServiceMetaLite = {
          ...service,
          slug: normalizedSlug,
          lastModified: formatLastModified(service.updatedAt),
          hasMeta: true,
        };
        metaBySlug.set(normalizedSlug, withLastModified);
      });

      // 2) Build unified list: one entry for every static page slug
      const unified: ServiceMetaLite[] = allSlugs
        // Filter by status if needed: when a status filter is active, only include pages that have meta & match status
        .map((slugPath) => {
          const normalizedSlug = String(slugPath || '').replace(/^\/+/, '');
          const meta = metaBySlug.get(normalizedSlug);

          if (meta) {
            return meta;
          }

          // Static page without dedicated service_meta; create a lightweight row
          const nowIso = new Date().toISOString();
          const lastSegment = normalizedSlug.split('/').filter(Boolean).pop() || normalizedSlug;
          const prettyName = lastSegment
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

          const stub: ServiceMetaLite = {
            _id: normalizedSlug, // used only as React key; not a real DB id
            serviceName: prettyName,
            slug: normalizedSlug,
            canonicalUrl: `https://makemybrandlabs.com/${normalizedSlug}`,
            status: 'Published',
            createdAt: nowIso,
            updatedAt: nowIso,
            lastModified: formatLastModified(nowIso),
            indexed: true,
            isVisible: true,
            hasMeta: false,
          };

          return stub;
        })
        // Apply client-side filters for search & status/date (for stub + meta rows together)
        .filter((item) => {
          // Search filter - search in serviceName, slug, and canonicalUrl
          if (filters.searchTerm.trim()) {
            const searchQuery = filters.searchTerm.trim().toLowerCase();
            const serviceNameLower = (item.serviceName || '').toLowerCase();
            const slugLower = (item.slug || '').toLowerCase();
            const canonicalLower = (item.canonicalUrl || '').toLowerCase();
            
            const matchesText =
              serviceNameLower.includes(searchQuery) ||
              slugLower.includes(searchQuery) ||
              canonicalLower.includes(searchQuery);
            
            if (!matchesText) return false;
          }

          // Status filter (if specified)
          if (filters.selectedStatus !== 'All') {
            if (item.status !== filters.selectedStatus) return false;
          }

          // Indexed filter (if specified)
          if (filters.indexed !== undefined) {
            // For stub pages (hasMeta: false), default indexed is true
            const itemIndexed = item.indexed ?? (item.hasMeta === false ? true : undefined);
            if (itemIndexed !== filters.indexed) return false;
          }

          // Visibility filter (if specified)
          if (filters.isVisible !== undefined) {
            // For stub pages (hasMeta: false), default isVisible is true
            const itemVisible = item.isVisible ?? (item.hasMeta === false ? true : undefined);
            if (itemVisible !== filters.isVisible) return false;
          }

          // Date range filter is not strictly necessary for static pages,
          // but we keep behaviour consistent by skipping additional logic here.

          return true;
        });

      setServiceMetas(unified);
      setHasFiltersApplied(isFiltering);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch service pages');
    } finally {
      setLoading(false);
    }
  }, [filters, isFiltering]);

  useEffect(() => {
    fetchServiceMetas();
  }, [fetchServiceMetas]);

  const performToggleIndex = async (serviceId: string, nextIndexed: boolean) => {
    const target = serviceMetas.find(s => s._id === serviceId);
    if (!target) return;
    try {
      setIsUpdatingIndex(true);
      // Ensure there is a service_meta document for this page
      const realId = await ensureServiceMetaForPage(target);

      const response = await fetch(`/api/admin/service-meta/${realId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ indexed: nextIndexed }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to update index status');
      }

      await fetchServiceMetas();
      if (onRefresh) onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update index status');
    } finally {
      setIsUpdatingIndex(false);
    }
  };

  const performToggleVisibility = async (serviceId: string, nextVisible: boolean) => {
    const target = serviceMetas.find(s => s._id === serviceId);
    if (!target) return;
    try {
      setIsUpdatingVisibility(true);
      const realId = await ensureServiceMetaForPage(target);

      const response = await fetch(`/api/admin/service-meta/${realId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isVisible: nextVisible }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to update visibility');
      }

      await fetchServiceMetas();
      if (onRefresh) onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update visibility');
    } finally {
      setIsUpdatingVisibility(false);
    }
  };

  const getStatusConfig = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.Draft;
  };

  /**
   * Ensure there is a persistent service_meta document for the given page.
   * For pages without SEO meta yet, this will create a minimal record so
   * index / visibility toggles can also be managed for them.
   * Returns the real database _id to use for further updates.
   */
  const ensureServiceMetaForPage = async (page: ServiceMetaLite): Promise<string> => {
    // If this row already comes from service_meta, its _id is the real one
    if (page.hasMeta && page._id) {
      return page._id;
    }

    // Create a minimal service_meta entry for this static page
    const payload = {
      serviceName: page.serviceName,
      slug: page.slug,
      metaTitle: page.serviceName,
      metaDescription: `Learn more about ${page.serviceName} on Make My Brand.`,
      canonicalUrl: page.canonicalUrl,
      status: 'Published',
      indexed: page.indexed ?? true,
      isVisible: page.isVisible ?? true,
    };

    const res = await fetch('/api/admin/service-meta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.id) {
      throw new Error(data.error || 'Failed to create service meta for page');
    }

    return data.id as string;
  };

  const statusOverview = useMemo(() => {
    const total = serviceMetas.length;
    let indexed = 0;
    let noIndex = 0;
    let visible = 0;
    let hidden = 0;

    serviceMetas.forEach((s) => {
      const isIndexed = s.indexed ?? true;
      const isVisible = s.isVisible ?? true;
      if (isIndexed) indexed += 1;
      else noIndex += 1;
      if (isVisible) visible += 1;
      else hidden += 1;
    });

    return { total, indexed, noIndex, visible, hidden };
  }, [serviceMetas]);

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              {isFiltering ? 'Filtering Service Pages...' : 'Loading Service Pages...'}
            </Text>
            <Text size="2" className="text-gray-600">
              {isFiltering
                ? 'Applying your filters to find matching pages'
                : 'Fetching your service pages from the database'}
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
            <Settings className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Service Pages
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={fetchServiceMetas}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  const renderEmptyState = () => (
    <div className="px-6 py-12 flex flex-col items-center justify-center text-center space-y-3">
      <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center mb-1">
        <Search className="h-6 w-6 text-blue-500" />
      </div>
      <p className="text-base font-medium text-gray-900">
        {hasFiltersApplied ? 'No pages match your filters' : 'No service pages detected yet'}
      </p>
      <p className="text-sm text-gray-500 max-w-md">
        {hasFiltersApplied
          ? 'Try clearing or adjusting the search and status filters to see more pages.'
          : 'Once service pages are created and deployed, they will automatically appear here for index and visibility control.'}
      </p>
    </div>
  );

  if (serviceMetas.length === 0 && !loading) {
    return (
      <Box className="bg-white rounded-2xl shadow-sm border border-gray-200">
        {renderEmptyState()}
      </Box>
    );
  }

  return (
    <Box className="bg-white rounded-2xl shadow-sm border border-gray-200">
      {/* Status Overview */}
      <div className="px-6 pt-5 pb-4 border-b border-gray-100 bg-gradient-to-r from-blue-50/60 via-white to-indigo-50/40">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <div className="group rounded-xl border border-gray-200 bg-white/80 p-4 hover:shadow-md hover:border-blue-200 transition-all duration-200 relative overflow-hidden">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-blue-500 rounded-r-full" />
            <div className="relative z-10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total Pages</p>
              <p className="text-2xl font-bold text-gray-900">{statusOverview.total}</p>
              <p className="text-[11px] text-gray-500 mt-1">
                Includes all service &amp; website pages detected in the app.
              </p>
            </div>
          </div>
          <div className="group rounded-xl border border-gray-200 bg-white/80 p-4 hover:shadow-md hover:border-green-200 transition-all duration-200 relative overflow-hidden">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-green-500 rounded-r-full" />
            <div className="relative z-10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Indexed Pages</p>
              <p className="text-2xl font-bold text-gray-900">{statusOverview.indexed}</p>
            </div>
          </div>
          <div className="group rounded-xl border border-gray-200 bg-white/80 p-4 hover:shadow-md hover:border-red-200 transition-all duration-200 relative overflow-hidden">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-red-500 rounded-r-full" />
            <div className="relative z-10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">No‑index Pages</p>
              <p className="text-2xl font-bold text-gray-900">{statusOverview.noIndex}</p>
            </div>
          </div>
          <div className="group rounded-xl border border-gray-200 bg-white/80 p-4 hover:shadow-md hover:border-emerald-200 transition-all duration-200 relative overflow-hidden">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-emerald-500 rounded-r-full" />
            <div className="relative z-10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Visible on Live</p>
              <p className="text-2xl font-bold text-gray-900">{statusOverview.visible}</p>
            </div>
          </div>
          <div className="group rounded-xl border border-gray-200 bg-white/80 p-4 hover:shadow-md hover:border-amber-200 transition-all duration-200 relative overflow-hidden">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-amber-500 rounded-r-full" />
            <div className="relative z-10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Hidden on Live</p>
              <p className="text-2xl font-bold text-gray-900">{statusOverview.hidden}</p>
            </div>
          </div>
         
        </div>
      </div>
      <Table.Root>
        <Table.Header>
          <Table.Row className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-t-lg">
            <Table.ColumnHeaderCell className="bg-transparent rounded-tl-lg">
              <Text weight="bold" size="2" className="text-gray-700">Service Page</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-700">Status</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-700">Index</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent">
              <Text weight="bold" size="2" className="text-gray-700">Visible on Live</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-700">Last Updated</Text>
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="bg-transparent rounded-tr-lg">
              <Text weight="bold" size="2" className="text-gray-700">Actions</Text>
            </Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {serviceMetas.map((service) => {
            const status = getStatusConfig(service.status);
            const StatusIcon = status.icon;

            return (
              <Table.Row
                key={service._id}
                className={`hover:bg-gray-50 ${service.hasMeta ? '' : 'bg-slate-50'}`}
              >
                <Table.Cell>
                  <Flex gap="3" align="center">
                    <Box className="flex-shrink-0 p-2 bg-blue-100 rounded-full shadow-sm">
                      <Globe className="h-5 w-5 text-blue-600" />
                    </Box>
                    <Box className="flex-1 min-w-0">
                      <Text weight="medium" className="text-gray-900 truncate">
                        {service.serviceName}
                      </Text>
                      <Text size="2" className="text-gray-500 truncate">
                        /{service.slug}
                      </Text>
                      {!service.hasMeta && (
                        <div className="mt-1">
                          <Badge variant="soft" color="orange" className="text-[10px]">
                            No SEO meta configured · managed as static page
                          </Badge>
                        </div>
                      )}
                    </Box>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Badge variant="soft" color={
                    service.status === 'Published' ? 'green' :
                      service.status === 'Draft' ? 'yellow' : 'blue'
                  }>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {service.status}
                  </Badge>
                </Table.Cell>
                <Table.Cell>
                  <Flex align="center" gap="2">
                    <Checkbox.Root
                      checked={service.indexed ?? true}
                      onCheckedChange={(checked) => {
                        const next = checked === true;
                        if (isUpdatingIndex) return;
                        setConfirmData({ page: service, type: 'index', nextValue: next });
                        setConfirmOpen(true);
                      }}
                      disabled={isUpdatingIndex}
                      className="relative inline-flex h-5 w-10 items-center rounded-full transition-colors bg-red-200 data-[state=checked]:bg-green-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label={(service.indexed ?? true) ? 'Indexed' : 'No Index'}
                    >
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 data-[state=checked]:translate-x-5" />
                    </Checkbox.Root>
                    <Badge variant="soft" color={(service.indexed ?? true) ? 'green' : 'red'}>
                      {(service.indexed ?? true) ? 'Indexed' : 'No Index'}
                    </Badge>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Flex align="center" gap="2">
                    <Checkbox.Root
                      checked={service.isVisible ?? true}
                      onCheckedChange={(checked) => {
                        const next = checked === true;
                        if (isUpdatingVisibility) return;
                        setConfirmData({ page: service, type: 'visibility', nextValue: next });
                        setConfirmOpen(true);
                      }}
                      disabled={isUpdatingVisibility}
                      className="relative inline-flex h-5 w-10 items-center rounded-full transition-colors bg-red-200 data-[state=checked]:bg-green-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label={(service.isVisible ?? true) ? 'Visible' : 'Hidden'}
                    >
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 data-[state=checked]:translate-x-5" />
                    </Checkbox.Root>
                    <Badge variant="soft" color={(service.isVisible ?? true) ? 'green' : 'red'}>
                      {(service.isVisible ?? true) ? 'Visible' : 'Hidden'}
                    </Badge>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="1" align="center">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <Text size="2" className="text-gray-500">
                      {service.lastModified}
                    </Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  <Flex gap="2" align="center">
                    <Link
                      href={service.canonicalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-2 py-1 text-[11px] font-medium text-blue-700 shadow-sm hover:bg-blue-50 hover:shadow transition-colors"
                      title="View live page"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Live</span>
                    </Link>
                    {service.hasMeta && (
                      <Link
                        href={`/admin/service-meta/${service._id}/edit`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50 hover:shadow transition-colors"
                        title="Open SEO settings for this page"
                      >
                        <Settings className="h-3.5 w-3.5" />
                        <span>SEO Settings</span>
                      </Link>
                    )}
                  </Flex>
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>

      {/* No pagination here: this view is meant to manage all pages at once. */}

      {/* Confirm Index / Visibility Toggle Modal */}
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={(open) => {
          if (!open && !confirmLoading) {
            setConfirmOpen(false);
            setConfirmData({ page: null, type: 'index', nextValue: true });
          }
        }}
        title={
          confirmData.type === 'index'
            ? confirmData.nextValue
              ? 'Enable indexing for this page?'
              : 'Disable indexing for this page?'
            : confirmData.nextValue
              ? 'Show this page on live site?'
              : 'Hide this page from live site?'
        }
        description={
          confirmData.page
            ? confirmData.type === 'index'
              ? `You are about to ${confirmData.nextValue ? 'set this page to Index' : 'set this page to No Index'}.\nPage: ${confirmData.page.serviceName} (/ ${confirmData.page.slug}).`
              : `You are about to ${confirmData.nextValue ? 'make this page Visible' : 'Hide this page from live site'}.\nPage: ${confirmData.page.serviceName} (/ ${confirmData.page.slug}).`
            : ''
        }
        confirmText={
          confirmData.type === 'index'
            ? confirmData.nextValue
              ? 'Yes, Index page'
              : 'Yes, No‑index page'
            : confirmData.nextValue
              ? 'Yes, Show on live'
              : 'Yes, Hide from live'
        }
        variant="info"
        loading={confirmLoading}
        onConfirm={async () => {
          if (!confirmData.page) return;
          try {
            setConfirmLoading(true);
            if (confirmData.type === 'index') {
              await performToggleIndex(confirmData.page._id, confirmData.nextValue);
            } else {
              await performToggleVisibility(confirmData.page._id, confirmData.nextValue);
            }
          } finally {
            setConfirmLoading(false);
          }
        }}
      />
    </Box>
  );
}


