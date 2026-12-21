"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import PostOwnershipManagementTab from '@/app/components/admin/PostOwnershipManagementTab';

export default function PostOwnershipManagementPage() {
  return (
    <AdminOnly>
      <div className="space-y-6">
        <PostOwnershipManagementTab />
      </div>
    </AdminOnly>
  );
}


