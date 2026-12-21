"use client"
import * as Tabs from '@radix-ui/react-tabs';
import { Badge, Box, Text } from '@radix-ui/themes';
import { FileText, Plus, RefreshCw, Shield, UserCheck, User as UserIcon, Users } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import AuthorPersonalInfoList from './AuthorPersonalInfoList';
import UserList, { type User, type UserFilters } from './UserList';

interface GroupedUsers {
  Admin: User[];
  Editor: User[];
  Author: User[];
}

interface UserDashboardProps {
  refreshKey?: number;
  onEditUser?: (user: User) => void;
  onDeleteUser?: (user: User) => void;
  onRefresh?: () => void;
  onAddUser?: () => void;
}

export default function UserDashboard({ refreshKey, onEditUser, onDeleteUser, onRefresh, onAddUser }: UserDashboardProps) {
  const [grouped, setGrouped] = useState<GroupedUsers | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [mainTab, setMainTab] = useState<'manage-users' | 'manage-authors'>('manage-users');
  const [userRoleTab, setUserRoleTab] = useState<'admin' | 'editor' | 'author'>('admin');
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statusStats, setStatusStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    admin: 0,
    editor: 0,
    author: 0
  });
  const [authorStatsLoading, setAuthorStatsLoading] = useState(true);
  const [authorStatsError, setAuthorStatsError] = useState<string | null>(null);
  const [authorStats, setAuthorStats] = useState({
    totalAuthors: 0,
    authorsWithPersonalData: 0,
    authorsWithoutPersonalData: 0,
    activeAuthors: 0,
    inactiveAuthors: 0
  });

  const fetchGroupedUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/users?limit=100');
      if (!res.ok) throw new Error('Failed to load users');
      const data = await res.json();

      // Group users by role
      const groups: GroupedUsers = {
        Admin: [],
        Editor: [],
        Author: []
      };

      data.users.forEach((user: User) => {
        if (groups[user.role as keyof GroupedUsers]) {
          groups[user.role as keyof GroupedUsers].push(user);
        }
      });

      setGrouped(groups);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStatusCounts = useCallback(async () => {
    try {
      setStatsError(null);
      setStatsLoading(true);

      const response = await fetch('/api/admin/users/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch user stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch user stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        const parsed = Number(rawValue);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      setStatusStats({
        total: getValue('totalUsers'),
        active: getValue('activeUsers'),
        inactive: getValue('inactiveUsers'),
        admin: getValue('adminUsers'),
        editor: getValue('editorUsers'),
        author: getValue('authorUsers')
      });
    } catch (err) {
      console.error('Failed to fetch user stats', err);
      setStatsError('Unable to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchAuthorStats = useCallback(async () => {
    try {
      setAuthorStatsError(null);
      setAuthorStatsLoading(true);

      const response = await fetch('/api/admin/authors/personal-data/stats');
      if (!response.ok) {
        throw new Error('Failed to fetch author stats');
      }

      const data = await response.json();
      if (!data?.success || !data?.stats) {
        throw new Error(data?.error || 'Failed to fetch author stats');
      }

      const getValue = (key: string) => {
        const rawValue = data.stats?.[key]?.value;
        const parsed = Number(rawValue);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      setAuthorStats({
        totalAuthors: getValue('totalAuthors'),
        authorsWithPersonalData: getValue('authorsWithPersonalData'),
        authorsWithoutPersonalData: getValue('authorsWithoutPersonalData'),
        activeAuthors: getValue('activeAuthors'),
        inactiveAuthors: getValue('inactiveAuthors')
      });
    } catch (err) {
      console.error('Failed to fetch author stats', err);
      setAuthorStatsError('Unable to load stats');
    } finally {
      setAuthorStatsLoading(false);
    }
  }, []);

  // Refresh function that can be called from child components
  const refresh = useCallback(() => {
    setInternalRefreshKey(prev => prev + 1);
    fetchGroupedUsers();
    fetchStatusCounts();
    fetchAuthorStats();
    if (onRefresh) {
      onRefresh();
    }
  }, [fetchGroupedUsers, fetchStatusCounts, fetchAuthorStats, onRefresh]);

  useEffect(() => {
    fetchGroupedUsers();
  }, [fetchGroupedUsers, refreshKey, internalRefreshKey]);

  useEffect(() => {
    fetchStatusCounts();
  }, [fetchStatusCounts, refreshKey, internalRefreshKey]);

  useEffect(() => {
    if (mainTab === 'manage-authors') {
      fetchAuthorStats();
    }
  }, [fetchAuthorStats, mainTab, refreshKey, internalRefreshKey]);

  // Listen for user refresh events (from delete, create, etc.)
  useEffect(() => {
    const handleRefresh = () => {
      // Small delay to ensure database is updated
      setTimeout(() => {
        fetchGroupedUsers();
        fetchStatusCounts();
        fetchAuthorStats();
      }, 100);
    };

    window.addEventListener('user-refresh', handleRefresh);
    return () => {
      window.removeEventListener('user-refresh', handleRefresh);
    };
  }, [fetchGroupedUsers, fetchStatusCounts, fetchAuthorStats]);

  if (error) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Users className="h-6 w-6 text-red-600" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            Error Loading Users
          </Text>
          <Text size="2" className="text-red-600 mb-4">{error}</Text>
          <button
            onClick={() => fetchGroupedUsers()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </Box>
    );
  }

  const getItemCount = (key: keyof GroupedUsers): number => {
    if (!grouped) return 0;
    return grouped[key]?.length || 0;
  };

  // Create filters for each tab
  const adminFilters: UserFilters = { search: '', status: 'All', role: 'Admin' };
  const editorFilters: UserFilters = { search: '', status: 'All', role: 'Editor' };
  const authorFilters: UserFilters = { search: '', status: 'All', role: 'Author' };

  const userStatCards = [
    {
      key: 'total',
      label: 'Total Users',
      value: statusStats.total,
      icon: Users,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'active',
      label: 'Active Users',
      value: statusStats.active,
      icon: UserCheck,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'inactive',
      label: 'Inactive Users',
      value: statusStats.inactive,
      icon: UserIcon,
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-600',
      borderColor: 'bg-gray-500',
      showLoader: true
    },
    {
      key: 'admin',
      label: 'Admins',
      value: statusStats.admin,
      icon: Shield,
      iconBg: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'bg-red-500',
      showLoader: true
    },
    {
      key: 'editor',
      label: 'Editors',
      value: statusStats.editor,
      icon: UserIcon,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'author',
      label: 'Authors',
      value: statusStats.author,
      icon: UserCheck,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'bg-indigo-500',
      showLoader: true
    }
  ];

  const authorStatCards = [
    {
      key: 'totalAuthors',
      label: 'Total Authors',
      value: authorStats.totalAuthors,
      icon: UserCheck,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'bg-blue-500',
      showLoader: true
    },
    {
      key: 'withPersonalData',
      label: 'With Personal Info',
      value: authorStats.authorsWithPersonalData,
      icon: FileText,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'bg-green-500',
      showLoader: true
    },
    {
      key: 'withoutPersonalData',
      label: 'Without Personal Info',
      value: authorStats.authorsWithoutPersonalData,
      icon: UserIcon,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'bg-orange-500',
      showLoader: true
    },
    {
      key: 'activeAuthors',
      label: 'Active Authors',
      value: authorStats.activeAuthors,
      icon: UserCheck,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'bg-purple-500',
      showLoader: true
    },
    {
      key: 'inactiveAuthors',
      label: 'Inactive Authors',
      value: authorStats.inactiveAuthors,
      icon: UserIcon,
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-600',
      borderColor: 'bg-gray-500',
      showLoader: true
    }
  ];

  const totalUsers = grouped
    ? (grouped.Admin?.length || 0) + (grouped.Editor?.length || 0) + (grouped.Author?.length || 0)
    : 0;

  return (
    <Box className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
      {/* Main Tabs */}
      <Tabs.Root value={mainTab} onValueChange={(value) => setMainTab(value as typeof mainTab)} className="w-full">
        {/* Header + Stats */}
        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100">
          <div className="px-6 py-6 space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex-1 min-w-[240px]">
                <div className="flex items-center gap-3">
                  <div className="h-1 w-1 rounded-full bg-blue-500 animate-pulse" />
                  <h2 className="text-xl text-gray-900 tracking-tight">
                    Users <span className="text-blue-600">Management</span>
                  </h2>
                </div>
                <p className="text-gray-600 text-sm ml-4">
                  {mainTab === 'manage-users'
                    ? 'Organize and manage your users by role from a single place.'
                    : 'Manage author personal information and profiles.'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="soft" color="gray" className="!px-4 !py-3 !rounded-md">
                  {mainTab === 'manage-users'
                    ? `Total Users: ${totalUsers.toLocaleString()}`
                    : `Total Authors: ${authorStats.totalAuthors.toLocaleString()}`}
                </Badge>
                {onAddUser && mainTab === 'manage-users' && (
                  <button
                    onClick={onAddUser}
                    className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow cursor-pointer"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Plus className="h-3.5 w-3.5" />
                    </div>
                    <span>Add User</span>
                  </button>
                )}
              </div>
            </div>

            {/* Main Tab Switcher */}
            <div className="flex items-center gap-2 border-b border-gray-200 pb-4">
              <Tabs.List className="inline-flex items-center gap-2">
                <Tabs.Trigger
                  value="manage-users"
                  type="button"
                  className={`group inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                    ${mainTab === 'manage-users'
                      ? 'border-blue-300 bg-blue-100 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  <Users className="h-4 w-4" />
                  <span>Manage Users</span>
                </Tabs.Trigger>
                <Tabs.Trigger
                  value="manage-authors"
                  type="button"
                  className={`group inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                    ${mainTab === 'manage-authors'
                      ? 'border-blue-300 bg-blue-100 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  <FileText className="h-4 w-4" />
                  <span>Manage Authors</span>
                </Tabs.Trigger>
              </Tabs.List>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {(mainTab === 'manage-users' ? userStatCards : authorStatCards).map((card) => {
                const Icon = card.icon;
                const isLoading = mainTab === 'manage-users' ? statsLoading : authorStatsLoading;
                const hasError = mainTab === 'manage-users' ? statsError : authorStatsError;
                const displayValue = card.showLoader === false
                  ? card.value.toLocaleString()
                  : isLoading
                    ? '--'
                    : card.value.toLocaleString();

                return (
                  <div
                    key={card.key}
                    className="group rounded-md border border-gray-200 p-4 hover:shadow-lg hover:border-gray-300 transition-all duration-300 relative overflow-hidden"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                    }}
                  >
                    {/* Left border - 2/3 height, centered */}
                    <div
                      className={`absolute left-0 top-1/2 -translate-y-1/2 ${card.borderColor}`}
                      style={{
                        width: '2px',
                        height: '66.67%',
                        borderRadius: '0 2px 2px 0',
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{card.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{displayValue}</p>
                      </div>
                      <div className={`flex h-8 w-8 items-center justify-center rounded-sm ${card.iconBg} ${card.iconColor} shadow-sm transition-colors group-hover:scale-105 border border-gray-200 p-1`}>
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    {hasError && (
                      <p className="text-[11px] text-red-500 mt-2">Stats unavailable</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Manage Users Tab Content */}
        <Tabs.Content value="manage-users" className="w-full">
          <div className="p-6 bg-white">
            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
              {/* User Role Tabs */}
              <Tabs.Root value={userRoleTab} onValueChange={(value) => setUserRoleTab(value as typeof userRoleTab)} className="w-full">
                <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
                  <Tabs.List
                    className="inline-flex items-center gap-2"
                    aria-label="User roles"
                  >
                    <Tabs.Trigger
                      value="admin"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${userRoleTab === 'admin' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${userRoleTab === 'admin' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <Shield className="h-3.5 w-3.5" />
                      </div>
                      <span>Admins</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${userRoleTab === 'admin' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('Admin')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="editor"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${userRoleTab === 'editor' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${userRoleTab === 'editor' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <UserIcon className="h-3.5 w-3.5" />
                      </div>
                      <span>Editors</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${userRoleTab === 'editor' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('Editor')}
                        </span>
                      )}
                    </Tabs.Trigger>

                    <Tabs.Trigger
                      value="author"
                      type="button"
                      className={`group inline-flex items-center gap-2 rounded-md border border-blue-200 px-2 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow min-w-fit whitespace-nowrap cursor-pointer
                        ${userRoleTab === 'author' ? 'border-blue-300 bg-blue-100' : 'bg-white'}`}
                    >
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full text-blue-600 transition-colors
                        ${userRoleTab === 'author' ? 'bg-blue-200' : 'bg-blue-50'}`}>
                        <UserCheck className="h-3.5 w-3.5" />
                      </div>
                      <span>Authors</span>
                      {!loading && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs font-medium rounded-full transition-colors
                          ${userRoleTab === 'author' ? 'bg-blue-200 text-blue-800' : 'bg-blue-100 text-blue-700'}`}>
                          {getItemCount('Author')}
                        </span>
                      )}
                    </Tabs.Trigger>
                  </Tabs.List>
                </div>

                {/* User Role Tab Content */}
                <div className="px-5 py-5">
                  <Tabs.Content
                    value="admin"
                    className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <UserList
                      filters={adminFilters}
                      onRefresh={refresh}
                      {...(onEditUser && { onEditUser })}
                      {...(onDeleteUser && { onDeleteUser })}
                    />
                  </Tabs.Content>

                  <Tabs.Content
                    value="editor"
                    className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <UserList
                      filters={editorFilters}
                      onRefresh={refresh}
                      {...(onEditUser && { onEditUser })}
                      {...(onDeleteUser && { onDeleteUser })}
                    />
                  </Tabs.Content>

                  <Tabs.Content
                    value="author"
                    className="data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <UserList
                      filters={authorFilters}
                      onRefresh={refresh}
                      {...(onEditUser && { onEditUser })}
                      {...(onDeleteUser && { onDeleteUser })}
                    />
                  </Tabs.Content>
                </div>
              </Tabs.Root>
            </div>
          </div>
        </Tabs.Content>

        {/* Manage Authors Tab Content */}
        <Tabs.Content value="manage-authors" className="w-full">
          <div className="p-6 bg-white">
            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-5">
                <AuthorPersonalInfoList onRefresh={refresh} />
              </div>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  );
}
