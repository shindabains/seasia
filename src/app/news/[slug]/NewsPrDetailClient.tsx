"use client";

import Link from "next/link";
import Image from "next/image";
import { FaEyeFa6 as FaEye } from "@/lib/icons";
import { useEffect, useRef, useState } from "react";
import FAQDisplay from "@/app/components/FAQDisplay";
import { useArticleTextToSpeech } from "@/hooks/useArticleTextToSpeech";
import AuthorsSection from "@/app/components/ui/AuthorsSection";
import BackButton from "@/app/components/BackButton";
import GooglePreferredSourceButton from "@/app/components/ui/GooglePreferredSourceButton";

interface NewsPrPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  authors?: string[];
  tags?: string[];
  status: string;
  publishDate?: string;
  views?: number;
  readTime?: number;
  formattedDate?: string;
  postType: "News" | "Press Release";
}

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface NewsPrDetailClientProps {
  newsPr: NewsPrPost;
  relatedItems: NewsPrPost[];
}

function extractTOC(content: string): TOCItem[] {
  const toc: TOCItem[] = [];
  const headingRegex = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi;
  let match;
  let index = 0;

  while ((match = headingRegex.exec(content)) !== null) {
    const attrs = match[1];
    const innerHtml = match[2];

    const idMatch = /id=["']([^"']*)["']/.exec(attrs);
    const existingId = idMatch ? idMatch[1] : null;

    const title = innerHtml.replace(/<[^>]*>/g, "").trim();
    const id = existingId || `heading-${index}`;

    if (title) {
      toc.push({ id, title, level: 2 });
      index++;
    }
  }

  return toc;
}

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



