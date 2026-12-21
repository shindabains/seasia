"use client";

import * as style from "../components/primitives/common.js";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import ImageWithLoader from "../components/ImageWithLoader";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  tags?: string[];
  status: string;
  publishDate?: string;
  views?: number;
  readTime?: number;
  formattedDate?: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface BlogListClientProps {
  initialBlogs: BlogPost[];
  initialPagination: Pagination;
}

export default function BlogListClient({ initialBlogs, initialPagination }: BlogListClientProps) {
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [page, setPage] = useState<number>(initialPagination.page);
  const [hasMore, setHasMore] = useState<boolean>(initialPagination.page < initialPagination.pages);
  const [activeCategory, setActiveCategory] = useState("All Topics");
  const [categories, setCategories] = useState<string[]>(["All Topics"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeCategoryRef = useRef(activeCategory);
  const INITIAL_LIMIT = 9;
  const LOAD_MORE_LIMIT = 9;


  const limit = INITIAL_LIMIT;
  // const limit = initialPagination.limit;





  // Keep ref in sync with state
  useEffect(() => {
    activeCategoryRef.current = activeCategory;
  }, [activeCategory]);

  const filteredCategories = categories.filter((cat) =>
    cat.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  // Extract unique categories from blogs
  useEffect(() => {
    const uniqueCategories = new Set<string>(["All Topics"]);
    initialBlogs.forEach((blog) => {
      if (blog.tags && blog.tags.length > 0) {
        blog.tags.forEach((tag) => uniqueCategories.add(tag));
      }
    });
    setCategories(Array.from(uniqueCategories));
  }, [initialBlogs]);

  // Fetch blogs for a category and/or search query (resets the list)
  const fetchBlogs = async (category: string, search: string = "", scrollToTop: boolean = false) => {
    setIsLoading(true);
    try {
      let url = `/api/blogs?page=1&limit=${limit}`;
      if (category !== "All Topics") {
        url += `&category=${encodeURIComponent(category)}`;
      }
      if (search.trim()) {
        url += `&search=${encodeURIComponent(search.trim())}`;
      }

      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
      
        cacheRef.current = {}; // reset old cache
        isFetchingRef.current = false;
      
        // Store fetched page in cache
        cacheRef.current[1] = data.blogs;
        setBlogs(data.blogs);
        setPage(1);
        setHasMore(data.pagination.page < data.pagination.pages);

        if (scrollToTop) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const current = loadMoreRef.current;
  
    if (!current || !hasMore) return;
  
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetchingRef.current) {
          loadMoreBlogs();
        }
      },
      {
        root: null,
        rootMargin: "800px",
        threshold: 0,
      }
    );
  
    observer.observe(current);
  
    return () => {
      observer.unobserve(current);
      observer.disconnect();
    };
  }, [hasMore, page]);

  const isFetchingRef = useRef(false);
  // Load more blogs (appends to existing list) 
  const cacheRef = useRef<Record<number, BlogPost[]>>({}); // 🔥 add this at top with other refs

  const loadMoreBlogs = async () => {
    if (isFetchingRef.current) return;
  
    const nextPage = page + 1;
  
    // Use cache first
    if (cacheRef.current[nextPage]) {
      setBlogs((prev) => {
        const existingIds = new Set(prev.map((b) => b._id));
        const cachedBlogs = cacheRef.current[nextPage].filter(
          (b) => !existingIds.has(b._id)
        );
  
        return [...prev, ...cachedBlogs];
      });
  
      setPage(nextPage);
      return;
    }
  
    isFetchingRef.current = true;
    setIsLoadingMore(true);
  
    try {
      let url = `/api/blogs?page=${nextPage}&limit=${LOAD_MORE_LIMIT}`;
  
      if (activeCategory !== "All Topics") {
        url += `&category=${encodeURIComponent(activeCategory)}`;
      }
  
      if (searchQuery.trim()) {
        url += `&search=${encodeURIComponent(searchQuery.trim())}`;
      }
  
      const response = await fetch(url);
  
      if (response.ok) {
        const data = await response.json();
  
        // Store new page in cache
        cacheRef.current[nextPage] = data.blogs;
  
        // Prevent duplicates
        setBlogs((prev) => {
          const existingIds = new Set(prev.map((b) => b._id));
          const newBlogs = data.blogs.filter(
            (b: BlogPost) => !existingIds.has(b._id)
          );
  
          return [...prev, ...newBlogs];
        });
  
        setPage(nextPage);
        setHasMore(data.pagination.page < data.pagination.pages);
      }
    } catch (error) {
      console.error("Error loading more blogs:", error);
    } finally {
      setIsLoadingMore(false);
      isFetchingRef.current = false;
    }
  };
  
  const [imgSrc, setImgSrc] = useState("/images/fallback-image.png");
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setSearchQuery("");
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    fetchBlogs(category, "", true);
  };

  // Debounced search handler - uses ref to avoid stale closure
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      const currentCategory = activeCategoryRef.current;
      fetchBlogs(currentCategory, value);
    }, 400);
  };

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // Get featured posts (first 3 posts - prioritize those with images)
  const postsWithImages = blogs.filter((post) => post.featuredImage);
  const postsWithoutImages = blogs.filter((post) => !post.featuredImage);

  // Take posts with images first, then fill remaining slots with posts without images
  const featuredPosts = [
    ...postsWithImages.slice(0, 3),
    ...postsWithoutImages.slice(0, Math.max(0, 3 - postsWithImages.length))
  ].slice(0, 3);

  // Get regular posts (all posts not in featured). Grid shows featured 2, 3 then regular posts.
  const featuredIds = new Set(featuredPosts.map(p => p._id));
  const regularPosts = blogs.filter((post) => !featuredIds.has(post._id));
  const gridPosts = [...featuredPosts.slice(1, 3), ...regularPosts];

  const mobileChipCategories = [
    "Artificial Intelligence",
    "Software Development",
    "E-Commerce",
    "Healthcare",
    "Software Testing",
    "App Development",
    "Web Development",
    "IOT",
  ];

  return (
    <main className="bg-[#F9F9F9]">
      {/* Hero Section */}
      <section className="bg-white py-10 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h1 className="font-bold">Our Blogs</h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Stay updated with the latest insights, trends, and innovations in technology
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pt-8 pb-16 xl:py-16 px-3 2xl:px-0 xl:mt-4">
        <div className="container mx-auto">
          <div className="xl:hidden mb-8">
            <div className="flex flex-wrap gap-2.5">
              {mobileChipCategories.map((category) => {
                const isActive = activeCategory === category;
                const label = category.toLowerCase() === "cybersecurity" ? "Cybersecurity" : category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(isActive ? "All Topics" : category)}
                    className={`rounded-full border bg-white px-3 py-1.5 text-[12px] font-medium transition-colors ${
                      isActive
                        ? "border-[#337BFF] text-[#337BFF]"
                        : "border-[#D0D5DD] text-[#344054]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <div className="relative mt-5">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full bg-transparent py-2 pl-8 pr-8 text-base text-gray-800 placeholder:text-gray-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label="Clear search"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          <div className={`${style.grid.base} gap-6`}>
            <div className={`${style.grid.span(9)} min-h-[800px]`}>
              {/* Loading State - only in blog section */}
              {isLoading && (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#337BFF]"></div>
                </div>
              )}

              {/* No Results - only in blog section */}
              {!isLoading && blogs.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-gray-600 text-lg">No blogs found.</p>
                </div>
              )}

              {/* Blog Content */}
              {!isLoading && blogs.length > 0 && (
                <>
                  {/* Featured Post - Large */}
                 

                  <div className="hidden lg:block">
                  {featuredPosts[0] && (
                    <Link href={`/blog/${featuredPosts[0].slug}`} className="group cursor-pointer block">
                      <div className="relative h-[560px] overflow-hidden shadow-lg">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10" />
                        {featuredPosts[0].featuredImage ? (
                          <ImageWithLoader
                            src={featuredPosts[0].featuredImage}
                            alt={featuredPosts[0].featuredImageAlt || featuredPosts[0].title}
                            fill
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, 60vw"
                            priority
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gray-300" />
                        )}
                        <div className="absolute bottom-0 left-0 right-0 p-8 z-20 text-white">
                          {featuredPosts[0].tags && featuredPosts[0].tags[0] && (
                            <span className="text-xs bg-[#337BFF] px-3 py-1 rounded-full mb-3 inline-block">
                              {featuredPosts[0].tags[0]}
                            </span>
                          )}
                          <h5 className="font-bold leading-tight sm:max-w-lg">
                            {featuredPosts[0].title}
                          </h5>
                          <div className="flex items-center gap-3 mt-3 text-sm text-white/80">

                            {featuredPosts[0].formattedDate && (
                              <>

                                <span>{featuredPosts[0].formattedDate}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}
                  </div>

                  <div className="block lg:hidden">
                  {featuredPosts[0] && (
                   <Link
                   key={featuredPosts[0]._id}
                   href={`/blog/${featuredPosts[0].slug}`}
                   className="group cursor-pointer"
                 >
                   <div className="bg-white border border-gray-100 h-full transition-all duration-300">

                     <div className="relative h-[220px] overflow-hidden">
                       <ImageWithLoader
                         src={featuredPosts[0].featuredImage || "/images/fallback-image.png"}
                         alt={featuredPosts[0].featuredImageAlt || featuredPosts[0].title}
                         fill
                         className="object-cover transition-transform duration-500 group-hover:scale-105"
                         priority
                       />
                     </div>

                     <div className="p-5 relative">
                       <div className="absolute top-5 right-5">
                         <svg className="w-5 h-5 text-gray-400 group-hover:text-[#337BFF] transition-colors -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                         </svg>
                       </div>

                       {featuredPosts[0].tags?.[0] && (
                         <span className="text-xs text-[#337BFF] font-medium mb-2 block">
                           {featuredPosts[0].tags[0]}
                         </span>
                       )}

                       <h5 className="!font-semibold !text-xl mb-3 line-clamp-2 pr-8 group-hover:text-[#337BFF]">
                         {featuredPosts[0].title}
                       </h5>

                       {featuredPosts[0].excerpt && (
                         <p className="text-gray-500 line-clamp-2 text-sm">
                           {featuredPosts[0].excerpt}
                         </p>
                       )}

                       <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                         {featuredPosts[0].formattedDate && <span>{featuredPosts[0].formattedDate}</span>}
                         {featuredPosts[0].author && (
                           <>
                             <span>•</span>
                             <span>By {featuredPosts[0].author}</span>
                           </>
                         )}
                       </div>
                     </div>
                   </div>
                 </Link>
                  )}
                  </div>

                 

                </>
              )}



              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

                {/* 🔥 POSTS */}
                {gridPosts.map((post) => (
                  <Link
                    key={post._id}
                    href={`/blog/${post.slug}`}
                    className="group cursor-pointer"
                  >
                    <div className="bg-white border border-gray-100 h-full transition-all duration-300">

                      <div className="relative h-[220px] overflow-hidden">
                        <ImageWithLoader
                          src={post.featuredImage || "/images/fallback-image.png"}
                          alt={post.featuredImageAlt || post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          priority
                        />
                      </div>

                      <div className="p-5 relative">
                        <div className="absolute top-5 right-5">
                          <svg className="w-5 h-5 text-gray-400 group-hover:text-[#337BFF] transition-colors -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>

                        {post.tags?.[0] && (
                          <span className="text-xs text-[#337BFF] font-medium mb-2 block">
                            {post.tags[0]}
                          </span>
                        )}

                        <h5 className="!font-semibold !text-xl mb-3 line-clamp-2 pr-8 group-hover:text-[#337BFF]">
                          {post.title}
                        </h5>

                        {post.excerpt && (
                          <p className="text-gray-500 line-clamp-2 text-sm">
                            {post.excerpt}
                          </p>
                        )}

                        <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                          {post.formattedDate && <span>{post.formattedDate}</span>}
                          {post.author && (
                            <>
                              <span>•</span>
                              <span>By {post.author}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}

                {/* 🔥 SKELETON (same grid = no separation) */}
                {isLoadingMore &&
                  [...Array(LOAD_MORE_LIMIT)].map((_, i) => (
                    <div key={`skeleton-${i}`} className="bg-white border border-gray-100 animate-pulse">
                      <div className="h-[220px] bg-gray-200" />
                      <div className="p-5">
                        <div className="h-3 bg-gray-200 w-20 mb-3"></div>
                        <div className="h-5 bg-gray-200 w-3/4 mb-3"></div>
                        <div className="h-4 bg-gray-200 w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 w-2/3 mb-4"></div>
                        <div className="h-3 bg-gray-200 w-1/3"></div>
                      </div>
                    </div>
                  ))}
              </div>

              {/* 🔥 ONLY trigger (invisible) */}
              <div ref={loadMoreRef} className="h-1" />

            </div>

            {/* Categories Card */}
            <div className={`${style.grid.span(3)} sticky top-20 self-start h-fit hidden xl:block`}>
              <div className="bg-white  border border-gray-100 p-6">
                <h3 className="!text-xl !font-medium mb-4 border-b border-gray-100 pb-1">Categories</h3>
                <div className="relative mb-5">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Search categories & blogs..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm rounded border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#337BFF]/20 focus:border-[#337BFF] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label="Clear search"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
                <ul className="space-y-1">
                  {filteredCategories.length === 0 ? (
                    <li className="text-sm text-gray-500 py-2">No categories match.</li>
                  ) : (
                    filteredCategories.map((category) => (
                      <li key={category}>
                        <button
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          className={`w-full text-left py-2 cursor-pointer px-0 text-sm border-b border-gray-100 pb-1 font-medium transition-colors ${activeCategory === category
                            ? "text-[#337BFF] font-semibold border-b-2 !border-[#337BFF]"
                            : "text-gray-700 hover:text-[#337BFF]"
                            }`}
                        >
                          {category.toLowerCase() === "cybersecurity" ? "Cybersecurity" : category}
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* View More Button */}

      </section>
    </main >
  );
}
