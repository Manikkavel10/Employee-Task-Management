const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/roleCheck');

// All task routes require authentication
router.use(protect);

router.get('/stats', getTaskStats);
router.get('/', getTasks);
router.get('/:id', getTask);

router.post(
  '/',
  requireAdmin,
  [
    body('title').notEmpty().withMessage('Task title is required'),
    body('assignedTo').notEmpty().withMessage('Task must be assigned to a user'),
  ],
  createTask
);

router.put('/:id', updateTask);
router.delete('/:id', requireAdmin, deleteTask);

module.exports = router;
