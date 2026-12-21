import React from 'react';
import ServiceMetaEditor from '@/app/components/admin/ServiceMetaEditor';

export default function NewServiceMeta() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="!text-3xl font-bold text-gray-900">Create New Service Page Meta</h1>
          <p className="text-gray-500 mt-2">Set up SEO meta information for a new service page</p>
        </div>
       
      </div>
      
      <ServiceMetaEditor />
    </div>
  );
}
