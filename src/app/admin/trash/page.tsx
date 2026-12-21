"use client"
import TrashDashboard from '@/app/components/admin/TrashDashboard';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';
import { useEffect, useState } from 'react';

export default function AdminTrash() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for trash refresh events (from restore, delete, etc.)
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('trash-refresh', handleRefresh);
    return () => {
      window.removeEventListener('trash-refresh', handleRefresh);
    };
  }, []);

  return (
    <AuthorAndAbove>
      <div className="space-y-6">
        <TrashDashboard refreshKey={refreshKey} />
      </div>
    </AuthorAndAbove>
  )
}


