"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import RedirectDashboard from '@/app/components/admin/RedirectDashboard';
import { useState } from 'react';

export default function AdminRedirects() {
  const [refreshKey] = useState(0);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <RedirectDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  );
}


