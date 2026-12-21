"use client"
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useEffect, useMemo, useState } from 'react';
import NewsPrList from './NewsPrList';

const CONTENT_SEARCH_DEBOUNCE_MS = 400;

interface NewsPrFilters {
  searchTerm: string;
  selectedStatus: string;
  selectedAuthor: string;
  selectedDateRange: string;
  dateFrom?: string;
  dateTo?: string;
}

interface NewsPrDashboardProps {
  refreshKey?: number;
}

export default function NewsPrDashboard({ refreshKey: _refreshKey }: NewsPrDashboardProps) {
  const [_loading, _setLoading] = useState(false);
  const [_error, _setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebouncedValue(searchTerm, CONTENT_SEARCH_DEBOUNCE_MS);
  const [statusFilter, setStatusFilter] = useState('All');
  const [authorFilter, setAuthorFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('All Time');
  const [authors, setAuthors] = useState<string[]>(['All']);

  // Load authors from user management
  const loadAuthors = async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();

        // Extract user names from the users array
        // Filter for active users with Author or Editor roles
        if (data.users && Array.isArray(data.users)) {
          const authorNames = data.users
            .filter((user: { refreshToken?: string; role: string; name: string }) =>
              user.refreshToken && // Active users have refresh tokens
              ['Author', 'Editor', 'Admin'].includes(user.role)
            )
            .map((user: { name: string }) => user.name)
            .filter((name: string) => name && name.trim().length > 0);

          // Add "All" option at the beginning
          const allAuthors = ['All', ...authorNames];
          setAuthors(allAuthors);
        } else {
          console.warn('Invalid users data structure:', data);
        }
      }
    } catch (err) {
      // Use default authors if API fails
      console.warn('Failed to load authors from API, using defaults:', err);
    }
  };

  // Load authors on component mount
  useEffect(() => {
    loadAuthors();
  }, []);

  const filters = useMemo(
    (): NewsPrFilters => ({
      searchTerm: debouncedSearchTerm,
      selectedStatus: statusFilter,
      selectedAuthor: authorFilter,
      selectedDateRange: dateRangeFilter
    }),
    [debouncedSearchTerm, statusFilter, authorFilter, dateRangeFilter]
  );

  return (
    <div className="space-y-6">
    

      {/* Content Section */}
      <NewsPrList
        filters={filters}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        authorFilter={authorFilter}
        onAuthorFilterChange={setAuthorFilter}
        dateRangeFilter={dateRangeFilter}
        onDateRangeFilterChange={setDateRangeFilter}
        authors={authors}
      />
    </div>
  );
}

