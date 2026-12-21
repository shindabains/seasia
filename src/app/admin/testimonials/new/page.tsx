"use client"
import { EditorAndAbove } from '@/app/components/admin/RBACGuard'
import TestimonialEditor from '@/app/components/admin/TestimonialEditor'

export default function NewTestimonialPage() {
  return (
    <EditorAndAbove>
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-gray-900">Add New Testimonial</h1>
        <TestimonialEditor />
      </div>
    </EditorAndAbove>
  )
}

