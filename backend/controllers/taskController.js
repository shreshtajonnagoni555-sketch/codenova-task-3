/**
 * Task Controller
 * Handles all task-related business logic
 */

const Task = require('../models/Task');

/**
 * Get all tasks with optional filtering and sorting
 */
exports.getAllTasks = async (req, res, next) => {
  try {
    const { completed, search, sortBy } = req.query;

    // Build filter object
    let filter = {};

    // Filter by completion status
    if (completed !== undefined) {
      filter.completed = completed === 'true';
    }

    // Filter by search term (search in title or description)
    if (search && search.trim()) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Determine sorting
    let sortOrder = {};
    if (sortBy === 'oldest') {
      sortOrder = { createdAt: 1 };
    } else {
      sortOrder = { createdAt: -1 }; // Default: newest first
    }

    // Execute query
    const tasks = await Task.find(filter).sort(sortOrder);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single task by ID
 */
exports.getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new task
 */
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, completed } = req.body;

    // Create task object
    const taskData = {
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: completed || false,
    };

    // Create and save task
    const task = await Task.create(taskData);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update an existing task
 */
exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Find task by ID
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Update fields if provided
    if (title !== undefined) {
      task.title = title.trim();
    }
    if (description !== undefined) {
      task.description = description ? description.trim() : '';
    }
    if (completed !== undefined) {
      task.completed = completed;
    }

    // Save updated task
    await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a task
 */
exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get task statistics
 */
exports.getTaskStats = async (req, res, next) => {
  try {
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ completed: true });
    const pendingTasks = await Task.countDocuments({ completed: false });

    res.status(200).json({
      success: true,
      data: {
        total: totalTasks,
        completed: completedTasks,
        pending: pendingTasks,
      },
    });
  } catch (error) {
    next(error);
  }
};
