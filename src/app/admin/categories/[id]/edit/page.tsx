"use client"
import CategoryEditor from '@/app/components/admin/CategoryEditor'
import { AdminOnly } from '@/app/components/admin/RBACGuard'
import { use } from 'react'

export default function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params with React.use()
  const resolvedParams = use(params)
  const categoryId = resolvedParams.id

  return (
    <AdminOnly>
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-gray-900">Edit Category</h1>
        <CategoryEditor id={categoryId} />
      </div>
    </AdminOnly>
  )
}


