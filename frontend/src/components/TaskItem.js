/**
 * TaskItem Component
 * Individual task display with actions
 */

import React from 'react';
import '../styles/TaskItem.css';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (
      window.confirm(
        `Are you sure you want to delete "${task.title}"? This action cannot be undone.`
      )
    ) {
      onDelete(task._id);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id, !task.completed)}
          className="task-checkbox"
          aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}
        />

        {/* Task Details */}
        <div className="task-details">
          <h3 className="task-title">{task.title}</h3>
          {task.description && <p className="task-description">{task.description}</p>}
          <span className="task-date">Created: {formatDate(task.createdAt)}</span>
        </div>

        {/* Status Badge */}
        <span className={`task-status ${task.completed ? 'completed' : 'pending'}`}>
          {task.completed ? '✓ Completed' : '○ Pending'}
        </span>
      </div>

      {/* Task Actions */}
      <div className="task-actions">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(task)}
          title="Edit task"
          aria-label={`Edit "${task.title}"`}
        >
          ✏️ Edit
        </button>
        <button
          className="btn btn-delete"
          onClick={handleDelete}
          title="Delete task"
          aria-label={`Delete "${task.title}"`}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
