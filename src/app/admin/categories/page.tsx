"use client"
import CategoryDashboard from '@/app/components/admin/CategoryDashboard';
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import { useEffect, useState } from 'react';

export default function AdminCategories() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for category refresh events (from trash restore, etc.)
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('category-refresh', handleRefresh);
    return () => {
      window.removeEventListener('category-refresh', handleRefresh);
    };
  }, []);

  return (
    <AdminOnly>
      <div className="space-y-6">
        <CategoryDashboard refreshKey={refreshKey} />
      </div>
    </AdminOnly>
  )
}


