/**
 * Task Routes
 * Defines all API endpoints for tasks
 */

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { validateTask } = require('../middleware/validation');

/**
 * Task Routes
 */

// Get all tasks (with filtering, searching, and sorting)
router.get('/', taskController.getAllTasks);

// Get task statistics — MUST be before /:id so "stats" is not treated as an ID
router.get('/stats', taskController.getTaskStats);

// Create a new task
router.post('/', validateTask, taskController.createTask);

// Get a single task by ID
router.get('/:id', taskController.getTaskById);

// Update a task (validateTask is lenient for PUT — title not required)
router.put('/:id', validateTask, taskController.updateTask);

// Delete a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;
