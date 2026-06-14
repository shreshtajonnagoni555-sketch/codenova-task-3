/**
 * TaskList Component
 * Displays list of tasks with filtering, searching, and sorting
 */

import React, { useState } from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

const TaskList = ({ tasks, loading, onToggle, onEdit, onDelete, onFilter, onSearch, onSort }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Handle filter change
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    onFilter(newFilter);
  };

  // Handle search
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  // Handle sort
  const handleSort = (e) => {
    const value = e.target.value;
    setSortBy(value);
    onSort(value);
  };

  return (
    <div className="task-list-container">
      {/* Controls Section */}
      <div className="controls-section">
        {/* Search Bar */}
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Search tasks by title or description..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
        </div>

        {/* Filter and Sort Controls */}
        <div className="controls-row">
          {/* Filter Buttons */}
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All Tasks
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => handleFilterChange('completed')}
            >
              ✓ Completed
            </button>
            <button
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => handleFilterChange('pending')}
            >
              ○ Pending
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="sort-container">
            <select
              value={sortBy}
              onChange={handleSort}
              className="sort-select"
              aria-label="Sort tasks"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks Display Section */}
      <div className="tasks-display">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">📋</p>
            <p className="empty-message">No tasks found</p>
            <p className="empty-hint">
              {searchTerm
                ? 'Try adjusting your search terms'
                : 'Add a new task to get started!'}
            </p>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Task Count */}
      {tasks.length > 0 && (
        <div className="task-count">
          Showing <strong>{tasks.length}</strong> task{tasks.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
};

export default TaskList;
