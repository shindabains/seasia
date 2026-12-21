"use client";
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import ServicePagesManagementDashboard from '@/app/components/admin/ServicePagesManagementDashboard';
import { useState } from 'react';

export default function AdminPagesManagement() {
  const [refreshKey] = useState(0);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <ServicePagesManagementDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  );
}


