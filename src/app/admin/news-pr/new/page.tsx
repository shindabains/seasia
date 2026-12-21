"use client"
import NewsPrEditor from '@/app/components/admin/NewsPrEditor';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function NewNewsPrContent() {
  const searchParams = useSearchParams();
  const postType = searchParams.get('postType') || 'News';

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 rounded-xl overflow-hidden">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-xl text-gray-900 tracking-tight">
              Create{' '}
              <span className="text-blue-600">
                {postType === 'Press Release' ? 'New Press Release' : 'New News'}
              </span>
            </h2>
          </div>
          <p className="text-gray-600 text-sm ml-4 mt-1">
            {postType === 'Press Release'
              ? 'Write and publish your new press release'
              : 'Write and publish your new news article'}
          </p>
        </div>
      </div>

      <NewsPrEditor initialPostType={postType as 'News' | 'Press Release'} />
    </div>
  );
}

export default function NewNewsPr() {
  return (
    <Suspense fallback={
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="!text-3xl font-bold text-gray-900">Create New News</h1>
            <p className="text-gray-500 mt-2">Loading...</p>
          </div>
        </div>
      </div>
    }>
      <NewNewsPrContent />
    </Suspense>
  );
}

