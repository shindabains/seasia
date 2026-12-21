"use client"
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useCallback, useEffect, useMemo, useState } from 'react';
import BlogList from './BlogList';

const CONTENT_SEARCH_DEBOUNCE_MS = 400;

interface BlogDashboardProps {
  refreshKey?: number;
}

export default function BlogDashboard({ refreshKey: _refreshKey }: BlogDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebouncedValue(searchTerm, CONTENT_SEARCH_DEBOUNCE_MS);
  const [statusFilter, setStatusFilter] = useState('All');
  const [authorFilter, setAuthorFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('All Time');
  const [authors, setAuthors] = useState<string[]>(['All']);

  // Load authors from user management
  const loadAuthors = useCallback(async () => {
    let populated = false;
    try {
      const response = await fetch('/api/admin/authors/personal-data');
      if (response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.authors)) {
          const authorNames = data.authors
            .filter((author: { personalData?: { firstName?: string; lastName?: string } | null }) => author.personalData)
            .map((author: { personalData?: { firstName?: string; lastName?: string } | null; name?: string }) => {
              const firstName = author.personalData?.firstName?.trim() || '';
              const lastName = author.personalData?.lastName?.trim() || '';
              const combined = `${firstName} ${lastName}`.trim();
              return combined || author.name || '';
            })
            .filter((name: string) => name && name.trim().length > 0);

          const uniqueAuthors = Array.from(new Set(authorNames)) as string[];
          setAuthors(['All', ...uniqueAuthors]);
          populated = true;
        }
      } else {
        console.warn('Failed to fetch author personal data for filters, falling back to defaults.');
      }
    } catch (err) {
      console.warn('Failed to load authors from personal data API, using defaults:', err);
    } finally {
      if (!populated) {
        setAuthors(['All']);
      }
    }
  }, []);

  // Load authors on component mount
  useEffect(() => {
    loadAuthors();
  }, [loadAuthors]);

  // Create filters for the list
  const filters = useMemo(
    () => ({
      searchTerm: debouncedSearchTerm,
      selectedStatus: statusFilter,
      selectedAuthor: authorFilter,
      selectedDateRange: dateRangeFilter
    }),
    [debouncedSearchTerm, statusFilter, authorFilter, dateRangeFilter]
  );

  return (
    <div className="space-y-6">
      {/* Content Section with integrated search and filters */}
      <BlogList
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


