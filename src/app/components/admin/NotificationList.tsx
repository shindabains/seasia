"use client"
import { useNotifications } from '@/contexts/NotificationContext';
import * as Separator from '@radix-ui/react-separator';
import { Badge, Box, Button, Flex, Table, Text } from '@radix-ui/themes';
import { AlertCircle, Bell, Calendar, CheckCircle, Eye, FileText, Loader2, Trash2, User } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface NotificationFilters {
  search: string;
  status: 'all' | 'unread' | 'read';
  type?: string;
}

interface NotificationListProps {
  filters: NotificationFilters;
}

// Show 5 items per page to keep the list focused and readable
const ITEMS_PER_PAGE = 5;
const REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes in milliseconds

export default function NotificationList({ filters }: NotificationListProps) {
  const {
    notifications: allNotifications,
    markAsRead: contextMarkAsRead,
    deleteNotification: contextDeleteNotification,
    fetchNotifications,
    loading: contextLoading
  } = useNotifications();

  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const memoFilters = useMemo(() => filters, [filters]);

  // Fetch notifications on mount and when filters change
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      fetchNotifications();
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [fetchNotifications]);

  useEffect(() => {
    setLoading(contextLoading);
  }, [contextLoading]);

  const filteredNotifications = useMemo(() => {
    return allNotifications.filter(notification => {
      const matchesStatus =
        memoFilters.status === 'all' ||
        (memoFilters.status === 'unread' && !notification.isRead) ||
        (memoFilters.status === 'read' && notification.isRead);

      const matchesSearch =
        !memoFilters.search ||
        notification.title.toLowerCase().includes(memoFilters.search.toLowerCase()) ||
        notification.message.toLowerCase().includes(memoFilters.search.toLowerCase());

      const matchesType =
        !memoFilters.type ||
        memoFilters.type === 'all' ||
        notification.type === memoFilters.type;

      return matchesStatus && matchesSearch && matchesType;
    });
  }, [allNotifications, memoFilters]);

  // Pagination logic
  const totalItems = filteredNotifications.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedNotifications = filteredNotifications.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [memoFilters]);

  // Adjust current page if it's out of bounds
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const markAsRead = useCallback(async (id: string) => {
    await contextMarkAsRead(id);
  }, [contextMarkAsRead]);

  const deleteNotification = useCallback(async (id: string) => {
    await contextDeleteNotification(id);
  }, [contextDeleteNotification]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'blog-scheduled':
        return <Calendar className="h-4 w-4 text-blue-600" />;
      case 'blog-published':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'blog-draft':
        return <FileText className="h-4 w-4 text-orange-600" />;
      case 'system':
        return <AlertCircle className="h-4 w-4 text-purple-600" />;
      case 'user-activity':
        return <User className="h-4 w-4 text-gray-600" />;
      default:
        return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'red';
      case 'medium':
        return 'yellow';
      case 'low':
        return 'green';
      default:
        return 'gray';
    }
  };

  const formatTimestamp = (timestamp: string | Date) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hour${Math.floor(diffInHours) > 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${Math.floor(diffInDays)} day${Math.floor(diffInDays) > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  if (loading) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
            <Text size="3" weight="medium" className="text-gray-900 mb-2">
              Loading Notifications...
            </Text>
            <Text size="2" className="text-gray-600">
              Fetching notification data from the database
            </Text>
          </div>
        </div>
      </Box>
    );
  }

  if (filteredNotifications.length === 0) {
    return (
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
            <Bell className="h-6 w-6 text-gray-400" />
          </div>
          <Text size="3" weight="medium" className="text-gray-900 mb-2">
            No Notifications Found
          </Text>
          <Text size="2" className="text-gray-600">
            {memoFilters.status !== 'all' || memoFilters.search
              ? 'Try adjusting your filters or search criteria.'
              : 'You don\'t have any notifications yet.'}
          </Text>
        </div>
      </Box>
    );
  }

  return (
    <Box className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="max-h-[650px] flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
          <Table.Root size="2" variant="surface">
            <Table.Header className="sticky top-0 z-10 bg-gray-50">
              <Table.Row className="bg-gray-50">
                <Table.ColumnHeaderCell className="bg-gray-50" style={{ width: '300px', minWidth: '300px' }}>
                  <Text weight="bold" size="2">Notification</Text>
                </Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell className="bg-gray-50" style={{ width: '120px', minWidth: '120px' }}>
                  <Text weight="bold" size="2">Type</Text>
                </Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell className="bg-gray-50" style={{ width: '120px', minWidth: '120px' }}>
                  <Text weight="bold" size="2">Priority</Text>
                </Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell className="bg-gray-50" style={{ width: '120px', minWidth: '120px' }}>
                  <Text weight="bold" size="2">Status</Text>
                </Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell className="bg-gray-50" style={{ width: '150px', minWidth: '150px' }}>
                  <Text weight="bold" size="2">Date</Text>
                </Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell className="bg-gray-50" style={{ width: '120px', minWidth: '120px' }}>
                  <Text weight="bold" size="2">Actions</Text>
                </Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {paginatedNotifications.map((notification) => (
                <Table.Row
                  key={notification._id || Math.random().toString()}
                  className={`hover:bg-gray-50 transition-colors ${!notification.isRead ? 'bg-blue-50' : ''}`}
                >
                  <Table.Cell style={{ width: '300px', minWidth: '300px' }}>
                    <Flex gap="3" align="start">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <Box className="flex-1 min-w-0">
                        <Text weight="medium" size="2" className={`block truncate ${!notification.isRead ? 'text-blue-900' : 'text-gray-900'}`}>
                          {notification.title}
                        </Text>
                        <Text size="1" color="gray" className="line-clamp-2 mt-1">
                          {notification.message}
                        </Text>
                      </Box>
                    </Flex>
                  </Table.Cell>
                  <Table.Cell style={{ width: '120px', minWidth: '120px' }}>
                    <Badge variant="soft" color="blue" size="2">
                      {notification.category}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell style={{ width: '120px', minWidth: '120px' }}>
                    <Badge variant="soft" color={getPriorityColor(notification.priority) as "red" | "yellow" | "green" | "gray"} size="2">
                      {notification.priority}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell style={{ width: '120px', minWidth: '120px' }}>
                    <Badge variant="soft" color={notification.isRead ? 'green' : 'red'} size="2">
                      {notification.isRead ? 'Read' : 'Unread'}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell style={{ width: '150px', minWidth: '150px' }}>
                    <Flex gap="2" align="center">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <Text size="2" className="text-gray-500">
                        {formatTimestamp(notification.timestamp)}
                      </Text>
                    </Flex>
                  </Table.Cell>
                  <Table.Cell style={{ width: '120px', minWidth: '120px' }}>
                    <Flex gap="2" align="center">
                      {!notification.isRead && (
                        <Button
                          variant="ghost"
                          size="1"
                          color="blue"
                          onClick={() => notification._id && markAsRead(notification._id)}
                          title="Mark as read"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="1"
                        color="red"
                        onClick={() => notification._id && deleteNotification(notification._id)}
                        title="Delete notification"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </Flex>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <>
          <Separator.Root className="h-px bg-gray-200" />
          <Box className="px-6 py-4 bg-gray-50">
            <Flex justify="between" align="center">
              <Text size="2" className="text-gray-700">
                Showing <Text weight="medium">{startIndex + 1}</Text> to{' '}
                <Text weight="medium">{Math.min(endIndex, totalItems)}</Text> of{' '}
                <Text weight="medium">{totalItems}</Text> notifications
              </Text>
              <Flex gap="2">
                <Button
                  variant="outline"
                  size="1"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                  if (pageNum > totalPages) return null;
                  return (
                    <Button
                      key={pageNum}
                      size="1"
                      variant={pageNum === currentPage ? "solid" : "outline"}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
                <Button
                  variant="outline"
                  size="1"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </Flex>
            </Flex>
          </Box>
        </>
      )}
    </Box>
  );
}

