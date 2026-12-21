"use client";

import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft, FaEyeFa6 as FaEye } from "@/lib/icons";
import { useEffect, useMemo, useRef, useState } from "react";
import FAQDisplay from "@/app/components/FAQDisplay";
import { useArticleTextToSpeech } from "@/hooks/useArticleTextToSpeech";
import ContactForm from "@/app/components/ContactForm";
import AuthorsSection from "@/app/components/ui/AuthorsSection";
import GooglePreferredSourceButton from "@/app/components/ui/GooglePreferredSourceButton";
import { useRouter } from "next/navigation";
import { ChevronsLeft } from "lucide-react";
import BackButton from "@/app/components/BackButton";
import FloatingTOC from "@/app/components/FloatingToc";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  /** Multiple authors; if not set, `author` is used (single or comma-separated names). */
  authors?: string[];
  tags?: string[];
  status: string;
  publishDate?: string;
  views?: number;
  readTime?: number;
  formattedDate?: string;
}

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface BlogDetailClientProps {
  blog: BlogPost;
  relatedBlogs: BlogPost[];
}

// Extract table of contents from HTML content (H2 only)
function extractTOC(content: string): TOCItem[] {
  const toc: TOCItem[] = [];
  const headingRegex = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi;
  let match;
  let index = 0;

  while ((match = headingRegex.exec(content)) !== null) {
    const attrs = match[1];
    const innerHtml = match[2];

    // Extract ID from attributes if exists
    const idMatch = /id=["']([^"']*)["']/.exec(attrs);
    const existingId = idMatch ? idMatch[1] : null;

    // Strip HTML tags from title to get plain text
    const title = innerHtml.replace(/<[^>]*>/g, "").trim();
    const id = existingId || `heading-${index}`;

    if (title) {
      toc.push({ id, title, level: 2 });
      index++;
    }
  }

  return toc;
}

// Add IDs to headings in content (H2 only for TOC)
function addHeadingIds(content: string): string {
  let index = 0;
  return content.replace(
    /<h2([^>]*)>([\s\S]*?)<\/h2>/gi,
    (match, attrs, innerHtml) => {
      if (attrs.includes('id="')) {
        return match;
      }
      const id = `heading-${index}`;
      index++;
      return `<h2${attrs} id="${id}">${innerHtml}</h2>`;
    },
  );
}

