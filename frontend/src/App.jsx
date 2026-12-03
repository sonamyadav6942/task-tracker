
import { useEffect, useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'

import {
  getTasks,
  createTask,
  updateTaskStatus as updateTaskStatusAPI,
  deleteTask as deleteTaskAPI,
} from './services/taskApi'

function App() {
  const [tasks, setTasks] = useState([])
  const [selectedStatus, setSelectedStatus] = useState('All')

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingTaskId, setUpdatingTaskId] = useState('')
  const [deletingTaskId, setDeletingTaskId] = useState('')

  // Load all tasks once
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true)
        setError('')

        const response = await getTasks('All')
        setTasks(response.tasks)
      } catch (error) {
        setError(error.message || 'Failed to load tasks')
      } finally {
        setIsLoading(false)
      }
    }

    loadTasks()
  }, [])

  // Calculate summary counts from all tasks
  const totalTasks = tasks.length

  const todoTasks = tasks.filter(
    (task) => task.status === 'To Do'
  ).length

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const completedTasks = tasks.filter(
    (task) => task.status === 'Done'
  ).length

  // Create a task through the backend
  const handleAddTask = async (newTask) => {
    const response = await createTask(newTask)

    setTasks((previousTasks) => [
      response.task,
      ...previousTasks,
    ])

    setIsFormOpen(false)

    return response.task
  }

  // Update task status through the backend
  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      setError('')
      setUpdatingTaskId(taskId)

      const response = await updateTaskStatusAPI(taskId, newStatus)

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === taskId ? response.task : task
        )
      )
    } catch (error) {
      setError(error.message || 'Failed to update task status')
    } finally {
      setUpdatingTaskId('')
    }
  }

  // Delete task through the backend
  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmed) {
      return
    }

    try {
      setError('')
      setDeletingTaskId(taskId)

      await deleteTaskAPI(taskId)

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId)
      )
    } catch (error) {
      setError(error.message || 'Failed to delete task')
    } finally {
      setDeletingTaskId('')
    }
  }

  // Apply status filter and search to the table
  const filteredTasks = tasks.filter((task) => {
    const searchText = searchQuery.toLowerCase().trim()

    const matchesStatus =
      selectedStatus === 'All' ||
      task.status === selectedStatus

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      (task.description || '').toLowerCase().includes(searchText)

    return matchesStatus && matchesSearch
  })

  return (
    <div className="app">
      {/* Dashboard Header */}
      <header className="app-header">
        <div>
          <h1>Task Management</h1>
          <p>Organize your work and stay on top of your tasks.</p>
        </div>
      </header>

      {/* Summary Cards */}
      <section className="summary-grid">
        <article className="summary-card total-card">
          <div className="summary-card-content">
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
            <span>All tasks</span>
          </div>
          <div className="summary-icon">▤</div>
        </article>

        <article className="summary-card todo-card">
          <div className="summary-card-content">
            <p>To Do</p>
            <h2>{todoTasks}</h2>
            <span>Not started</span>
          </div>
          <div className="summary-icon">○</div>
        </article>

        <article className="summary-card progress-card">
          <div className="summary-card-content">
            <p>In Progress</p>
            <h2>{inProgressTasks}</h2>
            <span>Currently working</span>
          </div>
          <div className="summary-icon">◷</div>
        </article>

        <article className="summary-card completed-card">
          <div className="summary-card-content">
            <p>Completed</p>
            <h2>{completedTasks}</h2>
            <span>Successfully done</span>
          </div>
          <div className="summary-icon">✓</div>
        </article>
      </section>

      {/* Add Task Modal */}
      {isFormOpen && (
        <div
          className="modal-overlay"
          onClick={() => setIsFormOpen(false)}
        >
          <div
            className="task-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>Create New Task</h2>
                <p>Add the details of your new task below.</p>
              </div>

              <button
                type="button"
                className="modal-close-button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <TaskForm onAddTask={handleAddTask} />
          </div>
        </div>
      )}

      {/* Main Dashboard */}
      <main className="task-container">
        <section className="task-list">
          {/* Task List Header */}
          <div className="task-list-header">
            <div>
              <h2>All Tasks</h2>
              <p>View and manage your tasks in one place.</p>
            </div>
          </div>

          {/* Search, Filter and Add Task */}
          <div className="task-toolbar">
            {/* Search */}
            <div className="search-box">
              <span className="search-icon">⌕</span>

              <input
                type="search"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                aria-label="Search tasks"
              />
            </div>

            {/* Filter and Add Task */}
            <div className="toolbar-actions">
              <select
                className="status-filter"
                value={selectedStatus}
                onChange={(event) =>
                  setSelectedStatus(event.target.value)
                }
                aria-label="Filter tasks by status"
              >
                <option value="All">All Tasks</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Completed</option>
              </select>

              <button
                className="add-task-button"
                onClick={() => setIsFormOpen(true)}
              >
                <span>+</span> Add Task
              </button>
            </div>
          </div>

          {/* Application Error */}
          {error && (
            <p className="app-error" role="alert">
              {error}
            </p>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="loading-message">
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-message">
              <div className="empty-icon">✓</div>

              <h3>
                {searchQuery || selectedStatus !== 'All'
                  ? 'No matching tasks found'
                  : 'No tasks found'}
              </h3>

              <p>
                {searchQuery || selectedStatus !== 'All'
                  ? 'Try changing your search or status filter.'
                  : 'You have no tasks here yet. Create your first task to get started.'}
              </p>

              {!searchQuery && selectedStatus === 'All' && (
                <button
                  className="add-task-button"
                  onClick={() => setIsFormOpen(true)}
                >
                  + Add Your First Task
                </button>
              )}
            </div>
          ) : (
            /* Task Table */
            <div className="task-table-wrapper">
              <table className="task-table">
                <thead>
                  <tr>
                    <th>Task Details</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTasks.map((task) => (
                    <tr key={task._id}>
                      <td>
                        <div className="task-details">
                          <h3>{task.title}</h3>

                          <p>
                            {task.description || 'No description provided'}
                          </p>
                        </div>
                      </td>

                      <td>
                        <span
                          className={`priority ${task.priority.toLowerCase()}`}
                        >
                          {task.priority}
                        </span>
                      </td>

                      <td>
                        <select
                          className={`task-status ${task.status
                            .toLowerCase()
                            .replace(/\s+/g, '-')}`}
                          value={task.status}
                          disabled={updatingTaskId === task._id}
                          onChange={(event) =>
                            handleUpdateStatus(
                              task._id,
                              event.target.value
                            )
                          }
                          aria-label={`Update status for ${task.title}`}
                        >
                          <option value="To Do">To Do</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Done">Done</option>
                        </select>
                      </td>

                      <td>
                        <span className="created-date">
                          {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      <td>
                        <button
                          className="delete-button"
                          disabled={deletingTaskId === task._id}
                          onClick={() => handleDeleteTask(task._id)}
                        >
                          {deletingTaskId === task._id
                            ? 'Deleting...'
                            : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
