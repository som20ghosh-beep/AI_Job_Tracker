import { useState, useCallback } from 'react';

// Sort cycles: default → latest → oldest → default
const SORT_MODES = ['default', 'latest', 'oldest'];
const SORT_ICONS = { default: '↕', latest: '↓', oldest: '↑' };

export function useSort() {
  const [sortStates, setSortStates] = useState({});

  const cycleSortMode = useCallback((columnId) => {
    setSortStates(prev => {
      const currentMode = prev[columnId] || 'default';
      const currentIndex = SORT_MODES.indexOf(currentMode);
      const nextIndex = (currentIndex + 1) % SORT_MODES.length;
      return { ...prev, [columnId]: SORT_MODES[nextIndex] };
    });
  }, []);

  const getSortMode = useCallback((columnId) => {
    return sortStates[columnId] || 'default';
  }, [sortStates]);

  const getSortIcon = useCallback((columnId) => {
    const mode = sortStates[columnId] || 'default';
    return SORT_ICONS[mode];
  }, [sortStates]);

  const sortJobs = useCallback((jobs, columnId) => {
    const mode = sortStates[columnId] || 'default';
    if (mode === 'default') return jobs;
    
    return [...jobs].sort((a, b) => {
      const dateA = new Date(a.dateAdded);
      const dateB = new Date(b.dateAdded);
      return mode === 'latest' ? dateB - dateA : dateA - dateB;
    });
  }, [sortStates]);

  return { cycleSortMode, getSortMode, getSortIcon, sortJobs };
}
