"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard'
import RedirectEditor from '@/app/components/admin/RedirectEditor'
import { use } from 'react'

export default function EditRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params with React.use()
  const resolvedParams = use(params)
  const redirectId = resolvedParams.id

  return (
    <AdminOnly>
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-gray-900">Edit Redirection</h1>
        <RedirectEditor id={redirectId} />
      </div>
    </AdminOnly>
  )
}


