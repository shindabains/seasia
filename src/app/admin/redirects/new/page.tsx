"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard'
import RedirectEditor from '@/app/components/admin/RedirectEditor'

export default function NewRedirectPage() {
  return (
    <AdminOnly>
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-gray-900">Add Redirection</h1>
        <RedirectEditor />
      </div>
    </AdminOnly>
  )
}


