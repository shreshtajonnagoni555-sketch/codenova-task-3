/**
 * Input Validation Middleware
 * Validates incoming request data
 * - POST /tasks  → title is REQUIRED
 * - PUT  /tasks/:id → title is optional (supports toggle: { completed } only)
 */

const validateTask = (req, res, next) => {
  const { title, description, completed } = req.body;

  // For POST requests (creating a new task), title is required
  if (req.method === 'POST') {
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Task title is required and must be a non-empty string',
      });
    }
    if (title.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Task title cannot exceed 100 characters',
      });
    }
  }

  // For PUT requests (updating a task), title is optional but validated if provided
  if (req.method === 'PUT' && title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Task title must be a non-empty string',
      });
    }
    if (title.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Task title cannot exceed 100 characters',
      });
    }
  }

  // Validate description if provided
  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Description must be a string',
    });
  }

  if (description && description.length > 500) {
    return res.status(400).json({
      success: false,
      message: 'Description cannot exceed 500 characters',
    });
  }

  // Validate completed status if provided
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({
      success: false,
      message: 'Completed must be a boolean value',
    });
  }

  next();
};

module.exports = { validateTask };
