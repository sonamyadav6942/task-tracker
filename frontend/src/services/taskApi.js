
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const handleResponse = async (response) => {
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}

// Get all tasks, optionally filtered by status
export const getTasks = async (status = 'All') => {
  const url =
    status === 'All'
      ? `${API_URL}/tasks`
      : `${API_URL}/tasks?status=${encodeURIComponent(status)}`

  const response = await fetch(url)

  return handleResponse(response)
}

// Create a new task
export const createTask = async (taskData) => {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  })

  return handleResponse(response)
}

// Update task status
export const updateTaskStatus = async (taskId, status) => {
  const response = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  })

  return handleResponse(response)
}

// Delete a task
export const deleteTask = async (taskId) => {
  const response = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: 'DELETE',
  })

  return handleResponse(response)
}
