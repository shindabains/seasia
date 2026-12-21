"use client"
import CategoryEditor from '@/app/components/admin/CategoryEditor'
import { AdminOnly } from '@/app/components/admin/RBACGuard'

export default function NewCategoryPage() {
  return (
    <AdminOnly>
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-gray-900">Add New Category</h1>
        <CategoryEditor />
      </div>
    </AdminOnly>
  )
}


