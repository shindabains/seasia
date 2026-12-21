"use client"
import { EditorAndAbove } from '@/app/components/admin/RBACGuard'
import TestimonialEditor from '@/app/components/admin/TestimonialEditor'
import { use } from 'react'

export default function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params with React.use()
  const resolvedParams = use(params)
  const testimonialId = resolvedParams.id

  return (
    <EditorAndAbove>
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-gray-900">Edit Testimonial</h1>
        <TestimonialEditor id={testimonialId} />
      </div>
    </EditorAndAbove>
  )
}

