"use client"
import AuditLogsDashboard from '@/app/components/admin/AuditLogsDashboard';
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import { useEffect, useState } from 'react';

export default function AuditLogsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for audit logs refresh events
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('audit-logs-refresh', handleRefresh);
    return () => {
      window.removeEventListener('audit-logs-refresh', handleRefresh);
    };
  }, []);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <AuditLogsDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  );
}
