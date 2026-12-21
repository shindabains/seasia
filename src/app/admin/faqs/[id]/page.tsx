"use client"
import {
  ArrowLeft,
  BookOpen,
  Code,
  FileText,
  Globe,
  HelpCircle,
  Loader2,
  Pencil,
  Settings,
  User,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQ {
  id: string;
  questions: FAQItem[];
  category: string;
  mappedTo?: string;
  mappedToBlogId?: string;
  status: 'Active' | 'Inactive';
  author: string;
  schemaEnabled: boolean;
  schemaMarkup?: Record<string, unknown>;
  slug: string;
  seo?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export default function ViewFAQ({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [faq, setFaq] = useState<FAQ | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [faqId, setFaqId] = useState<string>('');

  useEffect(() => {
    const getParams = async () => {
      const resolvedParams = await params;
      setFaqId(resolvedParams.id);
    };
    getParams();
  }, [params]);



  const fetchFAQ = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/api/admin/faqs/${faqId}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('FAQ not found');
        }
        throw new Error('Failed to fetch FAQ');
      }

      const data = await response.json();
      if (data.success && data.faq) {
        setFaq(data.faq);
      } else {
        throw new Error(data.error || 'Failed to fetch FAQ');
      }
    } catch (err) {
      console.error('Error fetching FAQ:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch FAQ');
    } finally {
      setLoading(false);
    }
  }, [faqId]);
  useEffect(() => {
    if (faqId) {
      fetchFAQ();
    }
  }, [faqId, fetchFAQ]);
  // Inject JSON-LD schema and update page title when FAQ data is available
  useEffect(() => {
    if (!faq) return;

    // Update page title
    const originalTitle = document.title;
    const newTitle = `${faq.questions.length > 0 ? faq.questions[0].question : faq.category} - FAQ | Make My Brand`;
    document.title = newTitle;

    // Inject JSON-LD schema if enabled
    if (faq.schemaEnabled && faq.questions && faq.questions.length > 0) {
      // Generate FAQPage schema
      const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faq.questions.map(q => ({
          "@type": "Question",
          "name": q.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": q.answer
          }
        })),
        "name": `${faq.category} FAQ - Make My Brand`,
        "description": `Frequently asked questions about ${faq.category.toLowerCase()} from Make My Brand`,
        "datePublished": faq.createdAt,
        "dateModified": faq.updatedAt,
        "author": {
          "@type": "Organization",
          "name": faq.author,
          "url": window.location.origin
        },
        "publisher": {
          "@type": "Organization",
          "name": "Make My Brand",
          "url": window.location.origin
        }
      };

      // Remove existing FAQ schema if present
      const existingScript = document.querySelector('script[data-faq-schema]');
      if (existingScript) {
        existingScript.remove();
      }

      // Create and inject new schema script
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-faq-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    // Cleanup function
    return () => {
      // Restore original title
      document.title = originalTitle;

      // Remove FAQ schema
      const scriptToRemove = document.querySelector('script[data-faq-schema]');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [faq]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRelativeTime = (dateString: string) => {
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

  const getStatusConfig = (status: string) => {
    const statusConfig = {
      Active: { color: 'bg-green-100 text-green-800', icon: HelpCircle },
      Inactive: { color: 'bg-gray-100 text-gray-800', icon: FileText }
    };

    return statusConfig[status as keyof typeof statusConfig] || {
      color: 'bg-gray-100 text-gray-800',
      icon: FileText
    };
  };

  const getCategoryConfig = (category: string) => {
    const categoryConfig = {
      Branding: { color: 'bg-blue-100 text-blue-800' },
      Process: { color: 'bg-purple-100 text-purple-800' },
      Services: { color: 'bg-orange-100 text-orange-800' },
      Technology: { color: 'bg-indigo-100 text-indigo-800' }
    };

    return categoryConfig[category as keyof typeof categoryConfig] || {
      color: 'bg-gray-100 text-gray-800'
    };
  };


  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="!text-3xl font-bold text-gray-900">View FAQ</h1>
            <p className="text-gray-500 mt-2">Loading FAQ details...</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Loading FAQ</h3>
              <p className="text-gray-600">Fetching FAQ data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="!text-3xl font-bold text-gray-900">View FAQ</h1>
            <p className="text-gray-500 mt-2">Error loading FAQ</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
              <FileText className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading FAQ</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={fetchFAQ}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={() => router.back()}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!faq) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="!text-3xl font-bold text-gray-900">View FAQ</h1>
            <p className="text-gray-500 mt-2">FAQ not found</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
              <FileText className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">FAQ Not Found</h3>
            <p className="text-gray-600 mb-4">The FAQ you&apos;re looking for doesn&apos;t exist or has been deleted.</p>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statusConfig = getStatusConfig(faq.status);
  const StatusIcon = statusConfig.icon;
  const categoryConfig = getCategoryConfig(faq.category);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => router.back()}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="!text-3xl font-bold text-gray-900">View FAQ</h1>
            <p className="text-gray-500 mt-2">FAQ details and information</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Link
            href={`/admin/faqs/${faq.id}/edit`}
            className="px-4 py-2 border border-blue-300 text-blue-700 rounded-md hover:bg-blue-50 transition-colors flex items-center"
          >
            <Pencil className="h-4 w-4 mr-2" />
            Edit FAQ
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <HelpCircle className="h-5 w-5 mr-2 text-blue-600" />
              FAQ Content
            </h3>

            <div className="space-y-6">
              {/* Questions and Answers */}
              {faq.questions.map((qa, index) => (
                <div key={qa.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-gray-700">
                      Question {index + 1}
                    </h4>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Question
                      </label>
                      <div className="bg-white border border-gray-200 rounded-md px-3 py-2 text-gray-900">
                        {qa.question}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Answer
                      </label>
                      <div
                        className="bg-white border border-gray-200 rounded-md px-3 py-2 text-gray-900 prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ __html: qa.answer }}
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* Metadata */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Metadata</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Created:</span>
                    <div className="text-gray-900">{formatDate(faq.createdAt)}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Modified:</span>
                    <div className="text-gray-900">{getRelativeTime(faq.updatedAt)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Schema Markup */}
            {faq.schemaEnabled && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <Code className="h-5 w-5 mr-2 text-indigo-600" />
                  Schema Markup
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Schema markup is enabled</span>
                  </div>

                  {faq.schemaMarkup && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        JSON-LD Schema
                      </label>
                      <pre className="bg-gray-50 border border-gray-200 rounded-md p-3 text-xs text-gray-800 overflow-x-auto">
                        {typeof faq.schemaMarkup === 'string'
                          ? faq.schemaMarkup
                          : JSON.stringify(faq.schemaMarkup, null, 2)
                        }
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status & Category */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-purple-600" />
              Properties
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
                  <StatusIcon className="h-3 w-3 mr-1" />
                  {faq.status}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${categoryConfig.color}`}>
                  {faq.category}
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Author
                </label>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-900">{faq.author}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Category Mapping */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-purple-600" />
              Category Mapping
            </h3>

            <div className="space-y-4">
              <div className="space-y-3">
                {faq.mappedTo && (
                  <div className="flex items-center space-x-2">
                    <Settings className="h-3 w-3 text-gray-400" />
                    <div className="text-xs">
                      <div className="text-gray-500">Service:</div>
                      <div className="text-gray-900 bg-gray-100 px-2 py-1 rounded">
                        {faq.mappedTo}
                      </div>
                    </div>
                  </div>
                )}

                {faq.mappedToBlogId && (
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-3 w-3 text-blue-400" />
                    <div className="text-xs">
                      <div className="text-gray-500">Blog:</div>
                      <div className="text-blue-900 bg-blue-100 px-2 py-1 rounded">
                        {faq.mappedToBlogId}
                      </div>
                    </div>
                  </div>
                )}

                {!faq.mappedTo && !faq.mappedToBlogId && (
                  <div className="flex items-center space-x-2">
                    <Settings className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-500">Not mapped to any content</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
