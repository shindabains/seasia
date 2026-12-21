"use client"
import { Loader2, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function CategoryEditor({ id }: { id?: string }) {
  const router = useRouter()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({
    name: '',
    description: '',
    type: '' as 'news' | 'blogs' | 'thought & leadership' | '',
    isActive: true,
    createdAt: '' as string | Date,
  })
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(isEditing)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isEditing) return
    const run = async () => {
      try {
        const res = await fetch(`/api/admin/categories/${id}`)
        const data = await res.json()
        if (res.ok) {
          setForm({
            name: data.category.name,
            description: data.category.description || '',
            type: data.category.type || '',
            isActive: Boolean(data.category.isActive),
            createdAt: data.category.createdAt,
          })
        } else {
          setError(data.error || 'Failed to load category')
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
      const url = isEditing ? `/api/admin/categories/${id}` : '/api/admin/categories'
      const { name, description, type, isActive } = form
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, description, type: type || undefined, isActive }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save category')

      // Trigger refresh events for stats and lists
      window.dispatchEvent(new CustomEvent('category-refresh'));

      router.push('/admin/categories')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save category')
    } finally {
      setLoading(false)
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
    <form onSubmit={onSubmit} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          />
        </div>
        {isEditing && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Created On</label>
            <input
              value={form.createdAt ? new Date(form.createdAt).toLocaleString() : ''}
              readOnly
              className="w-full border border-gray-300 bg-gray-50 rounded-md px-3 py-2 text-sm"
            />
          </div>
        )}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value as 'news' | 'blogs' | 'thought & leadership' | '' }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          >
            <option value="">Select Type</option>
            <option value="news">News</option>
            <option value="blogs">Blogs</option>
            <option value="thought & leadership">Thought & Leadership</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={form.isActive ? 'active' : 'inactive'}
            onChange={(e) => setForm(prev => ({ ...prev, isActive: e.target.value === 'active' }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={() => router.push('/admin/categories')} className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button disabled={loading} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white hover:opacity-90 disabled:opacity-60">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Category
        </button>
      </div>
    </form>
  )
}


