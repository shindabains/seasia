import NewsPrEditor from '@/app/components/admin/NewsPrEditor';
import { use } from 'react';

interface EditNewsPrPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditNewsPr({ params }: EditNewsPrPageProps) {
  // Unwrap params with React.use()
  const resolvedParams = use(params);
  const newsPrId = resolvedParams.id;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 rounded-xl overflow-hidden">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-xl text-gray-900 tracking-tight">
              Edit <span className="text-blue-600">News &amp; PR</span>
            </h2>
          </div>
          <p className="text-gray-600 text-sm ml-4 mt-1">
            Update your news &amp; PR post
          </p>
        </div>
      </div>

      <NewsPrEditor newsPrId={newsPrId} />
    </div>
  );
}

