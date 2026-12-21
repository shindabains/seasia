import BlogEditor from '@/app/components/admin/BlogEditor';
import React from 'react';

export default function NewBlog() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 rounded-xl overflow-hidden">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-xl text-gray-900 tracking-tight">
              Create <span className="text-blue-600">New Blog</span>
            </h2>
          </div>
          <p className="text-gray-600 text-sm ml-4 mt-1">
            Write and publish your new blog post
          </p>
        </div>
      </div>

      <BlogEditor />
    </div>
  );
}
