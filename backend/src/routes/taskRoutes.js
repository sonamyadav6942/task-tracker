
const express = require('express')

const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController')

const router = express.Router()

// Create a task
router.post('/', createTask)

// Get all tasks or filter by status
router.get('/', getTasks)

// Update task status
router.patch('/:id', updateTaskStatus)

// Delete a task
router.delete('/:id', deleteTask)

module.exports = router
