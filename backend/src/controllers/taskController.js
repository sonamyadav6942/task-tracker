
const mongoose = require('mongoose')
const Task = require('../models/Task')

// POST /tasks - Create a new task
const createTask = async (req, res) => {
  try {
    const { title, description, priority } = req.body

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required',
      })
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Task title cannot exceed 100 characters',
      })
    }

    const newTask = await Task.create({
      title,
      description,
      priority,
    })

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task: newTask,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// GET /tasks - Get all tasks with optional status filter
const getTasks = async (req, res) => {
  try {
    const { status } = req.query
    const filter = {}

    if (status) {
      const allowedStatuses = ['To Do', 'In Progress', 'Done']

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid task status',
        })
      }

      filter.status = status
    }

    // Temporary delay for testing the loading state
    // await new Promise((resolve) => setTimeout(resolve, 3000))

    const tasks = await Task.find(filter).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// PATCH /tasks/:id - Update task status
const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID',
      })
    }

    if (Object.keys(req.body).some((key) => key !== 'status')) {
      return res.status(400).json({
        success: false,
        message: 'Only task status can be updated',
      })
    }

    const allowedStatuses = ['To Do', 'In Progress', 'Done']

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task status',
      })
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Task status updated successfully',
      task: updatedTask,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// DELETE /tasks/:id - Delete a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID',
      })
    }

    const deletedTask = await Task.findByIdAndDelete(id)

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
}
