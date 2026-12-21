"use client";
import { useState, useEffect, useRef } from "react";
import { FaCircleChevronRight } from "@/lib/icons";
import Link from "next/link";
import AOSWrapper from "./AOSWrapper"; // make sure this wraps at the page or layout level

export default function InsightsResources() {
  const [activeTab, setActiveTab] = useState("blogs");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shouldFetchBlogs, setShouldFetchBlogs] = useState(false);
  const sectionRef = useRef(null);
  const hasStartedFetchRef = useRef(false);

  const tabs = [
    { id: "blogs", label: "Blogs" },
    // { id: "whitepapers", label: "Whitepapers" },
  ];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || typeof IntersectionObserver === "undefined") {
      setShouldFetchBlogs(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldFetchBlogs(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldFetchBlogs || hasStartedFetchRef.current) {
      return;
    }

    hasStartedFetchRef.current = true;

    const fetchBlogs = async () => {
      try {
        const response = await fetch(
          "/api/blogs?limit=5&sortBy=publishDate&sortOrder=desc",
        );
        if (response.ok) {
          const data = await response.json();
          setBlogs(data.blogs || []);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [shouldFetchBlogs]);

  // Featured blog (first one)
  const featuredBlog = blogs[0];
  // Regular blog cards (remaining 4)
  const blogCards = blogs.slice(1, 5);

  const renderCards = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 mt-6 px-4 xl:px-0">
          <div className="bg-[#1B1B1B] text-white p-12 flex flex-col justify-center items-center mb-4 sm:mb-0 animate-pulse">
            <div className="w-full">
              <div className="h-4 bg-gray-600 rounded w-24 mb-4"></div>
              <div className="h-8 bg-gray-600 rounded w-full mb-4"></div>
              <div className="h-4 bg-gray-600 rounded w-3/4"></div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-4 sm:gap-0">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-8 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (!featuredBlog) {
      return null;
    }

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 mt-6 px-4 xl:px-0">
        {/* Left Featured Card */}
        <Link
          href={`/blog/${featuredBlog.slug}`}
          className="bg-[#1B1B1B] text-white p-12 flex flex-col justify-center items-center mb-4 sm:mb-0 hover:bg-[#252525] transition-colors duration-300"
       
        >
          <div className="border-b border-gray-500 pb-12 w-full">
            <p className="uppercase text-xs tracking-wide mb-2">
              {featuredBlog.tags?.[0] || "Blog"}-
            </p>
            <div className="my-6">
              <svg
                width="74"
                height="46"
                aria-hidden="true"
                viewBox="0 0 74 46"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.0275 45.9105H36.9625L17.7663 0.166992H0L11.0275 45.9105Z"
                  fill="white"
                />
                <path
                  d="M47.9924 45.7435H73.9274L54.7312 0H36.9648L47.9924 45.7435Z"
                  fill="white"
                />
              </svg>
            </div>
            <h2 className="2xl:text-[32px]! text-[22px]! font-bold mb-4 leading-tight!">
              {featuredBlog.title}
            </h2>
            <p className="2xl:text-[18px]! line-clamp-2 text-sm opacity-70">
              {featuredBlog.excerpt}
            </p>
          </div>
          <button className="hidden sm:flex mt-6 text-sm sm:text-[18px]! font-bold ml-auto cursor-pointer  items-center gap-2">
            READ MORE <FaCircleChevronRight aria-hidden="true" />
          </button>
        </Link>

        {/* Right Cards */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-4 sm:gap-0">
            {blogCards.map((blog, index) => (
              <Link
                href={`/blog/${blog.slug}`}
                key={blog._id}
                className={`bg-white p-8 flex justify-between items-center hover:bg-gray-50 transition-colors duration-300
  ${index < 2 ? "border2" : ""} 
  ${index > 1 ? "hidden lg:flex" : ""}`}
              >
                <div>
                  <p className="text-[14px]! text-[#337BFF] font-semibold mb-2 uppercase">
                    {blog.tags?.[0] || "Blog"}-
                  </p>
                  <div className="font-semibold text-[22px] line-clamp-1 leading-normal">
                    {blog.title}
                  </div>
                  <p className="text-[14px]! text-gray-600 mt-1 line-clamp-2 leading-tight!">
                    {blog.excerpt}
                  </p>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-[14px]!  text-gray-400 mt-2">
                      {blog.formattedDate}
                    </p>
                    <span className="hidden sm:flex text-[16px] font-bold items-center gap-2 cursor-pointer">
                      READ MORE{" "}
                      <FaCircleChevronRight aria-hidden="true" className="text-[#337BFF]" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <AOSWrapper>
      <div
        ref={sectionRef}
        className="w-full py-10 xl:py-20 2xl:px-10 md:px-12 px-4"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        {/* Title */}

        <div data-aos="fade-up"
          data-aos-delay="100">
  <h2
          className="px-2 sm:px-0 font-bold text-center mb-4 "
        
        >
          From the Seasia Engineering Lab
        </h2>
        <p className="px-2 sm:px-0 text-center mb-4 sm:mb-11 text-xl max-w-[520px] mx-auto">
          The intelligence layer behind how Seasia teams plan, engineer, test, release, and govern enterprise software.
        </p>
        </div>
      

        {/* Tabs */}
        <div
          role="tablist"
          className="tabs tabs-bordered justify-center px-8 sm:max-w-sm mx-auto "
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {/* {tabs.map((tab, index) => (
            <a
              key={tab.id}
              role="tab"
              className={`tab flex-1 font-bold text-[22px]! transition-all duration-300 ${
                activeTab === tab.id
                  ? "tab-active text-[#242424] border-b-4 border-[#337BFF]"
                  : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </a>
          ))} */}
        </div>

        {/* Content */}
        <div className="mt-4" data-aos="fade-up" data-aos-delay="400">
          {renderCards()}
        </div>
      </div>
    </AOSWrapper>
  );
}
