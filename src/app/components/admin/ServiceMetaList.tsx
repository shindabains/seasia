"use client"
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import * as Checkbox from '@radix-ui/react-checkbox';
import Link from 'next/link';
import {
  Table,
  Button,
  Badge,
  Text,
  Flex,
  Box
} from '@radix-ui/themes';
import {
  Pencil,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  FileText,
  Settings,
  Search,
  ExternalLink,
  Loader2,
  RefreshCw,
  Plus,
  Check,
  BarChart3,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import ServiceMetaDeleteModal from './ServiceMetaDeleteModal';
import ServiceMetaSeoModal from './ServiceMetaSeoModal';

interface ServiceMeta {
  _id: string;
  serviceName: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  status: 'Draft' | 'Published';
  createdAt: string;
  updatedAt: string;
  lastModified?: string;
}

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  status: 'Draft' | 'Published';
  author?: string;
  editor?: string;
  publishDate?: string;
  updatedAt: string;
  createdAt: string;
  lastModified?: string;
  postType?: 'blog' | 'news-pr' | 'thought-leadership';
}

interface ServiceMetaFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
}

interface ServiceMetaListProps {
  filters: ServiceMetaFilters;
  onRefresh?: () => void;
}

interface ServiceMetaResponse {
  items: ServiceMeta[];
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

const getSeoScoreColor = (score: number) => {
  if (score >= 90) return 'bg-green-100 text-green-800';
  if (score >= 80) return 'bg-blue-100 text-blue-800';
  if (score >= 70) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

// Menu structure based on navbar
interface MenuCategory {
  name: string;
  slugPatterns?: string[];
  subCategories?: { name: string; slugPatterns: string[] }[];
}

const menuCategories: MenuCategory[] = [
  {
    name: 'Service Pages',
    subCategories: [
      {
        name: 'Design/Development-as-a-Service',
        slugPatterns: ['design-development-as-a-service', 'ui-ux-design', 'website-development', 'graphic-design']
      },
      {
        name: 'Growth-as-a-Service',
        slugPatterns: ['growth-as-a-service', 'organic-visibility', 'performance-marketing', 'content-marketing']
      },
      {
        name: 'AI-as-a-Service',
        slugPatterns: ['ai-as-a-service']
      },
      {
        name: 'Staff-as-a-Service',
        slugPatterns: ['staff-as-a-service']
      },
      {
        name: 'About Us',
        slugPatterns: ['about-us']
      },
      {
        name: 'BDLC',
        slugPatterns: ['brand-development-lifecycle', 'bdlc']
      }
    ]
  },
  {
    name: 'A to Z of Branding',
    slugPatterns: ['a-to-z-of-branding']
  },
  {
    name: 'Industries',
    slugPatterns: ['industries/healthcare', 'industries/real-estate', 'industries/e-commerce', 'industries/hospitality', 'industries/ed-tech', 'healthcare', 'real-estate', 'e-commerce', 'hospitality', 'ed-tech']
  },
  {
    name: 'Success Stories',
    subCategories: [
      {
        name: 'Case Studies',
        slugPatterns: ['case-study', 'case-studies']
      },
      {
        name: 'Testimonial',
        slugPatterns: ['testimonial', 'testimonials']
      }
    ]
  },
  {
    name: 'Resources',
    slugPatterns: ['blogs', 'news-pr', 'thought-leadership', 'resources']
  },
  {
    name: 'Other Supporting Pages',
    slugPatterns: ['privacy-policy', 'cookies', 'terms-conditions', 'contact-us', 'thankyou', 'thank-you', 'coming-soon']
  },
  {
    name: 'Blogs',
    slugPatterns: ['blogs']
  },
  {
    name: 'News Pr',
    slugPatterns: ['news-pr']
  },
  {
    name: 'ThoughtLeadership',
    slugPatterns: ['thought-leadership']
  }
];

// Function to categorize a page based on its slug
const categorizePage = (slug: string): { category: string; subCategory?: string } => {
  const normalizedSlug = slug.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
  
  // Helper function to check if slug matches a pattern
  const matchesPattern = (slug: string, pattern: string): boolean => {
    const normalizedPattern = pattern.toLowerCase();
    // Exact match
    if (slug === normalizedPattern) return true;
    // Starts with pattern followed by / (for nested routes)
    if (slug.startsWith(normalizedPattern + '/')) return true;
    return false;
  };
  
  // Check categories in order of specificity
  
  // 1. Check A to Z of Branding (exact match or starts with)
  if (normalizedSlug === 'a-to-z-of-branding' || normalizedSlug.startsWith('a-to-z-of-branding/')) {
    return { category: 'A to Z of Branding' };
  }
  
  // 2. Check Service Pages subcategories first (most specific)
  const servicePagesCategory = menuCategories.find(c => c.name === 'Service Pages');
  if (servicePagesCategory?.subCategories) {
    for (const subCategory of servicePagesCategory.subCategories) {
      for (const pattern of subCategory.slugPatterns) {
        if (matchesPattern(normalizedSlug, pattern)) {
          return { category: 'Service Pages', subCategory: subCategory.name };
        }
      }
    }
  }
  
  // 3. Check Success Stories subcategories
  const successStoriesCategory = menuCategories.find(c => c.name === 'Success Stories');
  if (successStoriesCategory?.subCategories) {
    for (const subCategory of successStoriesCategory.subCategories) {
      for (const pattern of subCategory.slugPatterns) {
        if (matchesPattern(normalizedSlug, pattern)) {
          return { category: 'Success Stories', subCategory: subCategory.name };
        }
      }
    }
  }
  
  // 4. Check Industries (with /industries/ prefix or exact match)
  if (normalizedSlug.startsWith('industries/')) {
    return { category: 'Industries' };
  }
  const industryPatterns = ['healthcare', 'real-estate', 'e-commerce', 'hospitality', 'ed-tech'];
  for (const pattern of industryPatterns) {
    if (normalizedSlug === pattern.toLowerCase()) {
      return { category: 'Industries' };
    }
  }
  
  // 5. Check Blogs (exact match or starts with) - check before other patterns
  if (normalizedSlug === 'blogs' || normalizedSlug.startsWith('blogs/')) {
    return { category: 'Blogs' };
  }
  
  // 6. Check News Pr (exact match or starts with)
  if (normalizedSlug === 'news-pr' || normalizedSlug.startsWith('news-pr/')) {
    return { category: 'News Pr' };
  }
  
  // 7. Check ThoughtLeadership (exact match or starts with)
  if (normalizedSlug === 'thought-leadership' || normalizedSlug.startsWith('thought-leadership/')) {
    return { category: 'ThoughtLeadership' };
  }
  
  // 8. Check Resources (exact match only - these are top-level routes)
  if (normalizedSlug === 'resources') {
    return { category: 'Resources' };
  }
  
  // 9. Check Other Supporting Pages
  const otherPagesPatterns = ['privacy-policy', 'cookies', 'terms-conditions', 'contact-us', 'thankyou', 'thank-you', 'coming-soon'];
  for (const pattern of otherPagesPatterns) {
    if (matchesPattern(normalizedSlug, pattern)) {
      return { category: 'Other Supporting Pages' };
    }
  }
  
  // 10. Default to "Other Supporting Pages" for any unmatched pages
  return { category: 'Other Supporting Pages' };
};

export default function ServiceMetaList({ filters, onRefresh }: ServiceMetaListProps) {
  const [serviceMetas, setServiceMetas] = useState<Array<ServiceMeta & { postType?: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [hasFiltersApplied, setHasFiltersApplied] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedServiceMetaForDelete, setSelectedServiceMetaForDelete] = useState<ServiceMeta | null>(null);
  const [isSeoModalOpen, setIsSeoModalOpen] = useState(false);
  const [selectedServiceMetaForSeo, setSelectedServiceMetaForSeo] = useState<ServiceMeta | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [expandedSubCategories, setExpandedSubCategories] = useState<Set<string>>(new Set());

  // Memoize filters to prevent unnecessary re-renders
  const memoizedFilters = useMemo(() => filters, [filters]);

  // Check if any filters are applied
  const isFiltering = useMemo(() => {
    return (
      filters.searchTerm.trim() !== '' ||
      filters.selectedStatus !== 'All' ||
      filters.selectedDateRange !== 'All Time' ||
      filters.dateFrom !== undefined ||
      filters.dateTo !== undefined
    );
  }, [filters]);

  const fetchServiceMetas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Build query parameters from filters - fetch all records without pagination
      const queryParams = new URLSearchParams({
        page: '1',
        limit: '0', // 0 means fetch all records
      });

      // Add filter parameters
      if (memoizedFilters.searchTerm) {
        queryParams.append('search', memoizedFilters.searchTerm);
      }
      if (memoizedFilters.selectedStatus !== 'All') {
        queryParams.append('status', memoizedFilters.selectedStatus);
      }
      if (memoizedFilters.selectedDateRange !== 'All Time') {
        queryParams.append('dateRange', memoizedFilters.selectedDateRange);
      }
      if (memoizedFilters.dateFrom) {
        queryParams.append('dateFrom', memoizedFilters.dateFrom);
      }
      if (memoizedFilters.dateTo) {
        queryParams.append('dateTo', memoizedFilters.dateTo);
      }

      // Build post query parameters
      const postQueryParams = new URLSearchParams({
        page: '1',
        limit: '0', // Fetch all posts
      });
      
      if (memoizedFilters.selectedStatus !== 'All') {
        postQueryParams.append('status', memoizedFilters.selectedStatus);
      }
      
      if (memoizedFilters.searchTerm) {
        postQueryParams.append('search', memoizedFilters.searchTerm);
      }

      // Fetch service metas and posts in parallel
      const [serviceMetaRes, blogsRes, newsPrRes, thoughtLeadershipRes] = await Promise.all([
        fetch(`/api/admin/service-meta?${queryParams.toString()}`),
        fetch(`/api/admin/blog?${postQueryParams.toString()}`),
        fetch(`/api/admin/news-pr?${postQueryParams.toString()}`),
        fetch(`/api/admin/thought-leadership?${postQueryParams.toString()}`)
      ]);

      if (!serviceMetaRes.ok) {
        throw new Error('Failed to fetch service metas');
      }

      const serviceMetaData: ServiceMetaResponse = await serviceMetaRes.json();
      
      // Fetch posts data (blogs, news-pr, thought-leadership)
      let blogsData: BlogPost[] = [];
      let newsPrData: BlogPost[] = [];
      let thoughtLeadershipData: BlogPost[] = [];

      if (blogsRes.ok) {
        const blogsResponse = await blogsRes.json();
        blogsData = (blogsResponse.blogs || []).map((post: BlogPost) => ({
          ...post,
          lastModified: formatLastModified(post.updatedAt),
          postType: 'blog' as const
        }));
      }

      if (newsPrRes.ok) {
        const newsPrResponse = await newsPrRes.json();
        newsPrData = (newsPrResponse.newsPr || []).map((post: BlogPost) => ({
          ...post,
          lastModified: formatLastModified(post.updatedAt),
          postType: 'news-pr' as const
        }));
      }

      if (thoughtLeadershipRes.ok) {
        const thoughtLeadershipResponse = await thoughtLeadershipRes.json();
        thoughtLeadershipData = (thoughtLeadershipResponse.thoughtLeadership || []).map((post: BlogPost) => ({
          ...post,
          lastModified: formatLastModified(post.updatedAt),
          postType: 'thought-leadership' as const
        }));
      }

      // Combine service metas with posts
      // Convert posts to ServiceMeta-like format for display
      const postsAsServiceMeta: Array<ServiceMeta & { postType?: string }> = [
        ...blogsData.map(post => ({
          _id: post._id,
          serviceName: post.title,
          slug: `blogs/${post.slug}`,
          metaTitle: post.title,
          metaDescription: '',
          canonicalUrl: `https://makemybrandlabs.com/blog/${post.slug}`,
          status: post.status,
          createdAt: post.createdAt,
          updatedAt: post.updatedAt,
          lastModified: post.lastModified || formatLastModified(post.updatedAt),
          postType: 'blog' as const
        })),
        ...newsPrData.map(post => ({
          _id: post._id,
          serviceName: post.title,
          slug: `news-pr/${post.slug}`,
          metaTitle: post.title,
          metaDescription: '',
          canonicalUrl: `https://makemybrandlabs.com/news-pr/${post.slug}`,
          status: post.status,
          createdAt: post.createdAt,
          updatedAt: post.updatedAt,
          lastModified: post.lastModified || formatLastModified(post.updatedAt),
          postType: 'news-pr' as const
        })),
        ...thoughtLeadershipData.map(post => ({
          _id: post._id,
          serviceName: post.title,
          slug: `thought-leadership/${post.slug}`,
          metaTitle: post.title,
          metaDescription: '',
          canonicalUrl: `https://makemybrandlabs.com/thought-leadership/${post.slug}`,
          status: post.status,
          createdAt: post.createdAt,
          updatedAt: post.updatedAt,
          lastModified: post.lastModified || formatLastModified(post.updatedAt),
          postType: 'thought-leadership' as const
        }))
      ];

      // Add lastModified field for service metas
      const serviceMetasWithLastModified = serviceMetaData.items.map(service => ({
        ...service,
        lastModified: formatLastModified(service.updatedAt)
      }));

      // Combine all items
      const allItems: Array<ServiceMeta & { postType?: string }> = [...serviceMetasWithLastModified, ...postsAsServiceMeta];

      setServiceMetas(allItems);
      setHasFiltersApplied(isFiltering);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch service metas');
    } finally {
      setLoading(false);
    }
  }, [memoizedFilters, isFiltering]);

  // Fetch service metas from API when filters change
  useEffect(() => {
    fetchServiceMetas();
  }, [memoizedFilters, fetchServiceMetas]);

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

  const handleSelectService = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      setSelectedServices(selectedServices.filter(id => id !== serviceId));
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const handleDeleteServiceMeta = async (serviceId: string) => {
    try {
      const response = await fetch(`/api/admin/service-meta/${serviceId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete service meta');
      }

      // Refresh the service meta list
      await fetchServiceMetas();
      setIsDeleteModalOpen(false);
      setSelectedServiceMetaForDelete(null);
      if (onRefresh) {
        onRefresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete service meta');
    }
  };

  const openDeleteModal = (serviceMeta: ServiceMeta) => {
    if (!serviceMeta || !serviceMeta._id || !serviceMeta.serviceName) {
      console.error('Invalid service meta provided to openDeleteModal:', serviceMeta);
      setError('Cannot delete service meta: Invalid data');
      return;
    }

    setSelectedServiceMetaForDelete(serviceMeta);
    setIsDeleteModalOpen(true);
    // Clear any existing errors
    setError(null);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedServiceMetaForDelete(null);
  };

  const openSeoModal = (serviceMeta: ServiceMeta) => {
    if (!serviceMeta || !serviceMeta._id) {
      console.error('Invalid service meta provided to openSeoModal:', serviceMeta);
      return;
    }

    setSelectedServiceMetaForSeo(serviceMeta);
    setIsSeoModalOpen(true);
  };

  const closeSeoModal = () => {
    setIsSeoModalOpen(false);
    setSelectedServiceMetaForSeo(null);
  };

  const getStatusConfig = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.Draft;
  };

  const calculateSeoScore = (service: ServiceMeta) => {
    let score = 50; // Base score

    // Meta title length (optimal: 30-60 characters)
    const titleLength = service.metaTitle?.length || 0;
    if (titleLength >= 30 && titleLength <= 60) score += 20;
    else if (titleLength >= 20 && titleLength <= 70) score += 10;

    // Meta description length (optimal: 120-160 characters)
    const descLength = service.metaDescription?.length || 0;
    if (descLength >= 120 && descLength <= 160) score += 20;
    else if (descLength >= 100 && descLength <= 180) score += 10;

    // OG tags present
    if (service.ogTitle && service.ogDescription && service.ogImage) score += 10;

    return Math.min(100, score);
  };

  // Group pages by category
  const groupedPages = useMemo(() => {
    const groups: Record<string, Record<string, (ServiceMeta & { postType?: string })[]>> = {};
    
    serviceMetas.forEach(service => {
      // Check if this is a post (blog, news-pr, or thought-leadership)
      const postType = (service as ServiceMeta & { postType?: string }).postType;
      
      let category: string;
      let subCategory: string | undefined;
      
      if (postType === 'blog') {
        category = 'Blogs';
      } else if (postType === 'news-pr') {
        category = 'News Pr';
      } else if (postType === 'thought-leadership') {
        category = 'ThoughtLeadership';
      } else {
        // Regular service page - categorize normally
        const categorized = categorizePage(service.slug);
        category = categorized.category;
        subCategory = categorized.subCategory;
      }
      
      if (!groups[category]) {
        groups[category] = {};
      }
      
      const groupKey = subCategory || 'main';
      if (!groups[category][groupKey]) {
        groups[category][groupKey] = [];
      }
      
      groups[category][groupKey].push(service as ServiceMeta & { postType?: string });
    });
    
    return groups;
  }, [serviceMetas]);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const toggleSubCategory = (category: string, subCategory: string) => {
    const key = `${category}-${subCategory}`;
    setExpandedSubCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  // Render service row component
  const renderServiceRow = (service: ServiceMeta & { postType?: string }) => {
    const status = getStatusConfig(service.status);
    const StatusIcon = status.icon;
    const seoScore = calculateSeoScore(service);
    const isPost = service.postType !== undefined;

    return (
      <div
        key={service._id}
        className="px-10 py-3 border-b border-gray-100 hover:bg-blue-50/50 transition-colors"
      >
        <Flex align="center" gap="4" justify="between">
          <Flex align="center" gap="3" className="flex-1 min-w-0">
            <Checkbox.Root
              checked={selectedServices.includes(service._id)}
              onCheckedChange={() => handleSelectService(service._id)}
              className="h-4 w-4 rounded border border-gray-300 bg-white data-[state=checked]:bg-primary data-[state=checked]:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <Checkbox.Indicator>
                <Check className="h-3 w-3 text-white" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <Box className="flex-shrink-0 p-1.5 bg-blue-100 rounded">
              <Settings className="h-4 w-4 text-blue-600" />
            </Box>
            <Box className="flex-1 min-w-0">
              <Text weight="medium" size="2" className="text-gray-900 truncate">
                {service.serviceName}
              </Text>
              <Text size="1" className="text-gray-500 truncate font-mono">
                /{service.slug}
              </Text>
            </Box>
          </Flex>
          
          <Flex align="center" gap="3">
            <Badge variant="soft" color={
              service.status === 'Published' ? 'green' :
              service.status === 'Draft' ? 'yellow' : 'blue'
            } size="1">
              <StatusIcon className="h-3 w-3 mr-1" />
              {service.status}
            </Badge>
            {!isPost && (
              <Badge variant="soft" className={getSeoScoreColor(seoScore)} size="1">
                {seoScore}/100
              </Badge>
            )}
            <Text size="1" className="text-gray-500 min-w-[80px]">
              {service.lastModified}
            </Text>
            <Flex gap="1">
              {!isPost && (
                <button
                  onClick={() => openSeoModal(service)}
                  title="View SEO Analysis"
                  className="p-1.5 rounded hover:bg-green-50 text-green-600 transition-colors"
                >
                  <BarChart3 className="h-4 w-4" />
                </button>
              )}
              {isPost ? (
                <>
                  {service.postType === 'blog' && (
                    <Link
                      href={`/admin/blog/${service._id}/edit`}
                      className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  )}
                  {service.postType === 'news-pr' && (
                    <Link
                      href={`/admin/news-pr/${service._id}/edit`}
                      className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  )}
                  {service.postType === 'thought-leadership' && (
                    <Link
                      href={`/admin/thought-leadership/${service._id}/edit`}
                      className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link
                    href={`/admin/service-meta/${service._id}/edit`}
                    className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/admin/service-meta/${service._id}/view`}
                    className="p-1.5 rounded hover:bg-indigo-50 text-indigo-600 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                </>
              )}
              <a
                href={service.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-gray-100 text-gray-600 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              {!isPost && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openDeleteModal(service);
                  }}
                  title="Delete Service Meta"
                  className="p-1.5 rounded hover:bg-red-50 text-red-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </Flex>
          </Flex>
        </Flex>
      </div>
    );
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              {isFiltering ? 'Filtering Service Metas...' : 'Loading Service Metas...'}
            </Text>
            <Text size="2" className="text-gray-600">
              {isFiltering
                ? 'Applying your filters to find matching content'
                : 'Fetching your service meta data from the database'
              }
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
            <FileText className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Service Metas
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <Button onClick={fetchServiceMetas} variant="soft" color="red">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Box>
    );
  }

  if (serviceMetas.length === 0 && !loading) {
    return (
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.Cell colSpan={6} className="text-center py-12">
              {hasFiltersApplied ? (
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                    <Search className="h-6 w-6 text-blue-600" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Service Pages Match Your Filters
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Try adjusting your search terms or filters to find what you&apos;re looking for.
                  </Text>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center gap-3">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <Settings className="h-6 w-6 text-gray-400" />
                  </div>
                  <Text size="3" weight="medium" className="text-gray-900 mb-2">
                    No Service Pages Created Yet
                  </Text>
                  <Text size="2" className="text-gray-600 mb-6">
                    Get started by creating your first service page to manage metadata and SEO settings.
                  </Text>
                  <Link
                    href="/admin/service-meta/new"
                    className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Plus className="h-3.5 w-3.5" />
                    </div>
                    <span>Create Service Page</span>
                  </Link>
                </div>
              )}
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    );
  }

  return (
    <Box className="bg-white rounded-lg shadow-sm border border-gray-200">

      {/* Dropdown Menu Structure */}
      <div className="divide-y divide-gray-200">
        {Object.entries(groupedPages).map(([category, subGroups]) => {
          const isExpanded = expandedCategories.has(category);
          const categoryTotal = Object.values(subGroups).flat().length;
          
          return (
            <div key={category} className="border-b border-gray-200 last:border-b-0">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <Flex align="center" gap="3">
                  {isExpanded ? (
                    <ChevronDown className="h-5 w-5 text-gray-600" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-600" />
                  )}
                  <Text weight="bold" size="3" className="text-gray-900">
                    {category}
                  </Text>
                  <Badge variant="soft" color="blue" size="1">
                    {categoryTotal} {categoryTotal === 1 ? 'page' : 'pages'}
                  </Badge>
                </Flex>
              </button>

              {/* Subcategories or Pages */}
              {isExpanded && (
                <div className="bg-gray-50">
                  {Object.entries(subGroups).map(([subGroupKey, pages]) => {
                    const categoryInfo = menuCategories.find(c => c.name === category);
                    const subCategory = categoryInfo?.subCategories?.find(sc => sc.name === subGroupKey);
                    const isSubCategoryExpanded = expandedSubCategories.has(`${category}-${subGroupKey}`);
                    const showSubCategory = subGroupKey !== 'main' && subCategory;

                    return (
                      <div key={subGroupKey} className="border-t border-gray-200 first:border-t-0">
                        {showSubCategory ? (
                          <>
                            {/* Subcategory Header */}
                            <button
                              onClick={() => toggleSubCategory(category, subGroupKey)}
                              className="w-full px-10 py-3 flex items-center justify-between hover:bg-gray-100 transition-colors"
                            >
                              <Flex align="center" gap="3">
                                {isSubCategoryExpanded ? (
                                  <ChevronDown className="h-4 w-4 text-gray-500" />
                                ) : (
                                  <ChevronRight className="h-4 w-4 text-gray-500" />
                                )}
                                <Text weight="medium" size="2" className="text-gray-700">
                                  {subGroupKey}
                                </Text>
                                <Badge variant="soft" color="gray" size="1">
                                  {pages.length}
                                </Badge>
                              </Flex>
                            </button>
                            {/* Pages under subcategory */}
                            {isSubCategoryExpanded && (
                              <div className="bg-white">
                                {pages.map((service) => renderServiceRow(service))}
                              </div>
                            )}
                          </>
                        ) : (
                          // Pages without subcategory
                          <div className="bg-white">
                            {pages.map((service) => renderServiceRow(service))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>


      {/* Service Meta Delete Modal */}
      <ServiceMetaDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        serviceMeta={selectedServiceMetaForDelete}
        onConfirmDelete={handleDeleteServiceMeta}
      />

      {/* Service Meta SEO Modal */}
      <ServiceMetaSeoModal
        isOpen={isSeoModalOpen}
        onClose={closeSeoModal}
        serviceMeta={selectedServiceMetaForSeo}
      />
    </Box>
  );
}
