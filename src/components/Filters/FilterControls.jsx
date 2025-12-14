import React from 'react';
import { useTasks } from '../../context/taskContext';

const FilterControls = () => {
  const { filters, setFilters, priorityOptions } = useTasks();

  const handleFilterChange = (e) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-wrap gap-4 items-center">
      <h3 className="text-lg font-semibold text-gray-700 mr-4">Filters:</h3>

      {/* Priority Filter */}
      <div className="flex items-center space-x-2">
        <label htmlFor="priority-filter" className="text-sm font-medium text-gray-700">Priority:</label>
        <select
          id="priority-filter"
          name="priority"
          value={filters.priority}
          onChange={handleFilterChange}
          className="rounded-md border-gray-300 shadow-sm text-sm"
        >
          <option value="All">All</option>
          {priorityOptions.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Sorting Options */}
      <div className="flex items-center space-x-2">
        <label htmlFor="sort-option" className="text-sm font-medium text-gray-700">Sort By:</label>
        <select
          id="sort-option"
          name="sort"
          value={filters.sort}
          onChange={handleFilterChange}
          className="rounded-md border-gray-300 shadow-sm text-sm"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="closestDue">Closest due date</option>
        </select>
      </div>
      
      {/* Note: Status filter is inherently done by the boards */}
    </div>
  );
};

export default FilterControls;