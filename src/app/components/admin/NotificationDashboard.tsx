"use client"
import { SearchBar } from '@/app/components/ui/SearchBar';
import { useNotifications } from '@/contexts/NotificationContext';
import * as Tabs from '@radix-ui/react-tabs';
import { Bell, CheckCircle, Filter, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import NotificationList from './NotificationList';
import NotificationStats from './NotificationStats';

interface NotificationFilters {
  search: string;
  status: 'all' | 'unread' | 'read';
  type?: string;
}

interface NotificationDashboardProps {
  refreshKey?: number;
}

export default function NotificationDashboard({ refreshKey }: NotificationDashboardProps) {
  const { notifications: allNotifications, fetchNotifications, loading } = useNotifications();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications, refreshKey]);

  // Calculate counts
  const totalCount = allNotifications.length;
  const unreadCount = allNotifications.filter(n => !n.isRead).length;
  const readCount = allNotifications.filter(n => n.isRead).length;

  // Create filters for each tab
  const allFilters: NotificationFilters = {
    search: searchTerm,
    status: 'all',
    type: typeFilter
  };
  const unreadFilters: NotificationFilters = {
    search: searchTerm,
    status: 'unread',
    type: typeFilter
  };
  const readFilters: NotificationFilters = {
    search: searchTerm,
    status: 'read',
    type: typeFilter
  };

  return (
    <div className="space-y-6">
      {/* Statistics Section */}
      <NotificationStats />

      {/* Content Sections with Tabs */}
      <Tabs.Root defaultValue="all" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header with Search and Filters */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1 max-w-md">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search notifications by title or message..."
              />
            </div>
            <div className="flex items-center gap-4">
              {/* Type Filter */}
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                >
                  <option value="all">All Types</option>
                  <option value="blog-scheduled">Blog Scheduled</option>
                  <option value="blog-published">Blog Published</option>
                  <option value="blog-draft">Blog Draft</option>
                  <option value="system">System</option>
                  <option value="user-activity">User Activity</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
          <Tabs.List
            className="flex gap-1 px-4 pt-4 pb-0 overflow-x-auto custom-scrollbar"
            aria-label="Notification tables"
          >
            <Tabs.Trigger
              value="all"
              className="group relative flex items-center gap-2.5 px-5 py-3.5 text-sm font-semibold rounded-t-lg transition-all duration-200 ease-in-out
                text-gray-600 hover:text-gray-900 hover:bg-white
                data-[state=active]:text-primary data-[state=active]:bg-white data-[state=active]:shadow-sm
                border-b-2 border-transparent data-[state=active]:border-primary
                min-w-fit whitespace-nowrap"
            >
              <Bell className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              <span>All Notifications</span>
              {!loading && (
                <span className="ml-1 px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 group-hover:bg-gray-200 data-[state=active]:bg-primary/10 data-[state=active]:text-primary transition-colors">
                  {totalCount}
                </span>
              )}
            </Tabs.Trigger>

            <Tabs.Trigger
              value="unread"
              className="group relative flex items-center gap-2.5 px-5 py-3.5 text-sm font-semibold rounded-t-lg transition-all duration-200 ease-in-out
                text-gray-600 hover:text-gray-900 hover:bg-white
                data-[state=active]:text-primary data-[state=active]:bg-white data-[state=active]:shadow-sm
                border-b-2 border-transparent data-[state=active]:border-primary
                min-w-fit whitespace-nowrap"
            >
              <Mail className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              <span>Unread</span>
              {!loading && (
                <span className="ml-1 px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 group-hover:bg-gray-200 data-[state=active]:bg-primary/10 data-[state=active]:text-primary transition-colors">
                  {unreadCount}
                </span>
              )}
            </Tabs.Trigger>

            <Tabs.Trigger
              value="read"
              className="group relative flex items-center gap-2.5 px-5 py-3.5 text-sm font-semibold rounded-t-lg transition-all duration-200 ease-in-out
                text-gray-600 hover:text-gray-900 hover:bg-white
                data-[state=active]:text-primary data-[state=active]:bg-white data-[state=active]:shadow-sm
                border-b-2 border-transparent data-[state=active]:border-primary
                min-w-fit whitespace-nowrap"
            >
              <CheckCircle className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              <span>Read</span>
              {!loading && (
                <span className="ml-1 px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 group-hover:bg-gray-200 data-[state=active]:bg-primary/10 data-[state=active]:text-primary transition-colors">
                  {readCount}
                </span>
              )}
            </Tabs.Trigger>
          </Tabs.List>
        </div>

        <div className="p-6 bg-white">
          <Tabs.Content
            value="all"
            className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
          >
            <NotificationList filters={allFilters} />
          </Tabs.Content>

          <Tabs.Content
            value="unread"
            className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
          >
            <NotificationList filters={unreadFilters} />
          </Tabs.Content>

          <Tabs.Content
            value="read"
            className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
          >
            <NotificationList filters={readFilters} />
          </Tabs.Content>
        </div>
      </Tabs.Root>
    </div>
  );
}


