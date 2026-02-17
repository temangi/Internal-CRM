import { useMemo, useState, useCallback } from 'react';
import type { Application, ApplicationStatus } from '@/types/application';
import { debounce } from '@/utils/debounce';

const DEBOUNCE_MS = 300;

export function useApplicationsFilter(applications: Application[]) {
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');
  const [searchInputValue, setSearchInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const setSearchQueryDebounced = useMemo(
    () => debounce((value: string) => setSearchQuery(value), DEBOUNCE_MS),
    []
  );

  const handleSearchChange = useCallback((value: string) => {
    setSearchInputValue(value);
    setSearchQueryDebounced(value);
  }, [setSearchQueryDebounced]);

  const filteredApplications = useMemo(() => {
    let result = applications;

    if (statusFilter !== 'all') {
      result = result.filter((a) => a.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      result = result.filter((a) => a.name.toLowerCase().includes(query));
    }

    return result;
  }, [applications, statusFilter, searchQuery]);

  return {
    filteredApplications,
    statusFilter,
    setStatusFilter,
    searchInputValue,
    handleSearchChange,
  };
}
