"use client"
import { Eye, Image as ImageIcon, Loader2, Save, Upload, X } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import TestimonialCard from '@/app/components/ui/TestimonialCard'
import TestimonialModal, { TestimonialModalData } from '@/app/components/ui/TestimonialModal'

export default function TestimonialEditor({ id }: { id?: string }) {
  const router = useRouter()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({
    clientName: '',
    clientDesignation: '',
    clientCompany: '',
    clientCompanyLogo: '',
    rating: 5,
    review: '',
    projectLink: '',
    hasProjectLink: false,
    avatar: '',
    platformId: '',
    isActive: true,
    isFeatured: false,
    createdAt: '' as string | Date,
  })

  const [platforms, setPlatforms] = useState<Array<{ _id: string; name: string; logo: string }>>([])
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(isEditing)
  const [error, setError] = useState<string | null>(null)
  const [uploadingCompanyLogo, setUploadingCompanyLogo] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [previewModalOpen, setPreviewModalOpen] = useState(false)

  // Fetch platforms function
  const fetchPlatforms = async () => {
    try {
      const res = await fetch('/api/admin/platforms?isActive=true')
      const data = await res.json()
      if (res.ok && data.success) {
        setPlatforms(data.platforms.map((p: { _id: string; name: string; logo: string }) => ({
          _id: p._id,
          name: p.name,
          logo: p.logo
        })))
      }
    } catch (err) {
      console.error('Failed to fetch platforms:', err)
      // Fallback to empty array if fetch fails
      setPlatforms([])
    }
  }

  // Fetch platforms on mount
  useEffect(() => {
    fetchPlatforms()
  }, [])

  // Listen for platform updates
  useEffect(() => {
    const handlePlatformUpdate = () => {
      fetchPlatforms()
    }

    // Listen for custom event when platforms are updated
    window.addEventListener('platformsUpdated', handlePlatformUpdate)

    // Also refresh when window gains focus (in case platform was added in another tab)
    const handleFocus = () => {
      fetchPlatforms()
    }
    window.addEventListener('focus', handleFocus)

    return () => {
      window.removeEventListener('platformsUpdated', handlePlatformUpdate)
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  useEffect(() => {
    if (!isEditing) return
    const run = async () => {
      try {
        const res = await fetch(`/api/admin/testimonials/${id}`)
        const data = await res.json()
        if (res.ok) {
          const t = data.testimonial
          const platformId =
            t.platformId || t.platform?._id || ''

          setForm({
            clientName: t.clientName || '',
            clientDesignation: t.clientDesignation || '',
            clientCompany: t.clientCompany || '',
            clientCompanyLogo: t.clientCompanyLogo || '',
            rating: t.rating || 5,
            review: t.review || '',
            projectLink: t.projectLink || '',
            hasProjectLink: Boolean(t.hasProjectLink ?? (t.projectLink ? true : false)),
            avatar: t.avatar || '',
            platformId: platformId || '',
            isActive: Boolean(t.isActive),
            isFeatured: Boolean(t.isFeatured),
            createdAt: t.createdAt,
          })
        } else {
          setError(data.error || 'Failed to load testimonial')
        }
      } finally {
        setInitializing(false)
      }
    }
    run()
  }, [id, isEditing])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const method = isEditing ? 'PUT' : 'POST'
      const url = isEditing ? `/api/admin/testimonials/${id}` : '/api/admin/testimonials'
      const { clientName, clientDesignation, clientCompany, clientCompanyLogo, rating, review, projectLink, hasProjectLink, avatar, platformId, isActive, isFeatured } = form

      const payload: Record<string, unknown> = {
        clientName,
        clientDesignation,
        clientCompany,
        clientCompanyLogo,
        rating: Number(rating),
        review,
        isActive: Boolean(isActive),
        hasProjectLink: Boolean(hasProjectLink),
        isFeatured: Boolean(isFeatured),
      };

      // Always include projectLink if hasProjectLink is true, otherwise set to empty string
      if (hasProjectLink) {
        payload.projectLink = projectLink || '';
      } else {
        payload.projectLink = '';
      }

      payload.avatar = form.avatar?.trim() ? form.avatar.trim() : null;
      if (platformId) {
        payload.platformId = platformId;
      } else {
        payload.platformId = null;
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save testimonial')
      router.push('/admin/testimonials')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save testimonial')
    } finally {
      setLoading(false)
    }
  }

  const handleCompanyLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only JPEG, PNG, GIF, WebP, and SVG images are allowed.');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 5MB.');
      return;
    }

    setError(null);
    setUploadingCompanyLogo(true);

    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upload company logo');
      }

      const result = await response.json();

      setForm(prev => ({ ...prev, clientCompanyLogo: result.fileUrl }));

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload company logo');
    } finally {
      setUploadingCompanyLogo(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only JPEG, PNG, GIF, WebP, and SVG images are allowed.');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 5MB.');
      return;
    }

    setError(null);
    setUploadingAvatar(true);

    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upload avatar');
      }

      const result = await response.json();

      setForm(prev => ({ ...prev, avatar: result.fileUrl }));

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload avatar');
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Convert form data to modal-friendly preview
  const getPreviewTestimonial = (): TestimonialModalData => {
    const selectedPlatform = platforms.find(p => p._id === form.platformId);
    return {
      _id: form.clientName.toLowerCase().replace(/\s+/g, '-') || 'preview',
      clientName: form.clientName || 'Client Name',
      clientDesignation: form.clientDesignation || 'Designation',
      clientCompany: form.clientCompany || 'Company Name',
      clientCompanyLogo: form.clientCompanyLogo || '/test-images/default-avtar.png',
      rating: form.rating || 5,
      review: form.review || 'Review text will appear here...',
      ...(form.hasProjectLink && form.projectLink && { projectLink: form.projectLink }),
      ...(form.avatar && { avatar: form.avatar }),
      ...(selectedPlatform && {
        platform: {
          name: selectedPlatform.name,
          logo: selectedPlatform.logo,
        },
        platformLogo: selectedPlatform.logo,
      }),
      hasProjectLink: form.hasProjectLink,
    }
  }

  // Get card preview data
  const getCardPreviewData = () => {
    return {
      description: form.review || 'Review text will appear here...',
      author: form.clientName || 'Client Name',
      rating: form.rating || 5,
      avatar: form.avatar,
      logo: form.clientCompanyLogo,
      projectHref: form.hasProjectLink && form.projectLink ? form.projectLink : undefined,
      hasProjectLink: form.hasProjectLink,
    }
  }

  if (initializing) {
    return (
      <div className="flex items-center justify-center p-6 text-gray-600">
        <Loader2 className="animate-spin h-5 w-5 mr-2" /> Loading...
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Preview Toggle */}
      <div className="bg-linear-to-r from-white to-gray-50 rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {isEditing ? 'Edit Testimonial' : 'Add New Testimonial'}
            </h2>
            <p className="text-sm text-gray-500 mt-1.5">
              {showPreview ? 'Preview Mode - See how it will look' : 'Edit Mode - Fill in the details'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all duration-200 ${showPreview
              ? 'bg-primary text-white hover:bg-primary/90 shadow-md'
              : 'bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-primary'
              }`}
          >
            <Eye className="h-4 w-4" />
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </button>
        </div>
      </div>

      {/* Split View: Form and Preview */}
      <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}>
        {/* Form Section */}
        <form onSubmit={onSubmit} className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden ${showPreview ? 'max-w-full' : 'max-w-4xl'}`}>
          {/* Form Header */}
          <div className="bg-linear-to-r from-gray-50 to-white border-b border-gray-200 px-6 py-4">
            <h3 className="text-lg font-semibold text-gray-900">Testimonial Details</h3>
            <p className="text-sm text-gray-500 mt-1">Fill in all required information</p>
          </div>

          <div className="p-6">
            <div className="space-y-6">
              {/* Basic Information Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Client Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.clientName}
                      onChange={(e) => setForm(prev => ({ ...prev, clientName: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                      placeholder="Enter client name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Client Designation</label>
                    <input
                      value={form.clientDesignation}
                      onChange={(e) => setForm(prev => ({ ...prev, clientDesignation: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                      placeholder="e.g., CEO, Director"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Client Company <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.clientCompany}
                      onChange={(e) => setForm(prev => ({ ...prev, clientCompany: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                      placeholder="Enter company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating <span className="text-red-500">*</span> <span className="text-gray-500 font-normal">(0-5)</span>
                    </label>
                    <input
                      required
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={form.rating}
                      onChange={(e) => setForm(prev => ({ ...prev, rating: parseFloat(e.target.value) || 0 }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Review Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Review Content</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Review Text <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={form.review}
                    onChange={(e) => setForm(prev => ({ ...prev, review: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                    placeholder="Enter the client's review/testimonial..."
                  />
                  <p className="mt-2 text-xs text-gray-500">{form.review.length} characters</p>
                </div>
              </div>

              {/* Project Link Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Project Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Link
                    </label>
                    <input
                      type="url"
                      value={form.projectLink}
                      onChange={(e) => setForm(prev => ({ ...prev, projectLink: e.target.value }))}
                      disabled={!form.hasProjectLink}
                      className={`w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all ${!form.hasProjectLink
                        ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                        : 'bg-white'
                        }`}
                      placeholder="/case-study/project-name"
                    />
                  </div>
                  <div className="max-w-md">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Show Project Link?
                    </label>
                    <select
                      value={form.hasProjectLink ? 'yes' : 'no'}
                      onChange={(e) => {
                        const isYes = e.target.value === 'yes';
                        setForm(prev => ({
                          ...prev,
                          hasProjectLink: isYes,
                          ...(isYes ? {} : { projectLink: '' })
                        }));
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all bg-white"
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </select>
                  </div>
                  <p className="text-xs text-gray-500">
                    {form.hasProjectLink
                      ? 'Project link is active and will be displayed'
                      : 'Project link is inactive and will be hidden. Select "Yes" to enable.'}
                  </p>
                </div>
              </div>


              {/* Media Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Media & Images</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Company Logo <span className="text-red-500">*</span>
                    </label>
                    {form.clientCompanyLogo ? (
                      <div className="relative inline-block group">
                        <div className="relative bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                          <Image
                            src={form.clientCompanyLogo}
                            alt="Company logo preview"
                            width={80}
                            height={80}
                            className="h-20 w-auto max-w-full object-contain"
                            unoptimized
                          />
                          <button
                            type="button"
                            onClick={() => setForm(prev => ({ ...prev, clientCompanyLogo: '' }))}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-lg transition-all opacity-0 group-hover:opacity-100"
                            title="Remove logo"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => document.getElementById('company-logo-upload')?.click()}
                          className="mt-3 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                          Change Logo
                        </button>
                        <input
                          id="company-logo-upload"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleCompanyLogoUpload}
                          disabled={uploadingCompanyLogo}
                        />
                      </div>
                    ) : (
                      <div className="relative">
                        {uploadingCompanyLogo ? (
                          <div className="flex flex-col items-center justify-center py-12 border border-gray-200 rounded-lg bg-gray-50">
                            <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
                            <p className="text-sm text-gray-600">Uploading...</p>
                          </div>
                        ) : (
                          <label className="flex items-center justify-center w-full h-32 border border-gray-200 rounded-lg bg-white hover:border-primary hover:bg-primary/5 cursor-pointer transition-all group">
                            <div className="flex flex-col items-center gap-2">
                              <div className="bg-primary/10 rounded-full p-2.5 group-hover:bg-primary/20 transition-colors">
                                <Upload className="h-5 w-5 text-primary" />
                              </div>
                              <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">
                                Upload Logo
                              </span>
                            </div>
                            <input
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={handleCompanyLogoUpload}
                              disabled={uploadingCompanyLogo}
                            />
                          </label>
                        )}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Client Avatar</label>
                    {form.avatar ? (
                      <div className="relative inline-block group">
                        <div className="relative bg-white border border-gray-200 rounded-full p-2 shadow-sm hover:shadow-md transition-shadow">
                          <Image
                            src={form.avatar}
                            alt="Avatar preview"
                            width={96}
                            height={96}
                            className="h-24 w-24 rounded-full object-cover"
                            unoptimized
                          />
                          <button
                            type="button"
                            onClick={() => setForm(prev => ({ ...prev, avatar: '' }))}
                            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-lg transition-all opacity-0 group-hover:opacity-100"
                            title="Remove avatar"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => document.getElementById('avatar-upload')?.click()}
                          className="mt-3 text-sm text-primary hover:text-primary/80 font-medium transition-colors block"
                        >
                          Change Avatar
                        </button>
                        <input
                          id="avatar-upload"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleAvatarUpload}
                          disabled={uploadingAvatar}
                        />
                      </div>
                    ) : (
                      <div className="relative">
                        {uploadingAvatar ? (
                          <div className="flex flex-col items-center justify-center py-12 border border-gray-200 rounded-lg bg-gray-50">
                            <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
                            <p className="text-sm text-gray-600">Uploading...</p>
                          </div>
                        ) : (
                          <label className="flex items-center justify-center w-32 h-32 border border-gray-200 rounded-full bg-white hover:border-primary hover:bg-primary/5 cursor-pointer transition-all group mx-auto">
                            <div className="flex flex-col items-center gap-2">
                              <div className="bg-primary/10 rounded-full p-2.5 group-hover:bg-primary/20 transition-colors">
                                <ImageIcon className="h-5 w-5 text-primary" />
                              </div>
                              <span className="text-xs font-medium text-gray-700 group-hover:text-primary transition-colors">
                                Upload
                              </span>
                            </div>
                            <input
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={handleAvatarUpload}
                              disabled={uploadingAvatar}
                            />
                          </label>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Platform Selection Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Review Platform</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Select Platform (Required)</label>
                  <div className="grid grid-cols-6 gap-3">
                    {platforms.map((platform) => (
                      <button
                        key={platform._id}
                        type="button"
                        onClick={() => setForm(prev => ({
                          ...prev,
                          platformId: prev.platformId === platform._id ? '' : platform._id
                        }))}
                        className={`flex flex-col items-center justify-center p-2 border-2 rounded-lg transition-all ${form.platformId === platform._id
                          ? 'border-primary bg-primary/5 shadow-md'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                          }`}
                      >
                        <div className="w-16 h-10  relative">
                          <Image
                            src={platform.logo}
                            alt={platform.name}
                            width={64}
                            height={40}
                            className="w-full h-full object-contain"
                            unoptimized
                          />
                        </div>
                        <span className={`text-xs font-medium ${form.platformId === platform._id ? 'text-primary' : 'text-gray-600'
                          }`}>
                          {platform.name}
                        </span>
                        {form.platformId === platform._id && (
                          <div className="mt-1 w-2 h-2 rounded-full bg-primary"></div>
                        )}
                      </button>
                    ))}
                  </div>
                  {form.platformId && (
                    <button
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, platformId: '' }))}
                      className="mt-3 text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                    >
                      Clear Platform Selection
                    </button>
                  )}
                  <p className="mt-2 text-xs text-gray-500">Select the platform where this testimonial was given</p>
                </div>
              </div>

              {/* Settings Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {isEditing && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Created On</label>
                      <input
                        value={form.createdAt ? new Date(form.createdAt).toLocaleString() : ''}
                        readOnly
                        className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2.5 text-sm text-gray-600"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={form.isActive ? 'active' : 'inactive'}
                      onChange={(e) => setForm(prev => ({ ...prev, isActive: e.target.value === 'active' }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isFeatured}
                        onChange={(e) => setForm(prev => ({ ...prev, isFeatured: e.target.checked }))}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary focus:ring-2"
                      />
                      <span className="text-sm font-medium text-gray-700">Featured Testimonial</span>
                    </label>
                    <p className="text-xs text-gray-500 mt-1 ml-6">
                      Featured testimonials appear in the hero section on the testimonials page
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Footer */}
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-between">
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-200">
                <X className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
            <div className={`flex justify-end gap-3 ml-auto ${error ? '' : 'w-full'}`}>
              <button
                type="button"
                onClick={() => router.push('/admin/testimonials')}
                className="px-5 py-2.5 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 font-medium transition-all"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed font-medium shadow-md hover:shadow-lg transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Testimonial
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Preview Section */}
        {showPreview && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto">
            {/* Preview Header */}
            <div className="bg-linear-to-r from-primary/10 to-primary/5 border-b border-gray-200 px-6 py-4">
              <div className="flex items-center gap-2 mb-1">
                <Eye className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
              </div>
              <p className="text-sm text-gray-600">See how your testimonial will appear to visitors</p>
            </div>

            <div className="p-6 space-y-6">
              {/* Card Preview */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-1 w-1 rounded-full bg-primary"></div>
                  <h4 className="text-sm font-semibold text-gray-900">Card View</h4>
                  <span className="text-xs text-gray-500">(Grid Display)</span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="w-full">
                    {(() => {
                      const cardData = getCardPreviewData();
                      return (
                        <TestimonialCard
                          description={cardData.description}
                          author={cardData.author}
                          rating={cardData.rating}
                          avatar={cardData.avatar}
                          logo={cardData.logo}
                          {...(cardData.projectHref ? { projectHref: cardData.projectHref } : {})}
                          hasProjectLink={cardData.hasProjectLink}
                          onReadFull={() => setPreviewModalOpen(true)}
                          mounted={true}
                        />
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Modal Preview Button */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-1 w-1 rounded-full bg-primary"></div>
                  <h4 className="text-sm font-semibold text-gray-900">Modal View</h4>
                  <span className="text-xs text-gray-500">(Full Details)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewModalOpen(true)}
                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-700 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Eye className="h-4 w-4" />
                  Click to Preview Modal
                </button>
              </div>

              {/* Preview Info */}
              <div className="bg-linear-to-br from-gray-50 to-white rounded-lg p-5 border border-gray-200 shadow-sm">
                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-primary"></div>
                  Preview Information
                </h4>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs font-medium text-gray-600">Client:</span>
                    <span className="text-xs text-gray-900 font-medium">{form.clientName || 'Not set'}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs font-medium text-gray-600">Company:</span>
                    <span className="text-xs text-gray-900 font-medium">{form.clientCompany || 'Not set'}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs font-medium text-gray-600">Rating:</span>
                    <span className="text-xs text-gray-900 font-medium">{form.rating || 0} / 5</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs font-medium text-gray-600">Review Length:</span>
                    <span className="text-xs text-gray-900 font-medium">{form.review.length} characters</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-xs font-medium text-gray-600">Status:</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${form.isActive
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                      }`}>
                      {form.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <TestimonialModal
        testimonial={getPreviewTestimonial()}
        open={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
      />
    </div>
  )
}

