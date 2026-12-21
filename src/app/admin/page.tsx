"use client"
import DashboardStats from '../components/admin/DashboardStats';
import { AuthorAndAbove } from '../components/admin/RBACGuard';
import RecentActivity from '../components/admin/RecentActivity';

export default function AdminDashboard() {

  return (
    <div className="space-y-6">
      {/* Welcome & Dashboard Statistics - Merged */}
      <AuthorAndAbove>
        <DashboardStats />
      </AuthorAndAbove>

      {/* Recent Activity - All roles (shows only own activities for Editor/Author) */}
      <AuthorAndAbove>
        <RecentActivity />
      </AuthorAndAbove>
    </div>
  );
}





