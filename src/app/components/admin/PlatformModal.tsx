"use client"
import { Platform } from '@/lib/db/models'
import { Loader2, Save, Upload, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface PlatformModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  editingPlatform?: Platform | null
}

export default function PlatformModal({
  isOpen,
  onClose,
  onSuccess,
  editingPlatform
}: PlatformModalProps) {
  const isEditing = Boolean(editingPlatform?._id)

  const [form, setForm] = useState({
    name: '',
    logo: '',
    description: '',
    isActive: true,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadingLogo, setUploadingLogo] = useState(false)

  useEffect(() => {
    if (isOpen) {
      if (editingPlatform) {
        setForm({
          name: editingPlatform.name || '',
          logo: editingPlatform.logo || '',
          description: editingPlatform.description || '',
          isActive: editingPlatform.isActive ?? true,
        })
      } else {
        setForm({
          name: '',
          logo: '',
          description: '',
          isActive: true,
        })
      }
      setError(null)
    }
  }, [isOpen, editingPlatform])

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml']
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only JPEG, PNG, GIF, WebP, and SVG images are allowed.')
      return
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 5MB.')
      return
    }

    setError(null)
    setUploadingLogo(true)

    try {
      const formDataUpload = new FormData()
      formDataUpload.append('file', file)

      const response = await fetch('/api/upload/platforms', {
        method: 'POST',
        body: formDataUpload,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to upload logo')
      }

      const result = await response.json()

      setForm(prev => ({ ...prev, logo: result.fileUrl }))

      // Clear the input
      if (e.target) {
        e.target.value = ''
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload logo')
    } finally {
      setUploadingLogo(false)
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!form.name || !form.logo) {
        setError('Platform name and logo are required')
        setLoading(false)
        return
      }

      const method = isEditing ? 'PUT' : 'POST'
      const url = isEditing
        ? `/api/admin/platforms/${editingPlatform!._id}`
        : '/api/admin/platforms'

      const payload = {
        name: form.name.trim(),
        logo: form.logo,
        description: form.description.trim(),
        isActive: form.isActive,
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || `Failed to ${isEditing ? 'update' : 'create'} platform`)
      }

      onSuccess()
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : `Failed to ${isEditing ? 'update' : 'create'} platform`)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={`relative z-[100000] w-[92%] max-w-2xl bg-white shadow-xl rounded-lg overflow-hidden transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'
          }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {isEditing ? 'Edit Platform' : 'Add New Platform'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isEditing ? 'Update platform information' : 'Create a new testimonial platform'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="p-6">
          <div className="space-y-6">
            {/* Platform Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Platform Name <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                placeholder="e.g., Upwork, Fiverr, Clutch"
              />
            </div>

            {/* Platform Logo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Platform Logo <span className="text-red-500">*</span>
              </label>
              {form.logo ? (
                <div className="relative inline-block group">
                  <div className="relative bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                    <Image
                      src={form.logo}
                      alt="Platform logo preview"
                      width={80}
                      height={80}
                      className="h-20 w-auto max-w-full object-contain"
                      unoptimized
                    />
                    <button
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, logo: '' }))}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-lg transition-all opacity-0 group-hover:opacity-100"
                      title="Remove logo"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => document.getElementById('logo-upload')?.click()}
                    className="mt-3 text-sm text-primary hover:text-primary/80 font-medium transition-colors block"
                  >
                    Change Logo
                  </button>
                  <input
                    id="logo-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={uploadingLogo}
                  />
                </div>
              ) : (
                <div className="relative">
                  {uploadingLogo ? (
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
                        <span className="text-xs text-gray-500">PNG, JPG, SVG up to 5MB</span>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        disabled={uploadingLogo}
                      />
                    </label>
                  )}
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                placeholder="Optional: Add a description about this platform..."
              />
              <p className="mt-1.5 text-xs text-gray-500">{form.description.length} characters</p>
            </div>

            {/* Status */}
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

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                <X className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 font-medium transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed font-medium shadow-md hover:shadow-lg transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isEditing ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {isEditing ? 'Update Platform' : 'Create Platform'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

