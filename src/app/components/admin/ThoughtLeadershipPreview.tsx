"use client";
import FAQDisplay from '@/app/components/FAQDisplay';
import AboutAuthor from '@/app/components/ui/AboutAuthor';
import Button from '@/app/components/ui/Button';
import { extractTextFromHTML } from '@/lib/utils/blog-content-reader';
import { ArrowLeft, Calendar, Columns2, Columns3, Eye, Maximize2, User, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface ThoughtLeadershipFormData {
  title: string;
  slug: string;
  publishDate: string;
  publishTime: string;
  author: string;
  editor?: string;
  tags: string[];
  excerpt: string;
  content: string;
  featuredImage: string;
  featuredImageAlt?: string;
  status: string;
}

interface ThoughtLeadershipPreviewProps {
  formData: ThoughtLeadershipFormData;
  onBackToEdit: () => void;
}

export default function ThoughtLeadershipPreview({ formData, onBackToEdit }: ThoughtLeadershipPreviewProps) {
  const [isReading, setIsReading] = useState(false);
  const [widthMode, setWidthMode] = useState<'full' | 'two-thirds' | 'one-third'>('full');

  // Calculate read time
  const calculateReadTime = (content: string): number => {
    const plainText = extractTextFromHTML(content);
    const wordCount = plainText.split(/\s+/).filter(word => word.length > 0).length;
    return Math.max(1, Math.ceil(wordCount / 200)); // 200 words per minute
  };

  // Format date
  const formatDate = (dateString: string): string => {
    if (!dateString) return 'Draft';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Draft';

      const formatted = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      return formatted;
    } catch {
      return 'Draft';
    }
  };

  const formattedDate = formatDate(formData.publishDate);
  const readTime = calculateReadTime(formData.content);

  // Share functionality
  const shareThoughtLeadership = () => {
    if (navigator.share) {
      navigator.share({
        title: formData.title,
        text: formData.excerpt,
        url: window.location.href,
      }).catch((err) => console.error('Error sharing:', err));
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Read aloud functionality (simplified for preview)
  const toggleReadAloud = () => {
    if (isReading) {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setIsReading(false);
    } else {
      if (window.speechSynthesis) {
        const plainText = extractTextFromHTML(formData.content);
        const utterance = new SpeechSynthesisUtterance(plainText);
        utterance.onend = () => setIsReading(false);
        utterance.onerror = () => setIsReading(false);
        window.speechSynthesis.speak(utterance);
        setIsReading(true);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Preview Header Banner */}
      <div className="bg-gray-200/50 backdrop-blur-lg border border-gray-200/50 rounded-md  sticky top-0 z-50 ">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center space-x-2 ">
              <Eye className="h-5 w-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">Preview Mode</span>
              <span className="text-xs text-yellow-600 hidden sm:inline">This is how your thought leadership will look when published</span>
            </div>
            <div className="flex items-center gap-2">
              {/* Width Options */}
              <div className="flex items-center gap-1 bg-white rounded-md border border-yellow-300 p-1">
                <button
                  onClick={() => setWidthMode('full')}
                  className={`p-1.5 rounded transition-colors ${widthMode === 'full'
                    ? 'bg-yellow-600 text-white'
                    : 'text-gray-600 hover:bg-yellow-100'
                    }`}
                  title="Full Width"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setWidthMode('two-thirds')}
                  className={`p-1.5 rounded transition-colors ${widthMode === 'two-thirds'
                    ? 'bg-yellow-600 text-white'
                    : 'text-gray-600 hover:bg-yellow-100'
                    }`}
                  title="2/3 Width"
                >
                  <Columns2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setWidthMode('one-third')}
                  className={`p-1.5 rounded transition-colors ${widthMode === 'one-third'
                    ? 'bg-yellow-600 text-white'
                    : 'text-gray-600 hover:bg-yellow-100'
                    }`}
                  title="1/3 Width"
                >
                  <Columns3 className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={onBackToEdit}
                className="px-4 py-2 bg-yellow-600 text-white text-sm rounded-md hover:bg-yellow-700 transition-colors"
              >
                Back to Edit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Header Navigation */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={onBackToEdit}
            className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Editor
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`container mx-auto px-4 py-8 transition-all duration-300 ${widthMode === 'full'
        ? 'max-w-full'
        : widthMode === 'two-thirds'
          ? 'max-w-4xl'
          : 'max-w-2xl'
        }`}>
        {/* Main Article */}
        <article className="space-y-8">
          {/* Hero Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {formData.featuredImage && formData.featuredImage.trim() !== '' && (
              <div className="relative h-64 md:h-96">
                <Image
                  src={formData.featuredImage}
                  alt={formData.featuredImageAlt || formData.title}
                  fill
                  className="object-cover"
                  priority
                  onError={(e) => {
                    const container = e.currentTarget.parentElement;
                    if (container) {
                      container.style.display = 'none';
                    }
                  }}
                />
              </div>
            )}

            <div className="p-6 md:p-8 lg:p-10">
              {/* Meta Information */}
              <div className="flex flex-wrap justify-between items-center gap-4 text-sm text-gray-600 mb-5 border-b border-[#ececec] pb-2 font-medium">
                <div className="flex flex-wrap items-center text-sm text-gray-600 font-medium">
                  <div className="flex items-center gap-4 md:gap-4 divide-x divide-[#ececec]">
                    {/* Date */}
                    <div className="flex items-center justify-center gap-2 px-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span>{formattedDate}</span>
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-2 justify-center px-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span>{formData.author || 'Author'}</span>
                    </div>

                    {/* Views */}
                    <div className="flex items-center gap-2 justify-center px-2">
                      <Eye className="h-4 w-4 text-gray-500" />
                      <span>0 views</span>
                    </div>

                    {/* Read Time */}
                    <div className="flex items-center gap-2 justify-center px-2">
                      <span>{readTime} min read</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {formData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-sm text-xs font-semibold bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-semibold text-[#1b1b1b] mb-4 leading-tight tracking-tight">
                {formData.title || 'Thought Leadership Title'}
              </h1>

              {/* Excerpt */}
              {formData.excerpt && (
                <p className="text-[1.03rem] text-[#1b1b1b] leading-relaxed mb-8 leading-snug">
                  {formData.excerpt}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={toggleReadAloud}
                  variant={isReading ? "secondary" : "primary"}
                  size="lg"
                  className="flex !flex-nowrap"
                >
                  {isReading ? (
                    <>
                      <VolumeX className="h-4 w-4" />
                      Stop Reading
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      Read Aloud
                    </>
                  )}
                </Button>
                <Button
                  onClick={shareThoughtLeadership}
                  variant="secondary"
                  size="md"
                >
                  Share Article
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg shadow-sm p-6 md:p-8 lg:p-10">
            <style dangerouslySetInnerHTML={{
              __html: `
              .blog-detail-content a[rel~="nofollow"] {
                background-color: rgb(255, 131, 131) !important;
                border-radius: 4px;
                padding: 0 2px;
                position: relative;
              }
              .blog-detail-content a[href]:not([rel~="nofollow"]) {
                background-color: rgb(107, 255, 159) !important;
                border-radius: 4px;
                padding: 0 2px;
                position: relative;
              }
              .blog-detail-content a {
                position: relative;
              }
              .blog-detail-content a::after {
                position: absolute;
                top: -24px;
                left: -8px;
                padding: 5px 6px;
                border-radius: 4px;
                font-size: 11px;
                line-height: 1;
                z-index: 10;
                pointer-events: none;
                box-shadow: 0 1px 2px rgba(0,0,0,0.15);
                color: #1a1a1a;
                font-weight: 600;
              }
              .blog-detail-content a[rel~="nofollow"]::after {
                content: 'nofollow';
                background: rgb(255, 96, 96);
              }
              .blog-detail-content a[href]:not([rel~="nofollow"])::after {
                content: 'dofollow';
                background: rgb(70, 255, 95);
              }
            ` }} />
            <div
              className="blog-detail-content prose prose-lg prose-gray max-w-none
                           prose-headings:font-bold prose-headings:text-gray-900
                           prose-h1:text-2xl prose-h1:lg:text-3xl prose-h1:mb-6
                           prose-h2:text-xl prose-h2:lg:text-2xl prose-h2:mb-4
                           prose-h3:text-lg prose-h3:lg:text-xl prose-h3:mb-3
                           prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
                           prose-li:text-gray-700 prose-li:leading-relaxed
                           prose-strong:font-semibold prose-strong:text-gray-900
                           prose-a:text-blue-600 prose-a:hover:text-blue-800 prose-a:transition-colors"
              dangerouslySetInnerHTML={{ __html: formData.content || '<p>No content available.</p>' }}
            />
          </div>

          {/* FAQ Display */}
          {formData.slug && (
            <FAQDisplay
              blogSlug={formData.slug}
              title="Frequently Asked Questions"
            />
          )}

          {/* About Author & Footer Combined */}
          {formData.author && (
            <AboutAuthor
              authorName={formData.author}
              formattedDate={formattedDate}
              footerActions={
                <>
                  <Button
                    href="/thought-leadership"
                    variant="secondary"
                    size="md"
                  >
                    View All Thought Leadership
                  </Button>
                  <Button
                    onClick={toggleReadAloud}
                    variant={isReading ? "secondary" : "primary"}
                    size="md"
                    className="flex flex-row items-center nowrap gap-2 !leading-none"
                  >
                    {isReading ? (
                      <span className="text-sm font-medium">Stop Reading</span>
                    ) : (
                      <span className="text-sm font-medium">Read Aloud</span>
                    )}
                  </Button>
                  <Button
                    onClick={shareThoughtLeadership}
                    variant="primary"
                    size="md"
                  >
                    Share Article
                  </Button>
                </>
              }
            />
          )}

        </article>
      </div>
    </div>
  );
}

