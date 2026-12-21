"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
// import Carousel from "../components/Carousel";
import ContactForm from "../components/ContactForm";
import Contactus from "../components/Contactus";

interface ThoughtLeadershipPost {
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

interface LeaderTestimonial {
  id: number;
  quote: string;
  author: string;
  company: string;
  image: string;
}

interface ThoughtLeadershipListClientProps {
  initialPosts: ThoughtLeadershipPost[];
  initialPagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  testimonials: LeaderTestimonial[];
  bannerTitle?: string;
  bannerSubtitle?: string;
  bannerDescription?: string;
}

export default function ThoughtLeadershipListClient({
  initialPosts,
  initialPagination,
  testimonials,
  bannerTitle,
  bannerSubtitle,
  bannerDescription,
}: ThoughtLeadershipListClientProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [pagination, setPagination] = useState(initialPagination);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const fetchPosts = async (search: string, page: number) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
        ...(search && { search }),
      });
      const res = await fetch(`/api/thought-leadership?${params.toString()}`);
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  };

  const handleSearch = async (value: string) => {
    setSearchTerm(value);
    setShowAll(false);

    if (!value.trim()) {
      setPosts(initialPosts);
      setPagination(initialPagination);
      return;
    }

    const data = await fetchPosts(value, 1);
    if (data) {
      setPosts(data.thoughtLeadership || []);
      setPagination(data.pagination || initialPagination);
    }
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || pagination.page >= pagination.pages) return;
    setIsLoadingMore(true);

    const data = await fetchPosts(searchTerm, pagination.page + 1);
    if (data) {
      setPosts((prev) => [...prev, ...(data.thoughtLeadership || [])]);
      setPagination(data.pagination);
    }
    setIsLoadingMore(false);
  };

  const filteredPosts = searchTerm
    ? posts
    : posts.filter(
      (post) =>
        post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const displayedPosts = showAll ? filteredPosts : filteredPosts.slice(0, 3);
  const hasMore = !showAll && filteredPosts.length > 3;
  const featured = initialPosts[0];

  const [imgSrc, setImgSrc] = useState("/images/fallback-image.png");

  return (
    <main>
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#9FCFF9]/20 via-[#F7EAC5]/30 to-white py-12 lg:py-20 xl:py-32 px-3 2xl:px-0">
        <div className="container mx-auto text-center">
          <h1 className="text-black font-bold max-w-[60%] mx-auto ">
            Thought Leadership
          </h1>
          <p>Explore expert insights, industry trends, and innovative ideas from Seasia Infotech on technology, software development, AI, and digital transformation.</p>
        </div>
      </section>



      {/* Search */}
      <section className="px-4 mt-8">
        <div className="container mx-auto flex md:flex-nowrap flex-wrap  items-center gap-8">
          <h4 className="text-2xl font-semibold text-black flex items-center gap-2">
            Recent Posts
            <span className="text-sm font-normal text-[#667085]">
              ({filteredPosts.length} of {pagination.total} posts)
            </span>
          </h4>
          <div className="relative w-[320px] md:w-[380px]">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-full border border-gray-300 py-2.5 pl-5 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.04938 16.0928C9.83702 16.0928 11.5735 15.4963 12.9838 14.3977L18.3045 19.7191C18.7019 20.103 19.3353 20.092 19.7192 19.6945C20.0936 19.3067 20.0936 18.6919 19.7192 18.3042L14.3985 12.9828C17.1243 9.47344 16.4895 4.41858 12.9807 1.69241C9.47196 -1.03376 4.41791 -0.398932 1.69215 3.11039C-1.03361 6.61971 -0.398872 11.6746 3.10992 14.4007C4.52252 15.4983 6.26058 16.0937 8.04938 16.0928ZM3.77429 3.77179C6.13538 1.4103 9.96347 1.41025 12.3246 3.7717C14.6857 6.13315 14.6858 9.96181 12.3247 12.3233C9.9636 14.6848 6.13551 14.6848 3.77438 12.3234C3.77434 12.3234 3.77434 12.3234 3.77429 12.3233C1.4132 9.97906 1.39929 6.16436 3.74318 3.80291C3.75354 3.79251 3.76389 3.78215 3.77429 3.77179Z"
                  fill="#4B4B4B"
                  fillOpacity="0.3"
                />
              </svg>
            </span>
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-12 pt-8 px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="col-span-3 space-y-4">
            {displayedPosts.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No articles found.</p>
                {searchTerm && (
                  <p className="text-sm mt-2">
                    Try a different search term.
                  </p>
                )}
              </div>
            )}

            {displayedPosts.map((post) => (

              <div
                key={post._id}
                className=" p-5 flex md:flex-nowrap flex-wrap items-stretch justify-between gap-8 border border-gray-100 shadow-[0px_0px_19px_rgba(0,0,0,0.12)] bg-gradient-to-r from-[#F6F8FEA8] to-[#FDF8E999]"
              >
                {post.featuredImage && (
                  <div className="w-[320px] self-stretch flex-shrink-0 overflow-hidden">
                    <Image
                      src={post.featuredImage}
                      alt={post.featuredImageAlt || post.title}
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
                <div className="flex-1 min-w-0">

                  <p className="!text-sm text-[#667085] whitespace-nowrap mb-2 ">
                    {post.formattedDate}
                  </p>
                  <div className="flex justify-between items-start gap-6 mb-2">
                    <h5 className="!font-semibold flex items-center gap-2 !text-xl !font-medium !leading-tight group-hover:text-[#337BFF] transition-colors !line-clamp-2 group-hover:text-[#337BFF]">{post.title}</h5>

                  </div>
                  <p className="text-gray-600 !text-base !leading-snug mb-4 line-clamp-2">
                    {post.excerpt && post.excerpt.length > 250
                      ? post.excerpt.substring(0, 250) + "..."
                      : post.excerpt}
                  </p>
                  <Link
                    href={`/thought-leadership/${post.slug}`}
                    className="px-4 py-2 bg-[#337BFF] text-white rounded-full text-sm inline-block text-center"
                  >
                    Read More
                  </Link>
                </div>

              </div>
            ))}

            {/* Show More / Show Less */}
            {filteredPosts.length > 3 && (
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

          {/* Sidebar - sticky so form stays visible while scrolling */}
          <div className=" p-5 h-fit hidden lg:block border border-gray-200 backdrop-blur-[30px] shadow-sm bg-[linear-gradient(90deg,rgba(246,248,254,0.66),rgba(253,248,233,0.6))] sticky top-20 self-start">
            <h5 className="!text-xl font-bold mb-6 !font-medium">
              Let&apos;s Build your App Together!
            </h5>
            <ContactForm singleColumn={true} />
          </div>
        </div>
      </section>


    </main>
  );
}
