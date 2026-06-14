/**
 * Home Page
 * Main page with task management functionality
 */

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Alert from '../components/Alert';
import { taskAPI } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  // State management
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Fetch all tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (filter !== 'all') {
        params.completed = filter === 'completed';
      }

      if (sortBy) {
        params.sortBy = sortBy;
      }

      const response = await taskAPI.getAllTasks(params);
      setTasks(response.data);
      setFilteredTasks(response.data);

      // Fetch stats
      const statsResponse = await taskAPI.getTaskStats();
      setStats(statsResponse.data);
    } catch (error) {
      showAlert(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filter, searchTerm, sortBy]);

  // Initial fetch
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Show alert message
  const showAlert = (message, type = 'info') => {
    setAlert({ message, type });
  };

  // Close alert
  const closeAlert = () => {
    setAlert({ message: '', type: '' });
  };

  // Handle task creation
  const handleCreateTask = async (formData) => {
    try {
      setLoading(true);
      await taskAPI.createTask(formData);
      showAlert('✓ Task created successfully!', 'success');
      await fetchTasks();
    } catch (error) {
      showAlert(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle task update
  const handleUpdateTask = async (formData) => {
    try {
      setLoading(true);
      await taskAPI.updateTask(editingTask._id, formData);
      showAlert('✓ Task updated successfully!', 'success');
      setEditingTask(null);
      await fetchTasks();
    } catch (error) {
      showAlert(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle form submit
  const handleFormSubmit = (formData) => {
    if (editingTask) {
      handleUpdateTask(formData);
    } else {
      handleCreateTask(formData);
    }
  };

  // Handle toggle task completion
  const handleToggleTask = async (taskId, completed) => {
    try {
      setLoading(true);
      await taskAPI.updateTask(taskId, { completed });
      showAlert(
        completed ? '✓ Task marked as completed!' : '✓ Task marked as pending!',
        'success'
      );
      await fetchTasks();
    } catch (error) {
      showAlert(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle task edit
  const handleEditTask = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Handle task delete
  const handleDeleteTask = async (taskId) => {
    try {
      setLoading(true);
      await taskAPI.deleteTask(taskId);
      showAlert('✓ Task deleted successfully!', 'success');
      await fetchTasks();
    } catch (error) {
      showAlert(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle filter change
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  // Handle sort
  const handleSort = (sortOption) => {
    setSortBy(sortOption);
  };

  return (
    <div className="home-container">
      {/* Header/Navigation */}
      <Navbar
        totalTasks={stats.total}
        completedTasks={stats.completed}
        pendingTasks={stats.pending}
      />

      {/* Alert Messages */}
      {alert.message && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={closeAlert}
          duration={3000}
        />
      )}

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Task Form Section */}
          <section className="form-section">
            <TaskForm
              onSubmit={handleFormSubmit}
              editingTask={editingTask}
              onCancel={handleCancelEdit}
            />
          </section>

          {/* Task List Section */}
          <section className="list-section">
            <TaskList
              tasks={filteredTasks}
              loading={loading}
              onToggle={handleToggleTask}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onFilter={handleFilterChange}
              onSearch={handleSearch}
              onSort={handleSort}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Task Manager Application. Built with React, Node.js, and MongoDB.</p>
      </footer>
    </div>
  );
};

export default Home;
