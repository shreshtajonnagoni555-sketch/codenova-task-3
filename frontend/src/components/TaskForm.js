/**
 * TaskForm Component
 * Form for adding and editing tasks
 */

import React, { useState, useEffect } from 'react';
import '../styles/TaskForm.css';

const TaskForm = ({ onSubmit, editingTask, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  // Populate form if editing, clear if cancel
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description || '',
      });
      setErrors({});
    } else {
      // Clear form when editing is cancelled
      setFormData({ title: '', description: '' });
      setErrors({});
    }
  }, [editingTask]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
    setFormData({ title: '', description: '' });
    setErrors({});
  };

  // Handle cancel
  const handleCancel = () => {
    setFormData({ title: '', description: '' });
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="task-form-container">
      <h2 className="form-title">
        {editingTask ? '✏️ Edit Task' : '➕ Add New Task'}
      </h2>

      <form onSubmit={handleSubmit} className="task-form">
        {/* Title Input */}
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Task Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter task title..."
            className={`form-input ${errors.title ? 'error' : ''}`}
            maxLength="100"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
          <span className="char-count">{formData.title.length}/100</span>
        </div>

        {/* Description Input */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter task description... (optional)"
            className={`form-textarea ${errors.description ? 'error' : ''}`}
            rows="4"
            maxLength="500"
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
          <span className="char-count">{formData.description.length}/500</span>
        </div>

        {/* Form Buttons */}
        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">
            {editingTask ? 'Update Task' : 'Add Task'}
          </button>
          {editingTask && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
