import { useState } from 'react';
import { PORTALS } from '../utils/initials';
import './FilterBar.css';

export default function FilterBar({ filters, onFilterChange }) {
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    onFilterChange({ ...filters, search: value });
  };

  const handlePortalChange = (e) => {
    onFilterChange({ ...filters, portal: e.target.value });
  };

  const handleResumeChange = (e) => {
    onFilterChange({ ...filters, resume: e.target.value });
  };

  const hasActiveFilters = filters.search || filters.portal !== 'All' || filters.resume !== 'All';

  const clearFilters = () => {
    setLocalSearch('');
    onFilterChange({ search: '', portal: 'All', resume: 'All' });
  };

  return (
    <div className="filter-bar" id="filter-bar">
      <div className="filter-bar-content">
        <div className="search-input-wrapper">
          <span className="search-icon">🔎</span>
          <input
            type="text"
            className="search-input"
            id="search-input"
            placeholder="Search company or title..."
            value={localSearch}
            onChange={handleSearchChange}
          />
        </div>

        <div className="filter-select-wrapper">
          <select
            className="filter-select"
            id="portal-filter"
            value={filters.portal}
            onChange={handlePortalChange}
          >
            <option value="All">All Portals</option>
            {PORTALS.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="filter-select-wrapper">
          <select
            className="filter-select"
            id="resume-filter"
            value={filters.resume}
            onChange={handleResumeChange}
          >
            <option value="All">All Resumes</option>
            {filters.resumeOptions?.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <button
          className={`clear-filters-btn ${hasActiveFilters ? 'visible' : ''}`}
          id="clear-filters-btn"
          onClick={clearFilters}
        >
          ✕ Clear Filters
        </button>
      </div>
    </div>
  );
}
