import BlogEditor from '@/app/components/admin/BlogEditor';
import React, { use } from 'react';

interface EditBlogPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditBlog({ params }: EditBlogPageProps) {
  // Unwrap params with React.use()
  const resolvedParams = use(params);
  const blogId = resolvedParams.id;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 rounded-xl overflow-hidden">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-xl text-gray-900 tracking-tight">
              Edit <span className="text-blue-600">Blog</span>
            </h2>
          </div>
          <p className="text-gray-600 text-sm ml-4 mt-1">
            Update your blog post
          </p>
        </div>
      </div>

      <BlogEditor blogId={blogId} />
    </div>
  );
}