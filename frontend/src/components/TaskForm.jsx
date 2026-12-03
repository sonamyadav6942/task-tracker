
import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Task title is required')
      return
    }

    if (title.trim().length > 100) {
      setError('Task title cannot exceed 100 characters')
      return
    }

    const newTask = {
      title: title.trim(),
      description: description.trim(),
      priority,
    }

    try {
      setIsSubmitting(true)

      await onAddTask(newTask)

      // Reset form after successful creation
      setTitle('')
      setDescription('')
      setPriority('Medium')
    } catch (error) {
      setError(error.message || 'Failed to create task')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="task-form">
      <form onSubmit={handleSubmit}>
        {/* Task Title */}
        <div className="form-group">
          <label htmlFor="title">
            Task Title <span className="required-mark">*</span>
          </label>

          <input
            id="title"
            type="text"
            placeholder="e.g. Complete project documentation"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            required
          />

          <div className="input-helper">
            <span>Enter a clear and descriptive task title.</span>
            <span>{title.length}/100</span>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description">
            Description <span className="optional-label">(Optional)</span>
          </label>

          <textarea
            id="description"
            placeholder="Add more details about this task..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
          />
        </div>

        {/* Priority */}
        <div className="form-group">
          <label htmlFor="priority">Priority</label>

          <select
            id="priority"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="submit"
            className="submit-task-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Task...' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default TaskForm
