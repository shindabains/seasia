'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import { Box } from '@radix-ui/themes';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { slugify } from '@/lib/utils/slug-modify';
import { Save, Loader2, Upload, ArrowLeft, Eye } from 'lucide-react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import ProjectGallery from '../organisms/ProjectGallery';
import RelatedPortfolios from '../organisms/RelatedPortfolios';
import type { GalleryRow } from '@/types/index';

const IMAGEKIT_UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';

/** Sanitize filename for ImageKit (alphanumeric, dot, hyphen, underscore). */
function sanitizeFileName(name: string): string {
  const base = name.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/_+/g, '_');
  const ext = base.includes('.') ? base.slice(base.lastIndexOf('.')) : '';
  const stem = base.slice(0, base.length - ext.length) || 'image';
  return `${stem}-${Date.now()}${ext}`;
}

/** Upload file directly to ImageKit from the browser (no server proxy). */
async function uploadPortfolioImageToImageKit(file: File): Promise<{ fileUrl: string }> {
  const authRes = await fetch('/api/upload/portfolios/auth', { cache: 'no-store' });
  if (!authRes.ok) {
    const err = await authRes.json().catch(() => ({}));
    throw new Error(err?.error || 'Failed to get upload auth');
  }
  const auth = await authRes.json();
  const { token, signature, expire, publicKey, urlEndpoint } = auth;
  if (!token || !signature || !expire || !publicKey || !urlEndpoint) {
    throw new Error('Invalid upload auth response');
  }

  const form = new FormData();
  form.append('file', file);
  form.append('publicKey', publicKey);
  form.append('signature', signature);
  form.append('token', token);
  form.append('expire', String(expire));
  form.append('folder', '/portfolio');
  form.append('fileName', sanitizeFileName(file.name));
  form.append('useUniqueFileName', 'true');

  const uploadRes = await fetch(IMAGEKIT_UPLOAD_URL, {
    method: 'POST',
    body: form,
  });

  const data = await uploadRes.json().catch(() => ({}));
  if (!uploadRes.ok) {
    const msg = data?.message || data?.error || `Upload failed (${uploadRes.status})`;
    throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg));
  }
  const fileUrl = data?.url;
  if (!fileUrl) throw new Error('ImageKit did not return a URL');
  return { fileUrl };
}

interface MainCategoryOption {
  _id: string;
  title: string;
}
interface SubcategoryOption {
  _id: string;
  main_category_id: string;
  title: string;
}

interface PortfolioFormValues {
  _id?: string;
  projectId?: number;
  slug: string;
  title: string;
  description: string;
  main_category_ids: string[];
  subcategory_ids: string[];
  industry?: string;
  image: string;
  laptopImage?: string;
  screenshots?: string[];
  client?: string;
  projectDuration?: string;
  overview?: string;
  status: 'Draft' | 'Published';
  gallery?: GalleryRow[];
  scopeDescription?: string;
  scopeChipsInput?: string;
  resultDescription?: string;
  resultChipsInput?: string;
  scope?: { description: string; chips: string[] } | undefined;
  result?: { description: string; chips: string[] } | undefined;
  indexed?: boolean;
  isVisible?: boolean;
}

interface PortfolioEditorProps {
  id?: string;
}

