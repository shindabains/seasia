"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface NewsPrItem {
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
  postType: "News" | "Press Release";
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface NewsPrListClientProps {
  initialItems: NewsPrItem[];
  initialPagination: Pagination;
}

export default function NewsPrListClient({
  initialItems,
  initialPagination,
}: NewsPrListClientProps) {
  const [items, setItems] = useState<NewsPrItem[]>(initialItems);
  const [pagination, setPagination] =
    useState<Pagination>(initialPagination);
  const [showAll, setShowAll] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Topics");
  const [categories, setCategories] = useState<string[]>(["All Topics"]);
  const [categorySearchQuery, setCategorySearchQuery] = useState("");

  const filteredCategories = categories.filter((cat) =>
    cat.toLowerCase().includes(categorySearchQuery.toLowerCase().trim())
  );

  useEffect(() => {
    const uniqueCategories = new Set<string>(["All Topics"]);
    initialItems.forEach((item) => {
      if (item.tags && item.tags.length > 0) {
        item.tags.forEach((tag) => uniqueCategories.add(tag));
      }
    });
    setCategories(Array.from(uniqueCategories));
  }, [initialItems]);

  const fetchNewsPr = async (page: number, category?: string) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
        ...(category && category !== "All Topics" && { category }),
      });
      const res = await fetch(`/api/news-pr?${params.toString()}`);
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setShowAll(false);
    fetchNewsPr(1, category).then((data) => {
      if (data) {
        setItems(data.newsPr || []);
        setPagination(data.pagination || initialPagination);
      }
    });
  };

  const handleCategorySearchChange = (value: string) => {
    setCategorySearchQuery(value);
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || pagination.page >= pagination.pages) return;
    setIsLoadingMore(true);

    const data = await fetchNewsPr(pagination.page + 1, activeCategory);
    if (data) {
      setItems((prev) => [...prev, ...(data.newsPr || [])]);
      setPagination(data.pagination);
    }
    setIsLoadingMore(false);
  };

  const displayedItems = showAll
    ? items
    : items.slice(0, 3);

  const [imgSrc, setImgSrc] = useState("/images/fallback-image.png");

  return (
    <main>
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#9FCFF9]/20 via-[#F7EAC5]/30 to-white py-10 px-3 2xl:px-0">
        <div className="container mx-auto text-center my-10">
          <h1 className="font-bold text-black">Seasia Newsroom</h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-4 max-w-[80%] mx-auto">
            Catch up on the latest news, press mentions, and industry highlights from Seasia Infotech. From AI innovation to digital transformation success stories, explore how our team is shaping the future of technology for businesses worldwide.          </p>
        </div>
      </section>

      {/* Recent Posts Header */}
      <section className="px-4 mt-8">
        <div className="container mx-auto">
          <h4 className="text-xl font-semibold text-black flex items-center gap-2">
            Recent Posts
            <span className="text-sm font-normal text-[#667085]">
              ({items.length} of {pagination.total} posts)
            </span>
          </h4>
        </div>
      </section>

      {/* Listing + Sidebar */}
      <section className="pb-12 pt-8 px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="col-span-3 space-y-4">
            {displayedItems.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No articles found.</p>
              </div>
            )}

            {displayedItems.map((item) => (
              <div
                key={item._id}
                className=" p-6 group flex md:flex-nowrap flex-wrap items-stretch justify-between gap-8 border-2 border-gray-100 shadow-[0_8px_24px_rgba(59,130,246,0.08)]  bg-gradient-to-r from-[#F6F8FEA8] to-[#FDF8E999]"
              >
                {item.featuredImage && (
                  <div className="w-[320px] self-stretch flex-shrink-0  overflow-hidden">
                    <Image
                      src={item.featuredImage}
                      alt={item.featuredImageAlt || item.title}
                      width={320}
                      height={200}
                      className="w-full h-full object-cover"
                      onError={() => {
                        if (imgSrc !== "/images/fallback-image.png") {
                          setImgSrc("/images/fallback-image.png");
                        }
                      }}
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0 space-y-3">
                  <p className="text-sm text-[#667085] whitespace-nowrap">
                    {item.formattedDate}
                  </p>
                  <div className="flex justify-between items-start gap-6 mb-2">
                    <h5 className="!font-semibold flex items-center gap-2 !text-xl !font-medium !leading-tight group-hover:text-[#337BFF] transition-colors !line-clamp-1 group-hover:text-[#337BFF]">

                      <span>{item.title}</span>
                    </h5>

                  </div>
                  <p className="text-gray-600 !text-base !leading-snug mb-4">
                    {item.excerpt && item.excerpt.length > 250
                      ? item.excerpt.substring(0, 250) + "..."
                      : item.excerpt}
                  </p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="px-4 py-2 bg-[#337BFF] text-white rounded-full text-sm inline-block text-center"
                  >
                    Read More
                  </Link>
                </div>

              </div>
            ))}

            {/* Show More / Show Less */}
            {items.length > 3 && (
              <div className="flex justify-center -mt-8">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="w-12 h-12 rounded-full bg-[#337BFF] text-white flex items-center justify-center shadow-md"
                >
                  {showAll ? (
                    <svg
                      width="20"
                      height="10"
                      viewBox="0 0 20 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.0313 0C10.3897 0 10.7481 0.12005 11.0214 0.35964L19.6209 7.90281C20.168 8.38264 20.168 9.16062 19.6209 9.64027C19.0741 10.1199 18.1874 10.1199 17.6403 9.64027L10.0313 2.96565L2.42233 9.64003C1.87521 10.1197 0.988575 10.1197 0.441818 9.64003C-0.105467 9.16039 -0.105467 8.38241 0.441818 7.90257L9.04123 0.3594C9.31457 0.11977 9.67299 0 10.0313 0Z"
                        fill="white"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="20"
                      height="10"
                      viewBox="0 0 20 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.9687 10C9.61026 10 9.25186 9.87995 8.97858 9.64036L0.379033 2.09719C-0.168011 1.61736 -0.168011 0.839379 0.379033 0.359734C0.925855 -0.119911 1.81262 -0.119911 2.3597 0.359734L9.9687 7.03435L17.5777 0.359967C18.1248 -0.119678 19.0114 -0.119678 19.5582 0.359967C20.1055 0.839612 20.1055 1.61759 19.5582 2.09743L10.9588 9.6406C10.6854 9.88023 10.327 10 9.9687 10Z"
                        fill="white"
                      />
                    </svg>
                  )}
                </button>
              </div>
            )}

            {/* Load more from API if paginated */}
            {showAll && pagination.page < pagination.pages && (
              <div className="flex justify-center pt-4">
                <button
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="px-6 py-2.5 bg-[#337BFF] text-white rounded-full text-sm font-medium hover:bg-[#2563EB] transition-colors disabled:opacity-50"
                >
                  {isLoadingMore ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </div>

          {/* Categories Sidebar */}
          <div className=" p-5 h-fit border border-gray-100 backdrop-blur-[30px]  bg-white sticky top-20 self-start">
            <div className="text-xl !font-semibold mb-4 border-b border-gray-100 pb-1">Categories</div>
            <div className="relative mb-5">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search categories..."
                value={categorySearchQuery}
                onChange={(e) => handleCategorySearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded border border-gray-200 bg-white/80 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#337BFF]/20 focus:border-[#337BFF] transition-colors"
              />
              {categorySearchQuery && (
                <button
                  type="button"
                  onClick={() => handleCategorySearchChange("")}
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
                      className={`w-full text-left py-2 px-0 text-sm border-b border-gray-100 pb-1 font-medium transition-colors ${activeCategory === category
                        ? "text-[#337BFF]"
                        : "text-gray-700 hover:text-[#337BFF] cursor-pointer  "
                        }`}
                    >
                      {category}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

