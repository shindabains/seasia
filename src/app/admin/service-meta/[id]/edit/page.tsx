import React, { use } from 'react';
import ServiceMetaEditor from '@/app/components/admin/ServiceMetaEditor';

export default function EditServiceMeta({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params with React.use()
  const resolvedParams = use(params);
  const serviceId = resolvedParams.id;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="!text-3xl font-bold text-gray-900">Edit Service Page Meta</h1>
          <p className="text-gray-500 mt-2">Update SEO meta information for this service page</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
            Preview
          </button>
          <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
            Update Draft
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
            Update
          </button>
        </div>
      </div>

      <ServiceMetaEditor serviceId={serviceId} />
    </div>
  );
}
