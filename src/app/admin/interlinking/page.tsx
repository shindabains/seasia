"use client";

import { AdminOnly } from '@/app/components/admin/RBACGuard';
import InterlinkingDashboard from '@/app/components/admin/InterlinkingDashboard';
import { useState } from 'react';

export default function AdminInterlinking() {
  const [refreshKey] = useState(0);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <InterlinkingDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  );
}





























