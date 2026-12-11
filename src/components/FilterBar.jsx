import React from 'react';
import { ArrowDownWideNarrow } from 'lucide-react';

const filters = ['All', 'Pending', 'Completed'];

export default function FilterBar({ filter, onFilterChange, sortByPriority, onSortToggle }) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="group" aria-label="Filter tasks by status">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-tab ${filter === item ? 'active' : ''}`}
            onClick={() => onFilterChange(item)}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      <button
        className={`sort-button ${sortByPriority ? 'selected' : ''}`}
        type="button"
        onClick={onSortToggle}
        aria-pressed={sortByPriority}
      >
        <ArrowDownWideNarrow size={15} />
        {sortByPriority ? 'Priority: High first' : 'Sort by priority'}
      </button>
    </div>
  );
}
