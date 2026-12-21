"use client"
import ThoughtLeadershipDashboard from '@/app/components/admin/ThoughtLeadershipDashboard';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';
import { useState } from 'react';

export default function AdminThoughtLeadership() {
  const [refreshKey] = useState(0);

  return (
    <AuthorAndAbove>
     
        
     

     
        <ThoughtLeadershipDashboard refreshKey={refreshKey} />
     
    </AuthorAndAbove>
  );
}