export default function PortfolioEditor({ id }: PortfolioEditorProps) {
  const router = useRouter();
  const isEditing = Boolean(id);

  const [values, setValues] = useState<PortfolioFormValues>({
    slug: '',
    title: '',
    description: '',
    main_category_ids: [],
    subcategory_ids: [],
    image: '',
    status: 'Draft',
    indexed: true,
    isVisible: true,
    screenshots: [],
  });
  const [mainCategories, setMainCategories] = useState<MainCategoryOption[]>([]);
  const [subcategories, setSubcategories] = useState<SubcategoryOption[]>([]);
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false);
  const [uploadingScreenshots, setUploadingScreenshots] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Fetch main and sub categories for multi-select (all users)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const [mainRes, subRes] = await Promise.all([
          fetch('/api/admin/portfolio-main-categories'),
          fetch('/api/admin/portfolio-subcategories'),
        ]);
        if (mainRes.ok) {
          const d = await mainRes.json();
          setMainCategories(d.items || []);
        }
        if (subRes.ok) {
          const d = await subRes.json();
          setSubcategories(d.items || []);
        }
      } catch {
        // non-blocking
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!isEditing || !id) return;

    const fetchProject = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`/api/admin/portfolio/${id}`);
        if (!res.ok) {
          throw new Error('Failed to load portfolio');
        }
        const data = await res.json();
        const project = data.project;
        if (!project) {
          throw new Error('Portfolio not found');
        }

        setValues({
          _id: project._id,
          projectId: project.projectId,
          slug: project.slug,
          title: project.title,
          description: project.description,
          main_category_ids: Array.isArray(project.main_category_ids) ? project.main_category_ids : [],
          subcategory_ids: Array.isArray(project.subcategory_ids) ? project.subcategory_ids : [],
          industry: project.industry,
          image: project.image,
          screenshots: project.screenshots || [],
          client: project.client,
          projectDuration: project.projectDuration,
          overview: project.overview,
          status: project.status || 'Draft',
          indexed: project.indexed ?? true,
          isVisible: project.isVisible ?? true,

          scopeDescription: project.scope?.description || '',
          scopeChipsInput: (project.scope?.chips || []).join('\n'),
          resultDescription: project.result?.description || '',
          resultChipsInput: (project.result?.chips || []).join('\n'),
          gallery: project.gallery,
        });
        setSlugEditedManually(true);
      } catch (err) {
        console.error('Error loading portfolio', err);
        setError(err instanceof Error ? err.message : 'Unable to load portfolio');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, isEditing]);

  const handleChange = (
    field: keyof PortfolioFormValues,
    value: string | number | string[]
  ) => {
    setValues((prev) => {
      const next = {
        ...prev,
        [field]: value,
      };

      if (field === 'slug') {
        setSlugEditedManually(true);
        return next;
      }

      if (field === 'title' && !slugEditedManually) {
        const generated = slugify(String(value || ''));
        if (generated) {
          next.slug = generated;
        }
      }

      return next;
    });
  };

  const toggleMainCategory = (mainId: string) => {
    setValues((prev) => {
      const ids = prev.main_category_ids || [];
      const next = ids.includes(mainId)
        ? ids.filter((id) => id !== mainId)
        : [...ids, mainId];
      return { ...prev, main_category_ids: next };
    });
  };

  const toggleSubcategory = (subId: string) => {
    setValues((prev) => {
      const ids = prev.subcategory_ids || [];
      const next = ids.includes(subId)
        ? ids.filter((id) => id !== subId)
        : [...ids, subId];
      return { ...prev, subcategory_ids: next };
    });
  };

  const handleSubmit = async (publish = false) => {
    try {
      setSaving(true);
      setError(null);

      // Build structured scope/result objects from editor helpers
      const scope =
        (values.scopeDescription && values.scopeDescription.trim()) ||
        (values.scopeChipsInput && values.scopeChipsInput.trim())
          ? {
              description: values.scopeDescription?.trim() || '',
              chips: (values.scopeChipsInput || '')
                .split('\n')
                .map((chip) => chip.trim())
                .filter(Boolean),
            }
          : undefined;

      const result =
        (values.resultDescription && values.resultDescription.trim()) ||
        (values.resultChipsInput && values.resultChipsInput.trim())
          ? {
              description: values.resultDescription?.trim() || '',
              chips: (values.resultChipsInput || '')
                .split('\n')
                .map((chip) => chip.trim())
                .filter(Boolean),
            }
          : undefined;

      // Never send the `_id` field in the update payload – MongoDB treats `_id`
      // as immutable and trying to update it will cause a 500 "Failed to update portfolio".
      const { _id, ...restValues } = values;

      const payload: PortfolioFormValues = {
        ...restValues,
        status: publish ? 'Published' : restValues.status,
        // Map editor helpers into actual backend fields used by the frontend detail page
        scope,
        result,
      };

      const endpoint = isEditing ? `/api/admin/portfolio/${id}` : '/api/admin/portfolio';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || 'Failed to save portfolio');
      }

      router.push('/admin/portfolio');
    } catch (err) {
      console.error('Error saving portfolio', err);
      setError(err instanceof Error ? err.message : 'Failed to save portfolio');
    } finally {
      setSaving(false);
    }
  };

  // ImageKit limit 25MB; validate on client for direct uploads
  const IMAGEKIT_MAX_BYTES = 25 * 1024 * 1024;

  const validateImageFile = (file: File): string | null => {
    const allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
    ];
    if (!allowedTypes.includes(file.type)) {
      return 'Invalid file type. Only JPEG, PNG, GIF, WebP, and SVG images are allowed.';
    }
    if (file.size > IMAGEKIT_MAX_BYTES) {
      return `Image is too large. Maximum size is ${IMAGEKIT_MAX_BYTES / (1024 * 1024)}MB for direct upload.`;
    }
    return null;
  };

  /** For gallery: images only, same ImageKit limit. */
  const validateGalleryFile = (file: File): string | null => {
    const allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
    ];
    if (!allowedTypes.includes(file.type)) {
      return 'Invalid file type. Only JPEG, PNG, GIF, WebP, and SVG images are allowed.';
    }
    if (file.size > IMAGEKIT_MAX_BYTES) {
      return `Image is too large. Maximum size is ${IMAGEKIT_MAX_BYTES / (1024 * 1024)}MB for direct upload.`;
    }
    return null;
  };

  const handleThumbnailUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setUploadingThumbnail(true);

    try {
      const result = await uploadPortfolioImageToImageKit(file);
      setValues((prev) => ({ ...prev, image: result.fileUrl }));
      e.target.value = '';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload thumbnail image');
    } finally {
      setUploadingThumbnail(false);
    }
  };

  const handleScreenshotsUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    setError(null);
    setUploadingScreenshots(true);

    try {
      for (const file of files) {
        const validationError = validateGalleryFile(file);
        if (validationError) {
          setError(validationError);
          break;
        }

        const result = await uploadPortfolioImageToImageKit(file);
        setValues((prev) => {
          const existing = prev.screenshots || [];
          const next = [...existing, result.fileUrl];
          return { ...prev, screenshots: next };
        });
      }
      e.target.value = '';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload gallery image');
    } finally {
      setUploadingScreenshots(false);
    }
  };

  const handleRemoveScreenshot = (index: number) => {
    setValues((prev) => ({
      ...prev,
      screenshots: (prev.screenshots || []).filter((_, i) => i !== index),
    }));
  };

  const moveImage = (field: 'screenshots', fromIndex: number, toIndex: number) => {
    setValues((prev) => {
      const current = (prev[field] || []).slice();
      if (
        fromIndex < 0 ||
        fromIndex >= current.length ||
        toIndex < 0 ||
        toIndex >= current.length ||
        fromIndex === toIndex
      ) {
        return prev;
      }
      const [item] = current.splice(fromIndex, 1);
      current.splice(toIndex, 0, item);
      return { ...prev, [field]: current };
    });
  };

  if (loading) {
    return (
      <div className="py-10 text-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (showPreview) {
    return (
      <PortfolioPreview
        values={values}
        onBackToEdit={() => setShowPreview(false)}
        onUpdateGallery={(gallery) =>
          setValues((prev) => ({
            ...prev,
            gallery,
          }))
        }
      />
    );
  }

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Header - matches admin theme */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
        <div className="px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 flex-wrap">
           
            <div className="flex items-center gap-3">
              <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
              <h2 className="text-xl text-gray-900 tracking-tight">
                {isEditing ? (
                  <>
                    Edit <span className="text-blue-600">Portfolio</span>
                  </>
                ) : (
                  <>
                    Add <span className="text-blue-600">Portfolio</span>
                  </>
                )}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                values.status === 'Published'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current mr-2" />
              {values.status === 'Published' ? 'Published' : 'Draft'}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => router.push('/admin/portfolio')}
                className="inline-flex items-center gap-2 rounded-md border border-blue-100 bg-white/80 px-3 py-1.5 text-xs font-medium text-blue-700 shadow-sm hover:bg-blue-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="inline-flex items-center gap-2 rounded-md border border-purple-500 bg-white px-3 py-2 text-sm font-medium text-purple-700 shadow-sm hover:bg-purple-50"
              >
                <Eye className="h-4 w-4" />
                Preview
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSubmit(false)}
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 disabled:opacity-50"
              >
                {saving && !values.status && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                Save Draft
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSubmit(true)}
                className="inline-flex items-center gap-2 rounded-md border border-blue-600 bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
              >
                {saving && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                <Save className="h-4 w-4" />
                Save & Publish
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div className="px-6 pt-3">
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        </div>
      )}

      <div className="px-6 py-6 space-y-8">
        {/* 1. Basic details */}
        <section className="rounded-xl border border-gray-100 bg-white px-4 py-5 space-y-4">
          <h2 className="text-sm font-semibold text-gray-900">Basic project details</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                value={values.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Project title (shown on cards and detail page)"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Slug
              </label>
              <input
                value={values.slug}
                onChange={(e) => handleChange('slug', e.target.value)}
                placeholder="project-slug"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              <p className="mt-1 text-xs text-gray-400">
                Public URL: <span className="font-mono text-gray-500">/portfolio/&lt;slug&gt;</span>
              </p>
            </div>

            {/* Categories: main first, then subcategories only for selected main */}
            <div className="rounded-xl border border-gray-200 bg-gray-50/30 p-5 space-y-5">
              <h3 className="text-sm font-semibold text-gray-800">Categories</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Main categories
                </label>
                <p className="text-xs text-gray-500 mb-3">
                  Select one or more. Subcategories below will show only for your selection.
                </p>
                {mainCategories.length === 0 ? (
                  <p className="text-sm text-gray-500 py-2">No main categories yet. Add them in Manage Portfolios → Category Management.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {mainCategories.map((mc) => {
                      const isSelected = (values.main_category_ids || []).includes(mc._id);
                      return (
                        <label
                          key={mc._id}
                          className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                            isSelected
                              ? 'border-blue-300 bg-blue-50/80'
                              : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleMainCategory(mc._id)}
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm font-medium text-gray-800">{mc.title}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subcategories
                </label>
                {(() => {
                  const selectedMainIds = values.main_category_ids || [];
                  const subcategoriesForSelected = subcategories.filter((sc) =>
                    selectedMainIds.includes(sc.main_category_id)
                  );
                  if (selectedMainIds.length === 0) {
                    return (
                      <p className="text-sm text-gray-500 py-4 rounded-lg bg-white border border-gray-100 px-4">
                        Select one or more main categories above to see and choose subcategories.
                      </p>
                    );
                  }
                  if (subcategoriesForSelected.length === 0) {
                    return (
                      <p className="text-sm text-gray-500 py-4 rounded-lg bg-white border border-gray-100 px-4">
                        No subcategories for the selected main categories. Add them in Category Management.
                      </p>
                    );
                  }
                  return (
                    <div className="space-y-4">
                      {mainCategories
                        .filter((mc) => selectedMainIds.includes(mc._id))
                        .map((mc) => {
                          const subs = subcategoriesForSelected.filter((sc) => sc.main_category_id === mc._id);
                          if (subs.length === 0) return null;
                          return (
                            <div key={mc._id} className="rounded-lg border border-gray-200 bg-white p-4">
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                {mc.title}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {subs.map((sc) => {
                                  const isSubSelected = (values.subcategory_ids || []).includes(sc._id);
                                  return (
                                    <label
                                      key={sc._id}
                                      className={`flex items-center gap-3 rounded-md border px-3 py-2 cursor-pointer transition-colors ${
                                        isSubSelected
                                          ? 'border-emerald-300 bg-emerald-50/80'
                                          : 'border-gray-100 bg-gray-50/50 hover:border-gray-200'
                                      }`}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isSubSelected}
                                        onChange={() => toggleSubcategory(sc._id)}
                                        className="h-3.5 w-3.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                                      />
                                      <span className="text-sm text-gray-700">{sc.title}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  );
                })()}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Industry
              </label>
              <input
                value={values.industry || ''}
                onChange={(e) => handleChange('industry', e.target.value)}
                placeholder="e.g. EdTech, SaaS, Healthcare"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 max-w-md"
              />
            </div>
          </div>
        </section>

        {/* 2. Client & copy */}
        <section className="rounded-xl border border-gray-100 bg-white px-4 py-5 space-y-4">
          <h2 className="text-sm font-semibold text-gray-900">Client & copy</h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Client
                </label>
                <input
                  value={values.client || ''}
                  onChange={(e) => handleChange('client', e.target.value)}
                  placeholder="Client name"
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project duration
                </label>
                <input
                  value={values.projectDuration || ''}
                  onChange={(e) =>
                    handleChange('projectDuration', e.target.value)
                  }
                  placeholder="e.g. 6 Months"
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Short description
              </label>
              <textarea
                value={values.description}
                onChange={(e) => handleChange('description', e.target.value)}
                rows={3}
                placeholder="Short summary shown on the portfolios grid."
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Overview
              </label>
              <textarea
                value={values.overview || ''}
                onChange={(e) => handleChange('overview', e.target.value)}
                rows={4}
                placeholder="Longer overview shown on the portfolio detail page."
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </section>

        {/* 3. Scope & Results tabs */}
        <section className="rounded-xl border border-gray-100 bg-white px-4 py-5 space-y-4">
          <h2 className="text-sm font-semibold text-gray-900">Scope & results tabs</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-gray-600">
                Scope tab (left)
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scope description
                </label>
                <textarea
                  value={values.scopeDescription || ''}
                  onChange={(e) => handleChange('scopeDescription', e.target.value)}
                  rows={4}
                  placeholder="What you delivered for this project."
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scope chips (one per line)
                </label>
                <textarea
                  value={values.scopeChipsInput || ''}
                  onChange={(e) => handleChange('scopeChipsInput', e.target.value)}
                  rows={4}
                  placeholder={'Design & Development\nBranding\nUI/UX\nAI Integration'}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-gray-600">
                Results tab (right)
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Results description
                </label>
                <textarea
                  value={values.resultDescription || ''}
                  onChange={(e) => handleChange('resultDescription', e.target.value)}
                  rows={4}
                  placeholder="Key outcomes and impact."
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Results chips (one per line)
                </label>
                <textarea
                  value={values.resultChipsInput || ''}
                  onChange={(e) => handleChange('resultChipsInput', e.target.value)}
                  rows={4}
                  placeholder={'50% faster onboarding\n2x increase in conversions'}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Images & gallery (last step) */}
        <section className="rounded-xl border border-gray-100 bg-white px-4 py-4 md:px-5 md:py-5 space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Images & gallery</h2>
              <p className="text-xs text-gray-500">
                Finally, upload the thumbnail and gallery images that visually represent this project.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Thumbnail */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-sm font-medium text-gray-700">
                  Thumbnail (card image)
                </label>
              </div>
              <label className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 cursor-pointer disabled:opacity-50">
                <Upload className="h-4 w-4" />
                <span>{uploadingThumbnail ? 'Uploading…' : 'Upload thumbnail'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleThumbnailUpload}
                  disabled={uploadingThumbnail}
                />
              </label>
              <p className="mt-1 text-xs text-gray-400">
                Shown on the portfolios listing cards and as a fallback image on the detail page.
              </p>
              {values.image && (
                <div className="mt-2 overflow-hidden rounded-md border border-gray-100 bg-gray-50">
                  <div className="relative h-28 w-full">
                    <Image
                      src={values.image}
                      alt="Thumbnail preview"
                      fill
                      quality={100}
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Gallery images */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-sm font-medium text-gray-700">
                  Main gallery (images)
                </label>
                <span className="text-[11px] text-gray-500">
                  {(values.screenshots?.length ?? 0)} items
                </span>
              </div>
              <label className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 cursor-pointer disabled:opacity-50">
                <Upload className="h-4 w-4" />
                <span>{uploadingScreenshots ? 'Uploading…' : 'Upload gallery images'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleScreenshotsUpload}
                  disabled={uploadingScreenshots}
                />
              </label>
              <p className="mt-1 text-xs text-gray-400">
                These build the main gallery on the portfolio detail page.
              </p>
              {(values.screenshots?.length ?? 0) > 0 && (
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {values.screenshots?.map((url, index) => (
                    <div
                      key={`${url}-${index}`}
                      className="relative group overflow-hidden rounded-md border border-gray-100 bg-gray-50"
                    >
                      <div className="relative h-20 w-full">
                        <Image
                          src={url}
                          alt={`Screenshot ${index + 1}`}
                          fill
                          quality={100}
                          className="object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveScreenshot(index)}
                        className="absolute top-1 right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white  transition-opacity"
                        aria-label="Remove item"
                      >
                        ×
                      </button>
                      <div className="absolute bottom-1 flex justify-between w-full px-2">
                        <button
                          type="button"
                          onClick={() => moveImage('screenshots', index, index - 1)}
                          disabled={index === 0}
                          className="inline-flex items-center justify-center h-6 w-6 rounded-sm bg-white/90 text-gray-700 border border-gray-900 disabled:opacity-40"
                          aria-label="Move left"
                        >
                          <HiChevronLeft className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => moveImage('screenshots', index, index + 1)}
                          disabled={index === (values.screenshots?.length || 0) - 1}
                          className="inline-flex items-center justify-center h-6 w-6 rounded-sm bg-white/90 text-gray-700 border border-gray-900 disabled:opacity-40"
                          aria-label="Move right"
                        >
                          <HiChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </Box>
  );
}

interface PortfolioPreviewProps {
  values: PortfolioFormValues;
  onBackToEdit: () => void;
  onUpdateGallery: (gallery: GalleryRow[]) => void;
}

function PortfolioPreview({ values, onBackToEdit, onUpdateGallery: _onUpdateGallery }: PortfolioPreviewProps) {
  const clientOrTitle = values.client || values.title || 'this client';
  const description = values.description || 'a digital experience';

  const defaultOverview = `We developed a comprehensive ${description.toLowerCase()} solution for ${clientOrTitle}, focusing on user experience and modern design principles.`;

  const defaultScope = {
    description: `Seasia served as the lead digital partner for ${clientOrTitle}, managing all branding, website design, development, SEO, analytics, and automation.`,
    chips: ['Design', 'Development', 'SEO'],
  };

  const defaultResult = {
    description: `Through our comprehensive approach, we delivered a highly optimized digital experience for ${clientOrTitle}.`,
    chips: ['Analytics', 'Optimization', 'Growth'],
  };

  const scopeData =
    (values.scopeDescription && values.scopeDescription.trim()) ||
    (values.scopeChipsInput && values.scopeChipsInput.trim())
      ? {
          description: values.scopeDescription?.trim() || '',
          chips: (values.scopeChipsInput || '')
            .split('\n')
            .map((chip) => chip.trim())
            .filter(Boolean),
        }
      : defaultScope;

  const resultData =
    (values.resultDescription && values.resultDescription.trim()) ||
    (values.resultChipsInput && values.resultChipsInput.trim())
      ? {
          description: values.resultDescription?.trim() || '',
          chips: (values.resultChipsInput || '')
            .split('\n')
            .map((chip) => chip.trim())
            .filter(Boolean),
        }
      : defaultResult;

  const hasImages = Boolean(values.image) || (values.screenshots && values.screenshots.length > 0);

  const gallery: GalleryRow[] | null = hasImages
    ? (values.gallery && values.gallery.length
        ? values.gallery
        : generateDefaultGallery({
            image: values.image || (values.screenshots && values.screenshots[0]) || '',
            ...(values.laptopImage !== undefined && values.laptopImage !== '' && { laptopImage: values.laptopImage }),
            screenshots: values.screenshots || [],
          }))
    : null;

  return (
    <div className="min-h-screen bg-white">
      {/* Nav – matches ProjectDetail front-facing layout */}
      <nav className="sticky top-0 z-[100] bg-white border-b border-gray-100 mb-6">
        <div className="max-w-[1440px] mx-auto px-6 py-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToEdit}
            className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
          >
            <HiChevronLeft className="h-4 w-4" />
            Back to editor
          </button>
          <span className="text-xs text-amber-600 font-medium bg-amber-50 px-2 py-1 rounded">
            Preview
          </span>
        </div>
      </nav>

      {/* Project intro – same card layout as ProjectDetail */}
      <section className="py-5">
        <div className="max-w-[1440px] mx-auto border-3 rounded-2xl border-gray-100/64 shadow">
          {/* Overview */}
          <div className="flex gap-12 px-6 py-6 max-[768px]:flex-col">
            <div className="w-[220px] shrink-0">
              <span className="text-sm text-gray-400">Project</span>
              <h2 className="text-[26px] font-semibold text-[#1e3a5f]">
                Overview
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              {values.overview && values.overview.trim() ? values.overview : defaultOverview}
            </p>
          </div>

          {/* Scope */}
          <div className="flex gap-12 px-6 py-6 border-t border-gray-100 max-[768px]:flex-col">
            <h3 className="w-[220px] shrink-0 text-base font-semibold text-[#337BFF]">
              Scope
            </h3>
            <div className="flex flex-wrap gap-2">
              {scopeData.chips.length > 0 ? (
                scopeData.chips.map((chip: string, i: number) => (
                  <span
                    key={i}
                    className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700"
                  >
                    {chip}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-400 italic">Add scope chips in the editor.</span>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="flex gap-12 px-6 py-6 border-t border-gray-100 max-[768px]:flex-col">
            <h3 className="w-[220px] shrink-0 text-base font-semibold text-[#337BFF]">
              Results
            </h3>
            <div className="flex flex-wrap gap-2">
              {resultData.chips.length > 0 ? (
                resultData.chips.map((chip: string, i: number) => (
                  <span
                    key={i}
                    className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700"
                  >
                    {chip}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-400 italic">Add result chips in the editor.</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery – same as ProjectDetail (no lightbox on live, so match in preview) */}
      {gallery ? (
        <ProjectGallery
          gallery={gallery}
          projectTitle={values.title || clientOrTitle}
          projectId={values.projectId ?? 0}
          enableLightbox={false}
        />
      ) : (
        <section className="py-8 px-8 max-[640px]:px-6">
          <div className="max-w-[1200px] mx-auto border border-dashed border-gray-200 rounded-xl p-6 text-center">
            <p className="text-sm text-gray-500">
              Upload gallery images or a thumbnail image to preview the project gallery.
            </p>
          </div>
        </section>
      )}

      {/* Related section placeholder – matches ProjectDetail structure (renders null when no projects) */}
      <RelatedPortfolios
        currentProjectId={values.projectId ?? 0}
        projects={[]}
      />
    </div>
  );
}

function generateDefaultGallery(project: {
  laptopImage?: string;
  screenshots?: string[];
  image: string;
}): GalleryRow[] {
  const sources: string[] = [];
  const seen = new Set<string>();

  // Main image first (main gallery image)
  if (project.image && !seen.has(project.image)) {
    sources.push(project.image);
    seen.add(project.image);
  }
  if (project.laptopImage && !seen.has(project.laptopImage)) {
    sources.push(project.laptopImage);
    seen.add(project.laptopImage);
  }
  if (project.screenshots?.length) {
    project.screenshots.forEach((src) => {
      if (!seen.has(src)) {
        sources.push(src);
        seen.add(src);
      }
    });
  }

  return sources.map((src) => ({
    type: 'full',
    images: [src],
  }));
}

