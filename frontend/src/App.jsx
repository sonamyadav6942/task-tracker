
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

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingTaskId, setUpdatingTaskId] = useState('')
  const [deletingTaskId, setDeletingTaskId] = useState('')

  // Load tasks from the backend
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true)
        setError('')

        const response = await getTasks(selectedStatus)

        setTasks(response.tasks)
      } catch (error) {
        setError(error.message || 'Failed to load tasks')
      } finally {
        setIsLoading(false)
      }
    }

    loadTasks()
  }, [selectedStatus])

 // Create a task through the backend
const handleAddTask = async (newTask) => {
  const response = await createTask(newTask)

  if (
    selectedStatus === 'All' ||
    response.task.status === selectedStatus
  ) {
    setTasks((previousTasks) => [
      response.task,
      ...previousTasks,
    ])
  }

  return response.task
}

  // Update task status through the backend
  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      setError('')
      setUpdatingTaskId(taskId)

      const response = await updateTaskStatusAPI(taskId, newStatus)

      // Update the task in the UI
      setTasks((previousTasks) =>
        previousTasks
          .map((task) =>
            task._id === taskId ? response.task : task
          )
          .filter(
            (task) =>
              selectedStatus === 'All' ||
              task.status === selectedStatus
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

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>Manage your tasks and stay productive.</p>
      </header>

      <main className="task-container">
        <TaskForm onAddTask={handleAddTask} />

        <section className="task-list">
          <div className="task-list-header">
            <h2>My Tasks ({tasks.length})</h2>

            <select
              value={selectedStatus}
              onChange={(event) =>
                setSelectedStatus(event.target.value)
              }
              aria-label="Filter tasks by status"
            >
              <option value="All">All Tasks</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          {error && (
            <p className="app-error" role="alert">
              {error}
            </p>
          )}

          {isLoading ? (
            <p className="loading-message">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="empty-message">
              No tasks found. Add your first task!
            </p>
          ) : (
            tasks.map((task) => (
              <article className="task-card" key={task._id}>
                <div className="task-card-header">
                  <h3>{task.title}</h3>

                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>

                {task.description && <p>{task.description}</p>}

                <div className="task-card-footer">
                  <label>
                    Status:
                    <select
                      value={task.status}
                      disabled={updatingTaskId === task._id}
                      onChange={(event) =>
                        handleUpdateStatus(task._id, event.target.value)
                      }
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
                  </label>

                  <span>
                    Created:{' '}
                    {new Date(task.createdAt).toLocaleDateString()}
                  </span>

                  <button
                    className="delete-button"
                    disabled={deletingTaskId === task._id}
                    onClick={() => handleDeleteTask(task._id)}
                  >
                    {deletingTaskId === task._id
                      ? 'Deleting...'
                      : 'Delete'}
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
