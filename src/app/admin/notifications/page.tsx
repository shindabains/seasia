"use client"
import NotificationDashboard from '@/app/components/admin/NotificationDashboard';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';
import { useState } from 'react';

export default function NotificationsPage() {
  const [refreshKey] = useState(0);

  return (
    <AuthorAndAbove>
      <div className="space-y-6">
        

        <NotificationDashboard refreshKey={refreshKey} />
      </div>
    </AuthorAndAbove>
  );
}
