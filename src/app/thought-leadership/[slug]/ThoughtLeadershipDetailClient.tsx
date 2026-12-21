"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useArticleTextToSpeech } from "@/hooks/useArticleTextToSpeech";
import ContactForm from "../../components/ContactForm";
import AuthorsSection from "../../components/ui/AuthorsSection";
import BackButton from "@/app/components/BackButton";
import GooglePreferredSourceButton from "@/app/components/ui/GooglePreferredSourceButton";

interface ThoughtLeadershipPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  authors?: string[];
  editor?: string;
  tags?: string[];
  status: string;
  publishDate?: string;
  views?: number;
  readTime?: number;
  formattedDate?: string;
}

interface RelatedPost {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  formattedDate?: string;
  readTime?: number;
}

interface ThoughtLeadershipDetailClientProps {
  post: ThoughtLeadershipPost;
  relatedPosts: RelatedPost[];
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQ {
  id: string;
  questions: FAQItem[];
  status: string;
}

function ThoughtLeadershipFAQ({ slug }: { slug: string }) {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/faqs/thought-leadership/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success) setFaqs(data.faqs);
      })
      .catch(() => { });
  }, [slug]);

  if (faqs.length === 0) return null;

  const allQuestions = faqs.flatMap((faq) => faq.questions || []);
  if (allQuestions.length === 0) return null;

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <h3 className="text-2xl font-bold text-black mb-6">
        Frequently Asked Questions
      </h3>
      <div className="space-y-3">
        {allQuestions.map((q) => (
          <div key={q.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === q.id ? null : q.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800">{q.question}</span>
              <span className="ml-2 text-gray-400 flex-shrink-0">
                {expandedFAQ === q.id ? "−" : "+"}
              </span>
            </button>
            {expandedFAQ === q.id && (
              <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">
                {q.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ThoughtLeadershipDetailClient({
  post,
  relatedPosts,
}: ThoughtLeadershipDetailClientProps) {
  const { isSpeaking, isPaused, toggleListen } = useArticleTextToSpeech(
    post.content,
  );

  return (
    <main>


      {/* Post Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
          <BackButton href="/thought-leadership" label="Back " />
          <div className="col-span-3 space-y-6">
            {/* <div>
              <h2 className="text-4xl font-bold text-black leading-tight mb-6">
                {post.title}
              </h2>


              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                {post.author && (
                  <span className="text-[#4284F4] font-semibold">
                    {post.author}
                  </span>
                )}
                {post.formattedDate && <span>{post.formattedDate}</span>}
                {post.readTime && <span>{post.readTime} min read</span>}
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


              {post.featuredImage && (
                <div className="mb-8">
                  <Image
                    src={post.featuredImage}
                    alt={post.featuredImageAlt || post.title}
                    width={800}
                    height={400}
                    className="w-full h-auto rounded-xl object-cover"
                    priority
                  />
                </div>
              )}
            </div> */}

            <div className="shadow-xs">
              <div className="relative w-full h-[200px] sm:h-[500px] overflow-hidden  mt-3  group">
                {post.featuredImage ? (
                  <>
                    <Image
                      src={post.featuredImage}
                      alt={post.featuredImageAlt || post.title}
                      fill
                      className="object-cover transition-transform duration-700"
                      priority
                      sizes="(max-width: 1024px) 100vw, 800px"
                      onError={() => {
                        if (post.featuredImage !== "/images/fallback-image.png") {
                          post.featuredImage = "/images/fallback-image.png";
                        }
                      }}
                    />


                    <span className="inline-flex absolute  right-0 items-center py-[2px] px-2 lg:hidden text-xs font-medium bg-blue-50/80 backdrop-blur-sm text-blue-700 border border-blue-200">
                      {post.tags && post.tags.length > 0 ? post.tags[0] : "Branding"}
                    </span>

                    <div className="absolute  bottom-0 left-0 w-full h-full lg:hidden  z-100" >
                      <span className="text-white text-xs font-medium bg-gradient-to-t from-black/90 via-black/40 to-transparent backdrop-blur-sm p-1 px-2 rounded">
                        {post.formattedDate ||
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

              <div className=" p-4 border border-gray-100  ">

                <h1 className="!text-base !font-semibold  lg:!text-3xl  text-gray-900 leading-tight my-2">
                  {post.title}
                </h1>
              </div>
              <div className="flex flex-wrap items-center justify-between text-sm md:text-base text-gray-500 !bg-[#f8f8f8] mb-8 p-2   border lg:border-b border-gray-100">
                <div className="flex items-center  gap-2">
                  <span className="hidden lg:inline-block border border-gray-200 px-3 py-1 rounded-full text-sm font-medium text-gray-500">
                    {post.formattedDate ||
                      new Date().toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                  </span>

                  <span className="lg:inline-flex hidden lg:block  items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
                    {post.tags && post.tags.length > 0 ? post.tags[0] : "Branding"}
                  </span>

                  <div className="flex items-center gap-1.5 lg:hidden">
                    <button
                      type="button"
                      onClick={toggleListen}
                      aria-pressed={isSpeaking && !isPaused}
                      className="inline-flex items-center gap-1.5 lg:px-3 px-2 lg:py-1 py-0.5 rounded  text-sm font-medium bg-primary text-primary-content border border-primary hover:opacity-90 transition-colors cursor-pointer"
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
            </div>

            {/* Content */}
            <div
              className="blog-detail-content prose prose-lg !bg-transparent max-w-none
             prose-headings:font-bold prose-headings:text-gray-900
             prose-h1:text-2xl prose-h1:lg:text-3xl prose-h1:mb-6
             prose-h2:text-xl prose-h2:lg:text-2xl prose-h2:mb-4
             prose-h3:text-lg prose-h3:lg:text-xl prose-h3:mb-3
             prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
             prose-li:text-gray-700 prose-li:leading-relaxed
             prose-strong:font-semibold prose-strong:text-gray-900
             prose-a:text-blue-600 prose-a:hover:text-blue-800 prose-a:transition-colors"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* FAQs */}
            <ThoughtLeadershipFAQ slug={post.slug} />

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-200">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="container ">
              {/* Author Section */}
              {(() => {
                const authorNames: string[] = post.authors?.length
                  ? post.authors
                  : post.author
                    ? post.author.includes(",")
                      ? post.author
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                      : [post.author]
                    : [];
                return authorNames.map((name, i) => (
                  <AuthorsSection key={`${name}-${i}`} authorName={name} />
                ));
              })()}
            </div>
          </div>

          {/* Contact Form Sidebar - sticky so form stays visible while scrolling */}
          <div className="rounded-xl hidden lg:block h-fit border bg-[linear-gradient(90deg,rgba(246,248,254,0.66),rgba(253,248,233,0.6))] sticky top-24 self-start">
            <div className="relative group hidden lg:block">
              {/* glow */}
              <div className="absolute -inset-1 rounded  bg-white" />

              {/* card */}
              <div className="relative bg-white p-5 border border-gray-100 backdrop-blur-[30px] shadow-sm bg-[linear-gradient(90deg,rgba(246,248,254,0.66),rgba(253,248,233,0.6))]">
                <h3 className="text-lg font-semibold text-center text-[#1B1B1B] mb-6">
                  Let&apos;s Build your App Together!
                </h3>

                <ContactForm theme="light" singleColumn={true} />
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 px-4 bg-gray-50/50">
          <div className="container mx-auto">
            <h3 className="text-2xl font-bold text-black mb-8">
              Related Articles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related._id}
                  href={`/thought-leadership/${related.slug}`}
                  className="group block rounded overflow-hidden shadow-xs  transition-all duration-300 h-full flex flex-col"
                >
                  {related.featuredImage && (
                    <div className="h-48 overflow-hidden">
                      <Image
                        src={related.featuredImage}
                        alt={related.featuredImageAlt || related.title}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 relative">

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
                    <h5 className="!font-medium !text-xl !font-medium mb-3 !leading-tight group-hover:text-[#337BFF] transition-colors line-clamp-2 pr-8">
                      {related.title}
                    </h5>
                    {related.excerpt && (
                      <p className="text-gray-500 line-clamp-2 !leading-snug !text-sm">
                        {related.excerpt}
                      </p>
                    )}

                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
