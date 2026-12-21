"use client"
import TaskManagement from '@/app/components/admin/TaskManagement';
import { AuthorAndAbove } from '@/app/components/admin/RBACGuard';

export default function TaskManagementPage() {
  return (
    <AuthorAndAbove>
      <TaskManagement />
    </AuthorAndAbove>
  );
}




































