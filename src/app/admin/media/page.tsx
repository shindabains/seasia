"use client"
import MediaDashboard from '@/app/components/admin/MediaDashboard';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';
import { useEffect, useState } from 'react';

export default function AdminMedia() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for media update events
  useEffect(() => {
    const handleMediaUpdate = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('mediaUpdated', handleMediaUpdate);
    return () => {
      window.removeEventListener('mediaUpdated', handleMediaUpdate);
    };
  }, []);

  return (
    <AuthorAndAbove>
      <div className="space-y-6">
        <MediaDashboard refreshKey={refreshKey} />
      </div>
    </AuthorAndAbove>
  );
}
