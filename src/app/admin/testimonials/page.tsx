"use client"
import { EditorAndAbove } from '@/app/components/admin/RBACGuard';
import TestimonialDashboard from '@/app/components/admin/TestimonialDashboard';
import { useEffect, useState } from 'react';

export default function AdminTestimonials() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for testimonial refresh events (from trash restore, etc.)
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('testimonial-refresh', handleRefresh);
    return () => {
      window.removeEventListener('testimonial-refresh', handleRefresh);
    };
  }, []);

  return (
    <EditorAndAbove>
      <div className="space-y-6">
        <TestimonialDashboard refreshKey={refreshKey} />
      </div>
    </EditorAndAbove>
  )
}

