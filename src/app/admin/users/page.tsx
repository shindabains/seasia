"use client"
import { AdminOnly } from '@/app/components/admin/RBACGuard';
import UserCreateModal from '@/app/components/admin/UserCreateModal';
import UserDashboard from '@/app/components/admin/UserDashboard';
import UserDeleteModal from '@/app/components/admin/UserDeleteModal';
import { User } from '@/app/components/admin/UserList';
import { FetchError, fetchJson } from '@/lib/utils/fetchJson';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';

function getErrorMessageFromUnknown(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Record<string, unknown>;
  const error = record.error;
  const message = record.message;
  if (typeof error === 'string' && error) return error;
  if (typeof message === 'string' && message) return message;
  return undefined;
}

export default function AdminUsers() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const { data: session } = useSession();

  // Listen for user refresh events (from delete, etc.)
  useEffect(() => {
    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('user-refresh', handleRefresh);
    return () => {
      window.removeEventListener('user-refresh', handleRefresh);
    };
  }, []);

  const handleUserCreated = async () => {
    setRefreshKey(prev => prev + 1);
    setEditingUser(null);
    setIsCreateModalOpen(false);
    // Dispatch event for cross-page refresh
    window.dispatchEvent(new CustomEvent('user-refresh'));
  };

  const handleEditUser = (user: User) => {
    if (!user || !user.id) {
      console.error('Invalid user provided to handleEditUser:', user);
      return;
    }
    setEditingUser(user);
    setIsCreateModalOpen(true);
  };

  const handleDeleteUser = async (userId: string): Promise<void> => {
    if (!userId || typeof userId !== 'string') {
      throw new Error('Invalid user ID provided');
    }

    try {
      const data = await fetchJson<{ success?: boolean; error?: string }>(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        timeoutMs: 8000
      });

      if (data.success === false) {
        throw new Error(data.error || 'Failed to delete user');
      }

      setRefreshKey(prev => prev + 1);
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
      // Dispatch event for cross-page refresh
      window.dispatchEvent(new CustomEvent('user-refresh'));
      // Small delay to ensure database is updated before refresh
      setTimeout(() => {
        setRefreshKey(prev => prev + 1);
      }, 100);
    } catch (err) {
      console.error('Error deleting user:', err);
      let errorMessage = 'Failed to delete user';
      if (err instanceof FetchError) {
        if (err.status === 408 || (err.message || '').toLowerCase().includes('timeout')) {
          errorMessage = 'Request timed out. Please try again.';
        } else if (err.status === 404) {
          errorMessage = 'User not found. It may have already been deleted.';
        } else if (err.status === 403) {
          errorMessage = 'You do not have permission to delete this user.';
        } else if (err.status === 409) {
          errorMessage = 'Cannot delete user due to existing dependencies.';
        } else {
          errorMessage = getErrorMessageFromUnknown(err.data) || err.message || `Server error: ${err.status}`;
        }
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      throw new Error(errorMessage);
    }
  };

  const openDeleteModal = (user: User) => {
    if (!user || !user.id || !user.name) {
      console.error('Invalid user provided to openDeleteModal:', user);
      return;
    }

    if (session?.user?.email === user.email) {
      return;
    }

    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleCreateModalClose = () => {
    setIsCreateModalOpen(false);
    setEditingUser(null);
  };

  const handleDeleteModalClose = () => {
    setIsDeleteModalOpen(false);
    setSelectedUser(null);
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <AdminOnly>
      <div className="space-y-6">
        <UserDashboard 
          refreshKey={refreshKey} 
          onEditUser={handleEditUser} 
          onDeleteUser={openDeleteModal} 
          onRefresh={handleRefresh}
          onAddUser={() => setIsCreateModalOpen(true)}
        />
      </div>

      {/* User Creation Modal */}
      <UserCreateModal
        isOpen={isCreateModalOpen}
        onClose={handleCreateModalClose}
        onUserCreated={handleUserCreated}
        editingUser={editingUser}
      />

      {/* User Delete Modal */}
      <UserDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        user={selectedUser}
        onConfirmDelete={handleDeleteUser}
      />
    </AdminOnly>
  );
}
