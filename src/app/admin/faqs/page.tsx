"use client"
import FAQDashboard from '@/app/components/admin/FAQDashboard';
import { FAQFilters as FAQFiltersType } from '@/app/components/admin/FAQFilters';
import FAQList from '@/app/components/admin/FAQList';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';
import { Box, Button, Flex, Text } from '@radix-ui/themes';
import { Calendar, FileText, Tag, User } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';

function AdminFAQsContent() {
  const searchParams = useSearchParams();
  const blogSlugFromUrl = searchParams.get('blogSlug');

  const [filters, setFilters] = useState<FAQFiltersType>({
    searchTerm: '',
    selectedStatus: 'All',
    selectedMapping: 'All',
    selectedDateRange: 'All Time',
    selectedAuthor: 'All',
    blogSlug: blogSlugFromUrl || '',
  });

  const [refreshKey, setRefreshKey] = useState(0);

  // Track FAQ count for the given content and basic content info
  const [faqsTotalForContent, setFaqsTotalForContent] = useState<number | null>(null);
  const [contentInfo, setContentInfo] = useState<{
    title?: string;
    slug: string;
    author?: string;
    createdAt?: string;
    contentType?: 'blog' | 'news' | 'thought-leadership';
  } | null>(null);
  const [loadingContext, setLoadingContext] = useState(false);
  const [contextError, setContextError] = useState<string | null>(null);

  const formatDisplayDate = (iso?: string) => {
    if (!iso) return '—';
    try {
      const d = new Date(iso);
      return d.toLocaleString();
    } catch {
      return '—';
    }
  };

  // Listen for FAQ refresh events (from delete, create, etc.)
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('faq-refresh', handleRefresh);
    return () => {
      window.removeEventListener('faq-refresh', handleRefresh);
    };
  }, []);

  // Update filters when blogSlug changes in URL
  useEffect(() => {
    if (blogSlugFromUrl) {
      setFilters(prev => ({ ...prev, blogSlug: blogSlugFromUrl }));
    }
  }, [blogSlugFromUrl]);

  // When a blogSlug is present, check if there are FAQs for it and best-effort fetch content info
  useEffect(() => {
    const run = async () => {
      if (!blogSlugFromUrl) {
        setFaqsTotalForContent(null);
        setContentInfo(null);
        return;
      }
      try {
        setLoadingContext(true);
        setContextError(null);
        // 1) Check FAQs count for this slug
        const faqResp = await fetch(`/api/admin/faqs?blogSlug=${encodeURIComponent(blogSlugFromUrl)}&limit=1`);
        if (faqResp.ok) {
          const faqData = await faqResp.json();
          const total = faqData?.pagination?.totalCount ?? 0;
          setFaqsTotalForContent(total);
        } else {
          setFaqsTotalForContent(0);
        }

        // 2) Try to fetch content from all three types (blogs, news-pr, thought-leadership)
        const [blogResp, newsResp, thoughtResp] = await Promise.allSettled([
          fetch(`/api/blogs/${encodeURIComponent(blogSlugFromUrl)}?skipIncrement=true`),
          fetch(`/api/news-pr/${encodeURIComponent(blogSlugFromUrl)}?skipIncrement=true`),
          fetch(`/api/thought-leadership/${encodeURIComponent(blogSlugFromUrl)}?skipIncrement=true`)
        ]);

        let contentFound = false;

        // Check blogs first
        if (blogResp.status === 'fulfilled' && blogResp.value.ok) {
          const blogData = await blogResp.value.json();
          const blog = blogData?.blog;
          if (blog) {
            setContentInfo({
              title: blog.title,
              slug: blog.slug,
              author: blog.author,
              createdAt: blog.createdAt || blog.publishDate,
              contentType: 'blog'
            });
            contentFound = true;
          }
        }

        // Check news-pr if blog not found
        if (!contentFound && newsResp.status === 'fulfilled' && newsResp.value.ok) {
          const newsData = await newsResp.value.json();
          const news = newsData?.newsPr || newsData?.blog;
          if (news) {
            setContentInfo({
              title: news.title,
              slug: news.slug,
              author: news.author,
              createdAt: news.createdAt || news.publishDate,
              contentType: 'news'
            });
            contentFound = true;
          }
        }

        // Check thought-leadership if neither blog nor news found
        if (!contentFound && thoughtResp.status === 'fulfilled' && thoughtResp.value.ok) {
          const thoughtData = await thoughtResp.value.json();
          const thought = thoughtData?.thoughtLeadership || thoughtData?.blog;
          if (thought) {
            setContentInfo({
              title: thought.title,
              slug: thought.slug,
              author: thought.author,
              createdAt: thought.createdAt || thought.publishDate,
              contentType: 'thought-leadership'
            });
            contentFound = true;
          }
        }

        // If nothing found, set basic info
        if (!contentFound) {
          setContentInfo({ slug: blogSlugFromUrl });
        }
      } catch {
        setContextError('Failed to load content context');
        setContentInfo({ slug: blogSlugFromUrl });
      } finally {
        setLoadingContext(false);
      }
    };
    run();
  }, [blogSlugFromUrl]);

  // Memoize filters to prevent unnecessary re-renders
  const memoizedFilters = useMemo(() => filters, [filters]);

  const shouldShowCreateSection = !!blogSlugFromUrl && faqsTotalForContent === 0;

  // Get content type label for UI
  const getContentTypeLabel = () => {
    if (!contentInfo?.contentType) return 'content';
    switch (contentInfo.contentType) {
      case 'news':
        return 'News & PR';
      case 'thought-leadership':
        return 'Thought & Leadership';
      default:
        return 'blog';
    }
  };

  const contentTypeLabel = getContentTypeLabel();

  // If blogSlug is present in URL, show the filtered view with context info
  if (blogSlugFromUrl) {
    return (
      <div className="space-y-6">
        <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
            <div className="px-6 py-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex-1 min-w-[240px]">
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                    <h2 className="text-2xl font-medium text-gray-900 tracking-tight">
                      FAQs for <span className="text-blue-600">{contentTypeLabel}</span>
                    </h2>
                  </div>
                  <p className="text-gray-600 text-sm ml-4">
                    {contentInfo?.title ? (
                      <>
                        Managing FAQs for: <strong className="text-gray-900">{contentInfo.title}</strong>
                      </>
                    ) : (
                      <>Managing FAQs for: <strong className="text-gray-900">{blogSlugFromUrl}</strong></>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6">
            {shouldShowCreateSection ? (
              <Box className="space-y-4">
                <Box className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <Box className="p-5">
                    <Flex align="start" justify="between" gap="4">
                      <Box className="space-y-3">
                        <Text size="5" weight="medium" className="text-gray-900">No FAQs found for this {contentTypeLabel}</Text>

                        <Box className="rounded-md bg-gray-50 border border-gray-200 mt-5 p-4">
                          <Flex align="center" gap="2" className="text-gray-900">
                            <FileText className="h-4 w-4 text-gray-600" />
                            <Text size="2" weight="medium">Title:</Text>
                            <Text size="2">{contentInfo?.title || '—'}</Text>
                          </Flex>
                          <Flex align="center" gap="2" className="text-gray-900" style={{ marginTop: 8 }}>
                            <Tag className="h-4 w-4 text-gray-600" />
                            <Text size="2" weight="medium">Slug:</Text>
                            <Text size="2" className="break-all">{contentInfo?.slug}</Text>
                          </Flex>
                          <Flex align="center" gap="2" className="text-gray-900" style={{ marginTop: 8 }}>
                            <User className="h-4 w-4 text-gray-600" />
                            <Text size="2" weight="medium">Author:</Text>
                            <Text size="2">{contentInfo?.author || '—'}</Text>
                          </Flex>
                          <Flex align="center" gap="2" className="text-gray-900" style={{ marginTop: 8 }}>
                            <Calendar className="h-4 w-4 text-gray-600" />
                            <Text size="2" weight="medium">Created:</Text>
                            <Text size="2">{formatDisplayDate(contentInfo?.createdAt)}</Text>
                          </Flex>

                          <Box className="shrink-0 mt-5">
                            <Button asChild>
                              <Link href={`/admin/faqs/new?blogSlug=${blogSlugFromUrl}`}>
                                Create FAQ for this {contentTypeLabel}
                              </Link>
                            </Button>
                          </Box>
                        </Box>

                        {loadingContext && (
                          <Text size="1" className="text-gray-500">Loading {contentTypeLabel} details…</Text>
                        )}
                        {contextError && (
                          <Text size="1" className="text-red-600">{contextError}</Text>
                        )}
                      </Box>
                    </Flex>
                  </Box>
                </Box>
              </Box>
            ) : (
              <FAQList filters={memoizedFilters} />
            )}
          </div>
        </Box>
      </div>
    );
  }

  // Normal dashboard view with tabs
  return (
    <div className="space-y-6">
      <FAQDashboard refreshKey={refreshKey} />
    </div>
  );
}

export default function AdminFAQs() {
  return (
    <AuthorAndAbove>
      <Suspense
        fallback={
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
        }
      >
        <AdminFAQsContent />
      </Suspense>
    </AuthorAndAbove>
  );
}
