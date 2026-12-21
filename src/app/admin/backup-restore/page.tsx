"use client"
import BackupRestoreDashboard from '@/app/components/admin/BackupRestoreDashboard';
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import { useEffect, useState } from 'react';

export default function BackupRestorePage() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for backup-restore refresh events
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('backup-restore-refresh', handleRefresh);
    return () => {
      window.removeEventListener('backup-restore-refresh', handleRefresh);
    };
  }, []);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <BackupRestoreDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  );
}
