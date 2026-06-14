/**
 * API Service Configuration
 * Axios instance for making HTTP requests to the backend
 */

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

// Task API endpoints
export const taskAPI = {
  // Get all tasks with optional filters
  getAllTasks: (params = {}) => apiClient.get('/tasks', { params }),

  // Get a single task
  getTaskById: (id) => apiClient.get(`/tasks/${id}`),

  // Create a new task
  createTask: (data) => apiClient.post('/tasks', data),

  // Update an existing task
  updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),

  // Delete a task
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),

  // Get task statistics
  getTaskStats: () => apiClient.get('/tasks/stats'),
};

export default apiClient;