export default function BlogDetailClient({
  blog,
  relatedBlogs,
}: BlogDetailClientProps) {
  const [activeSection, setActiveSection] = useState("");
  const [views, setViews] = useState(blog.views || 0);
  const sidebarRef = useRef<HTMLElement | null>(null);
  const tocCardRef = useRef<HTMLDivElement | null>(null);
  const tocContainerRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);
  const isSidebarAtFormRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const isScrollingUpRef = useRef(false);

  const toc = useMemo(() => extractTOC(blog.content), [blog.content]);
  const processedContent = useMemo(() => addHeadingIds(blog.content), [blog.content]);

  // Increment view count on mount
  useEffect(() => {
    const incrementViews = async () => {
      try {
        const response = await fetch(`/api/blogs/${blog.slug}`);
        if (response.ok) {
          const data = await response.json();
          if (data.blog?.views) {
            setViews(data.blog.views);
          }
        }
      } catch (error) {
        console.error("Error incrementing views:", error);
      }
    };

    incrementViews();
  }, [blog.slug]);

  const [imgSrc, setImgSrc] = useState("/images/fallback-image.png");

  // Handle scroll for TOC active state (H2 only) – active = last H2 that is in the viewport
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      isScrollingUpRef.current = currentScrollY < lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;

      requestAnimationFrame(() => {
        const sections = Array.from(
          document.querySelectorAll("h2[id]"),
        ) as HTMLElement[];
        const viewportHeight = window.innerHeight;
        let currentSectionId = "";

        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          const isInView = rect.top < viewportHeight && rect.bottom > 0;
          if (isInView) {
            currentSectionId = section.getAttribute("id") || "";
          }
        }

        if (currentSectionId) {
          setActiveSection(currentSectionId);
        } else if (sections.length > 0) {
          const isAtPageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;

          if (isAtPageBottom) {
            const lastSectionId = sections[sections.length - 1].getAttribute("id");
            setActiveSection(lastSectionId || "");
          } else {
            const firstSectionId = sections[0].getAttribute("id");
            setActiveSection(firstSectionId || "");
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll TOC to keep active section visible
  useEffect(() => {
    if (!activeSection) return;

    requestAnimationFrame(() => {
      const tocContainer = tocContainerRef.current;
      if (!tocContainer) return;

      const activeButton = tocContainer.querySelector(
        `button[data-toc-id="${activeSection}"]`,
      );
      if (!activeButton) return;

      const containerHeight = tocContainer.clientHeight;
      const buttonTop = (activeButton as HTMLElement).offsetTop;
      const buttonHeight = (activeButton as HTMLElement).offsetHeight;

      const idealScrollTop = buttonTop - containerHeight / 2 + buttonHeight / 2;
      const maxScrollTop = Math.max(0, tocContainer.scrollHeight - containerHeight);
      const nextScrollTop = Math.max(0, Math.min(idealScrollTop, maxScrollTop));
      const lastTocId = toc[toc.length - 1]?.id;
      const isLastSectionActive = activeSection === lastTocId;

      tocContainer.scrollTo({
        top: nextScrollTop,
        behavior: "smooth",
      });

      if (isLastSectionActive && !isSidebarAtFormRef.current) {
        const sidebar = sidebarRef.current;
        const form = formRef.current;
        if (!sidebar || !form) return;

        const sidebarRect = sidebar.getBoundingClientRect();
        const formRect = form.getBoundingClientRect();
        const targetTop = sidebar.scrollTop + (formRect.top - sidebarRect.top);
        sidebar.scrollTo({
          top: targetTop,
          behavior: "smooth",
        });
        isSidebarAtFormRef.current = true;
      }

      if (
        !isLastSectionActive &&
        isSidebarAtFormRef.current &&
        isScrollingUpRef.current
      ) {
        const sidebar = sidebarRef.current;
        const tocCard = tocCardRef.current;
        if (!sidebar || !tocCard) return;

        const sidebarRect = sidebar.getBoundingClientRect();
        const tocRect = tocCard.getBoundingClientRect();
        const targetTop = sidebar.scrollTop + (tocRect.top - sidebarRect.top);
        sidebar.scrollTo({
          top: targetTop,
          behavior: "smooth",
        });
        isSidebarAtFormRef.current = false;
      }
    });
  }, [activeSection, toc]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      requestAnimationFrame(() => {
        const offset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      });
    }
  };

  const { isSpeaking, isPaused, toggleListen } = useArticleTextToSpeech(blog.content);

  const router = useRouter();

  return (
    <main className="bg-white text-gray-900 ">
      <div className=" px-4 lg:px-0  grid grid-cols-1 lg:grid-cols-12 gap-4 2xl:gap-12 pb-20 xl:pb-28 container mx-auto">
        {/* Left Column - Main Content */}


        <div className="lg:col-span-8 px-0 relative">
          <BackButton href="/blog" label="Back " />
          <button
            onClick={() => router.push("/blog")}
            className=" relative flex lg:hidden items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
          >
            <FaArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </button>
          {/* Featured Image Section */}
          <div className="relative w-full h-[200px] sm:h-[560px] overflow-hidden shadow-lg mt-3  group">
            {blog.featuredImage ? (
              <>
                <Image
                  src={blog.featuredImage}
                  alt={blog.featuredImageAlt || blog.title}
                  fill
                  className="object-cover object-center transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  onError={() => {
                    if (imgSrc !== "/images/fallback-image.png") {
                      setImgSrc("/images/fallback-image.png");
                    }
                  }}
                />
                {/* Overlay Title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-3  md:p-8">

                  <h1 className="!text-base !font-medium  lg:!text-2xl  text-white leading-tight mb-2">
                    {blog.title}
                  </h1>
                </div>

                <span className="inline-flex absolute  right-0 items-center py-[2px] px-2 lg:hidden text-xs font-medium bg-blue-50/80 backdrop-blur-sm text-blue-700 border border-blue-200">
                  {blog.tags && blog.tags.length > 0 ? blog.tags[0] : "Branding"}
                </span>

                <div className="absolute  bottom-0 left-0 w-full h-full lg:hidden  z-100" >
                  <span className="text-white text-xs font-medium bg-gradient-to-t from-black/90 via-black/40 to-transparent backdrop-blur-sm p-1 px-2 rounded">
                    {blog.formattedDate ||
                      new Date().toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                  </span>
                </div>

              </>
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">No Image Available</span>
              </div>
            )}
          </div>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between text-sm md:text-base text-gray-500 !bg-[#f8f8f8] mb-8 p-2   border lg:border-b border-gray-100">
            <div className="flex items-center  gap-2">
              <span className="hidden lg:inline-block border border-gray-200 px-3 py-1 rounded-full text-sm font-medium text-gray-500">
                {blog.formattedDate ||
                  new Date().toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
              </span>

              <span className="lg:inline-flex hidden lg:block  items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
                {blog.tags && blog.tags.length > 0 ? blog.tags[0] : "Branding"}
              </span>

              <div className="flex items-center gap-1.5 lg:hidden">
                <button
                  type="button"
                  onClick={toggleListen}
                  aria-pressed={isSpeaking && !isPaused}
                  className="inline-flex items-center gap-1.5 lg:px-3 px-2 lg:py-1 py-0.5 !rounded-full  text-sm font-medium bg-primary text-primary-content border border-primary hover:opacity-90 transition-colors cursor-pointer"
                >
                  {isSpeaking && !isPaused ? (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                      Pause
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      Play
                    </>
                  )}
                </button>
              </div>

            </div>
            <div className="flex flex-col lg:flex-row items-center gap-2">
              <div className="block">
                <GooglePreferredSourceButton />
              </div>

              <div className="hidden lg:block">
                <button
                  type="button"
                  onClick={toggleListen}
                  aria-pressed={isSpeaking && !isPaused}
                  className="inline-flex  items-center gap-1.5 lg:px-3 px-2 lg:py-1 py-0.5 rounded-full  text-sm font-medium bg-primary text-primary-content border border-primary hover:opacity-90 transition-colors cursor-pointer "
                >
                  {isSpeaking && !isPaused ? (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                      Pause
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      Play
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>



          {/* Main Content */}
          <article
            className="blog-detail-content prose prose-lg prose-gray max-w-none
             prose-headings:font-bold prose-headings:text-gray-900
             prose-h1:text-2xl prose-h1:lg:text-3xl prose-h1:mb-6
             prose-h2:text-xl prose-h2:lg:text-2xl prose-h2:mb-4
             prose-h3:text-lg prose-h3:lg:text-xl prose-h3:mb-3
             prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
             prose-li:text-gray-700 prose-li:leading-relaxed
             prose-strong:font-semibold prose-strong:text-gray-900
             prose-a:text-blue-600 prose-a:hover:text-blue-800 prose-a:transition-colors"
            dangerouslySetInnerHTML={{ __html: processedContent }}
          />



          {/* Authors / Insights sections – one per author */}
          {(() => {
            const authorNames: string[] = blog.authors?.length
              ? blog.authors
              : blog.author
                ? blog.author.includes(",")
                  ? blog.author
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                  : [blog.author]
                : [];
            return authorNames.map((name, i) => (
              <AuthorsSection key={`${name}-${i}`} authorName={name} />
            ));
          })()}

          {/* FAQ Section */}
          <div className="mt-12">
            <FAQDisplay
              blogSlug={blog.slug}
              title="Frequently Asked Questions"
            />
          </div>
        </div>

        {/* Right Sidebar */}
        <aside
          ref={sidebarRef}
          className="lg:col-span-4 lg:sticky lg:h-[calc(100vh-10rem)] lg:overflow-y-auto overflow-x-hidden lg:top-24 space-y-5 pb-10 !bg-transparent scrollbar-hide   "
        >
          {/* Table of Content */}
          <FloatingTOC
            toc={toc}
            activeSection={activeSection}
            scrollToSection={scrollToSection}
            hideAfter={68}
          />

          {/* Contact Form Widget */}

        </aside>
      </div>

      {/* Recent Blogs Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 lg:px-0">
          <h2 className="text-3xl! font-bold text-[#1B1B1B] mb-10">Recent</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBlogs.slice(0, 4).map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug}`}
                className="group block h-full"
              >
                <div className="bg-white rounded overflow-hidden shadow-xs  transition-all duration-300 h-full flex flex-col">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {post.featuredImage ? (
                      <Image
                        src={post.featuredImage}
                        alt={post.featuredImageAlt || post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                    {/* View Count Badge - Always visible */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm z-10">
                      <div className="flex items-center gap-1.5 text-[#1B1B1B] text-xs font-medium">
                        <FaEye className="w-3.5 h-3.5 text-gray-600" />
                        <span>
                          {post.views
                            ? post.views >= 1000
                              ? `${(post.views / 1000).toFixed(1)}K`
                              : post.views
                            : "0"}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Content Container */}
                  <div className="p-5 flex-1 flex flex-col relative">
                    {/* Arrow Icon - Top Right */}
                    <div className="absolute top-5 right-5 text-gray-400 group-hover:text-blue-600 transition-colors">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="-rotate-45"
                      >
                        <path
                          d="M5 12H19"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12 5L19 12L12 19"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    {/* Title */}
                    <h5 className="!font-medium !text-xl !font-medium mb-3 !leading-tight group-hover:text-[#337BFF] transition-colors line-clamp-2 pr-8">
                      {post.title}
                    </h5>
                    {post.excerpt && (
                      <p className="text-gray-500 line-clamp-2 !leading-snug !text-sm">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