export default function NewsPrDetailClient({
  newsPr,
  relatedItems,
}: NewsPrDetailClientProps) {
  const [activeSection, setActiveSection] = useState("");
  const [views, setViews] = useState(newsPr.views || 0);
  const hasIncrementedRef = useRef(false);
  const toc = extractTOC(newsPr.content);
  const processedContent = addHeadingIds(newsPr.content);
  const tocRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {
    if (!activeSection || !tocRef.current) return;
  
    const container = tocRef.current;
    const activeEl = container.querySelector(
      `[data-toc-id="${activeSection}"]`
    ) as HTMLElement | null;
  
    if (!activeEl) return;
  
    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
  
    const isVisible =
      elRect.top >= containerRect.top &&
      elRect.bottom <= containerRect.bottom;
  
    if (!isVisible) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [activeSection]);
  
  useEffect(() => {
    const key = `viewed-${newsPr.slug}`;

    if (hasIncrementedRef.current) return;
    if (sessionStorage.getItem(key)) return;

    const incrementViews = async () => {
      try {
        const res = await fetch(
          `/api/news-pr/${newsPr.slug}?skipIncrement=false`
        );

        if (!res.ok) return;

        const data = await res.json();

        // 🚫 STOP if backend says IP is blocked (10.18.*)
        if (data.blocked) {
          sessionStorage.setItem(key, "blocked");
          return;
        }

        hasIncrementedRef.current = true;
        sessionStorage.setItem(key, "true");

        if (data.blog?.views !== undefined) {
          setViews(data.blog.views);
        }
      } catch (error) {
        console.error("Error incrementing views:", error);
      }
    };

    incrementViews();
  }, [newsPr.slug]);

  useEffect(() => {
    const handleScroll = () => {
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
          const firstSectionId = sections[0].getAttribute("id");
          setActiveSection(firstSectionId || "");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!activeSection) return;

    requestAnimationFrame(() => {
      const tocContainer = document.querySelector(".toc-container");
      if (!tocContainer) return;

      const activeButton = tocContainer.querySelector(
        `button[data-toc-id="${activeSection}"]`,
      );
      if (!activeButton) return;

      const containerHeight = tocContainer.clientHeight;
      const buttonTop = (activeButton as HTMLElement).offsetTop;
      const buttonHeight = (activeButton as HTMLElement).offsetHeight;

      const scrollTo = buttonTop - containerHeight / 2 + buttonHeight / 2;

      tocContainer.scrollTo({
        top: scrollTo,
        behavior: "smooth",
      });
    });
  }, [activeSection]);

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

  const { isSpeaking, isPaused, toggleListen } = useArticleTextToSpeech(
    newsPr.content,
  );

  return (
    <main className="bg-white text-gray-900">
      <div className=" px-4 lg:px-0  grid grid-cols-1 lg:grid-cols-12 gap-4 2xl:gap-12 pb-20 container mx-auto">
        <BackButton href="/news" label="Back " />
        <div className="lg:col-span-8 px-0 relative">
          {/* <div className="relative w-full aspect-[16/9]  overflow-hidden shadow-lg mb-6 group">
            {newsPr.featuredImage ? (
              <>
                <Image
                  src={newsPr.featuredImage}
                  alt={newsPr.featuredImageAlt || newsPr.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-8">

                  <h1 className="text-xl md:!text-2xl  font-semibold text-white leading-tight mb-2">
                    {newsPr.title}
                  </h1>
                </div>
              </>
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">No Image Available</span>
              </div>
            )}
          </div> */}


          <div className="relative w-full h-[200px] sm:h-[560px] overflow-hidden shadow-lg mt-3  group">
            {newsPr.featuredImage ? (
              <>
                <Image
                  src={newsPr.featuredImage}
                  alt={newsPr.featuredImageAlt || newsPr.title}
                  fill
                  className="object-cover object-center transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  onError={() => {
                    if (newsPr.featuredImage !== "/images/fallback-image.png") {
                      newsPr.featuredImage = "/images/fallback-image.png";
                    }
                  }}
                />
                {/* Overlay Title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-3  md:p-8">

                  <h1 className="!text-base !font-medium  lg:!text-2xl  text-white leading-tight mb-2">
                    {newsPr.title}
                  </h1>
                </div>

                <span className="inline-flex absolute  right-0 items-center py-[2px] px-2 lg:hidden text-xs font-medium bg-blue-50/80 backdrop-blur-sm text-blue-700 border border-blue-200">
                  {newsPr.tags && newsPr.tags.length > 0 ? newsPr.tags[0] : "Branding"}
                </span>

                <div className="absolute  bottom-0 left-0 w-full h-full lg:hidden  z-100" >
                  <span className="text-white text-xs font-medium bg-gradient-to-t from-black/90 via-black/40 to-transparent backdrop-blur-sm p-1 px-2 rounded">
                    {newsPr.formattedDate ||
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

          <div className="flex flex-wrap items-center justify-between text-sm md:text-base text-gray-500 !bg-[#f8f8f8] mb-8 p-2   border lg:border-b border-gray-100">
            <div className="flex items-center  gap-2">
              <span className="hidden lg:inline-block border border-gray-200 px-3 py-1 rounded-full text-sm font-medium text-gray-500">
                {newsPr.formattedDate ||
                  new Date().toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
              </span>

              <span className="lg:inline-flex hidden lg:block  items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
                {newsPr.tags && newsPr.tags.length > 0 ? newsPr.tags[0] : "Branding"}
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
                  className="inline-flex  items-center gap-1.5 lg:px-3 px-2 lg:py-1 py-0.5 !rounded-full  text-sm font-medium bg-primary text-primary-content border border-primary hover:opacity-90 transition-colors cursor-pointer "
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

          {/* <div className="flex flex-wrap items-center justify-between text-sm md:text-base text-gray-500 mb-8 pb-4 border-b border-gray-100">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                {newsPr.formattedDate ||
                  new Date().toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleListen}
                  aria-pressed={isSpeaking && !isPaused}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-primary text-primary-content border border-primary hover:opacity-90 transition-colors cursor-pointer"
                >
                  {isSpeaking && !isPaused ? (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <rect x="6" y="5" width="4" height="14" rx="1" />
                        <rect x="14" y="5" width="4" height="14" rx="1" />
                      </svg>
                      Pause
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Play
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-wrap gap-2">
                {newsPr.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                <FaEye className="w-3.5 h-3.5" />
                {views
                  ? views >= 1000
                    ? `${(views / 1000).toFixed(1)}K`
                    : views
                  : "0"}
              </span>
            </div>
          </div> */}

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

          {(() => {
            const authorNames: string[] = newsPr.authors?.length
              ? newsPr.authors
              : newsPr.author
                ? newsPr.author
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
                : [];
            return authorNames.map((name, i) => (
              <AuthorsSection key={`${name}-${i}`} authorName={name} />
            ));
          })()}

          <div className="mt-12">
            <FAQDisplay
              blogSlug={newsPr.slug}
              title="Frequently Asked Questions"
            />
          </div>
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-40px)] lg:overflow-y-auto custom-scrollbar space-y-10 overflow-x-hidden pb-10">
          {/* {toc.length > 0 && (
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 h-[300px] overflow-y-auto toc-container">
              <h3 className="text-xl! font-bold text-[#1B1B1B] mb-6">
                Table Of Content
              </h3>
              <nav className="flex flex-col gap-3 relative pl-4 border-l-2 border-gray-100">
                {toc.map((item) => (
                  <button
                    key={item.id}
                    data-toc-id={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left cursor-pointer text-sm transition-all duration-200 relative ${activeSection === item.id
                      ? "text-[#1B1B1B] font-semibold translate-x-1"
                      : "text-gray-500 hover:text-[#1B1B1B]"
                      }`}
                  >
                    {activeSection === item.id && (
                      <span className="absolute -left-[20px] top-0 w-1 h-4 bg-[#1B1B1B] rounded-r-full" />
                    )}
                    {item.title}
                  </button>
                ))}
              </nav>
            </div>
          )} */}

          {toc.length > 0 && (
            <div className="relative group hidden lg:block">
              {/* subtle glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-black/5 to-transparent blur-xl opacity-60" />

              {/* card */}
              <div className="relative bg-white p-5  border border-gray-100 ">
                <h3 className="text-lg font-semibold text-[#1B1B1B] mb-5">
                  Table of Contents
                </h3>

                <div ref={tocRef} className="toc-container max-h-[200px] overflow-y-auto overflow-x-hidden pr-2 ">
                  <nav className="flex flex-col gap-1.5 relative pl-4 border-l border-gray-200">
                    {toc.map((item) => (
                      <button
                        key={item.id}
                        data-toc-id={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`text-left text-sm transition-all duration-200 relative leading-relaxed
                ${activeSection === item.id
                            ? "text-[#1B1B1B] font-semibold translate-x-1"
                            : "text-gray-500 hover:text-[#1B1B1B]"
                          }
                ${item.level === 3 ? "ml-4 text-[13px]" : ""}`}
                      >
                        {/* active indicator */}
                        {activeSection === item.id && (
                          <span className="absolute -left-[17px] top-[6px] w-[3px] h-4 bg-[#1B1B1B] rounded-r-full" />
                        )}

                        {item.title}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl! font-bold text-[#1B1B1B] mb-10">
            Recent{" "}
            {newsPr.postType === "Press Release" ? "News & Press" : "News"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedItems.slice(0, 4).map((post) => (
              <Link
                key={post._id}
                href={`/news/${post.slug}`}
                className="group block h-full"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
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
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm z-10 flex items-center gap-2 text-xs font-medium text-[#1B1B1B]">
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        {post.postType}
                      </span>
                      <span className="flex items-center gap-1 text-gray-600">
                        <FaEye className="w-3.5 h-3.5" />
                        {post.views
                          ? post.views >= 1000
                            ? `${(post.views / 1000).toFixed(1)}K`
                            : post.views
                          : "0"}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col relative">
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
                    <h3 className="font-bold text-[#1B1B1B] mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors text-2xl! leading-tight! pr-8">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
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
