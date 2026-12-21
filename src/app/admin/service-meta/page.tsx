"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import ServiceMetaDashboard from '@/app/components/admin/ServiceMetaDashboard';
import { useState } from 'react';

export default function AdminServiceMeta() {
  const [refreshKey] = useState(0);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <ServiceMetaDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  );
}
