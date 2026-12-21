"use client"
import { Filter, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export interface CategoryFilters {
  search: string
  status: 'all' | 'active' | 'inactive'
  type: 'all' | 'news' | 'blogs' | 'thought & leadership'
}

export default function CategoryFilters({ onChange, onClear }: {
  onChange: (filters: CategoryFilters) => void
  onClear: () => void
}) {
  const [filters, setFilters] = useState<CategoryFilters>({ search: '', status: 'all', type: 'all' })

  // keep latest onChange without adding it to deps
  const onChangeRef = useRef(onChange)
  useEffect(() => { onChangeRef.current = onChange }, [onChange])
  useEffect(() => { onChangeRef.current(filters) }, [filters])

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            placeholder="Search categories..."
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as CategoryFilters['status'] }))}
              className="pl-9 pr-8 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary focus:border-primary"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="relative">
            <select
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value as CategoryFilters['type'] }))}
              className="pl-3 pr-8 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary focus:border-primary"
            >
              <option value="all">All Types</option>
              <option value="news">News</option>
              <option value="blogs">Blogs</option>
              <option value="thought & leadership">Thought & Leadership</option>
            </select>
          </div>
          <button
            onClick={() => { setFilters({ search: '', status: 'all', type: 'all' }); onClear(); }}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm border rounded-md hover:bg-gray-50"
          >
            <X className="h-4 w-4" /> Clear
          </button>
        </div>
      </div>
    </div>
  )
}


