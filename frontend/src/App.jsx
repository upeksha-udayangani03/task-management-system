
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [selectedTask, setSelectedTask] = useState(null)

  // Search and Filter States
  const [searchTitle, setSearchTitle] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterPriority, setFilterPriority] = useState('')

  // Dashboard Summary State
  const [summary, setSummary] = useState({
    total_tasks: 0,
    pending_tasks: 0,
    in_progress_tasks: 0,
    completed_tasks: 0
  })

  // Task Form Data
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assigned_user_id: '',
    priority: 'Medium',
    due_date: '',
    status: 'Pending'
  })

  // Fetch Users
  useEffect(() => {
    fetch('http://localhost:5000/api/tasks/users')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        return response.json()
      })
      .then(data => setUsers(data))
      .catch(error => console.error('Error fetching users:', error))
  }, [])

  // Fetch All Tasks
  const fetchTasks = () => {
    fetch('http://localhost:5000/api/tasks')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch tasks')
        }
        return response.json()
      })
      .then(data => setTasks(data))
      .catch(error => {
        console.error('Error fetching tasks:', error)
      })
  }

  // Fetch Dashboard Summary
  const fetchSummary = () => {
    fetch('http://localhost:5000/api/tasks/summary')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch summary')
        }
        return response.json()
      })
      .then(data => setSummary(data))
      .catch(error => {
        console.error('Error fetching summary:', error)
      })
  }

  // Search and Filter Tasks
  const handleSearch = () => {
    const params = new URLSearchParams()

    if (searchTitle) {
      params.append('title', searchTitle)
    }

    if (filterStatus) {
      params.append('status', filterStatus)
    }

    if (filterPriority) {
      params.append('priority', filterPriority)
    }

    fetch(`http://localhost:5000/api/tasks/search?${params.toString()}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to search tasks')
        }
        return response.json()
      })
      .then(data => setTasks(data))
      .catch(error => {
        console.error('Error searching tasks:', error)
      })
  }

  // Load Tasks When Page Opens
  useEffect(() => {
    fetchTasks()
  }, [])

  // Load Summary When Page Opens
  useEffect(() => {
    fetchSummary()
  }, [])

  // Reset Form
  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      assigned_user_id: '',
      priority: 'Medium',
      due_date: '',
      status: 'Pending'
    })

    setEditingTaskId(null)
    setShowForm(false)
  }

  // Create or Update Task
  const handleSubmit = (e) => {
    e.preventDefault()

    const isEditing = editingTaskId !== null

    const taskData = {
      ...formData,
      assigned_user_id: formData.assigned_user_id || null,
      due_date: formData.due_date || null
    }

    const url = isEditing
      ? `http://localhost:5000/api/tasks/${editingTaskId}`
      : 'http://localhost:5000/api/tasks/create'

    const method = isEditing ? 'PUT' : 'POST'

    fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(taskData)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(isEditing
            ? 'Failed to update task'
            : 'Failed to create task')
        }
        return response.json()
      })
      .then(data => {
        alert(data.message)

        fetchTasks()
        fetchSummary()

        resetForm()
      })
      .catch(error => {
        console.error('Task operation failed:', error)
        alert(error.message)
      })
  }

  // View Task Details
  const handleViewTask = (task) => {
    setSelectedTask(task)
  }

  // Load Selected Task for Editing
  const handleEdit = (task) => {
    setFormData({
      title: task.title || '',
      description: task.description || '',
      assigned_user_id: task.assigned_user_id || '',
      priority: task.priority || 'Medium',
      due_date: task.due_date
        ? String(task.due_date).split('T')[0]
        : '',
      status: task.status || 'Pending'
    })

    setEditingTaskId(task.id)
    setShowForm(true)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Delete Task
  const handleDelete = (taskId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmDelete) {
      return
    }

    fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: 'DELETE'
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to delete task')
        }
        return response.json()
      })
      .then(data => {
        alert(data.message)

        if (selectedTask && selectedTask.id === taskId) {
          setSelectedTask(null)
        }

        fetchTasks()
        fetchSummary()
      })
      .catch(error => {
        console.error('Error deleting task:', error)
        alert(error.message)
      })
  }

  return (
    <div className="app">

      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h1>TaskFlow</h1>
          <p>Task Management System</p>
        </div>

        <div>
          <p>Welcome, Admin</p>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="dashboard-content">

        <h2 className="page-title">Dashboard</h2>

        <p className="page-description">
          Manage and track your daily tasks in one place.
        </p>

        {/* Summary Cards */}
        <div className="summary-cards">

          <div className="summary-card">
            <h3>Total Tasks</h3>
            <p>{summary.total_tasks}</p>
          </div>

          <div className="summary-card">
            <h3>Pending Tasks</h3>
            <p>{summary.pending_tasks}</p>
          </div>

          <div className="summary-card">
            <h3>In Progress</h3>
            <p>{summary.in_progress_tasks}</p>
          </div>

          <div className="summary-card">
            <h3>Completed</h3>
            <p>{summary.completed_tasks}</p>
          </div>

        </div>

        {/* Add New Task Button */}
        <div className="add-task-button">
          <button onClick={() => {
            if (showForm) {
              resetForm()
            } else {
              setEditingTaskId(null)
              setFormData({
                title: '',
                description: '',
                assigned_user_id: '',
                priority: 'Medium',
                due_date: '',
                status: 'Pending'
              })
              setShowForm(true)
            }
          }}>
            {showForm ? 'Close Form' : '+ Add New Task'}
          </button>
        </div>

        {/* Task Form */}
        {showForm && (
          <div className="task-form-section">

            <h2>
              {editingTaskId !== null
                ? 'Edit Task'
                : 'Create New Task'}
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  placeholder="Enter task title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Task Description</label>
                <textarea
                  placeholder="Enter task description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value
                    })
                  }
                ></textarea>
              </div>

              <div className="form-group">
                <label>Assigned Person</label>
                <select
                  value={formData.assigned_user_id}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      assigned_user_id: e.target.value
                    })
                  }
                >
                  <option value="">Select person</option>

                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      priority: e.target.value
                    })
                  }
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      due_date: e.target.value
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value
                    })
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <button type="submit" className="submit-task-btn">
                {editingTaskId !== null
                  ? 'Update Task'
                  : 'Create Task'}
              </button>

              {editingTaskId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}

            </form>
          </div>
        )}

        {/* Task List */}
        <div className="task-section">

          {/* Search and Filter Section */}
          <div className="search-filter-section">

            <input
              type="text"
              placeholder="Search tasks by title..."
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <button onClick={handleSearch}>
              Search
            </button>

            <button
              onClick={() => {
                setSearchTitle('')
                setFilterStatus('')
                setFilterPriority('')
                fetchTasks()
              }}
            >
              Clear Filters
            </button>

          </div>

          <h2>All Tasks</h2>
          
          <table className="task-table">

            <thead>
              <tr>
                <th>Task Title</th>
                <th>Assigned Person</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td>
                    <button
                      type="button"
                      className="task-title-btn"
                      onClick={() => handleViewTask(task)}
                    >
                      {task.title}
                    </button>
                  </td>

                  <td>
                    {task.assigned_person || 'Not Assigned'}
                  </td>

                  <td>{task.priority}</td>

                  <td>
                    {task.due_date
                      ? String(task.due_date).split('T')[0]
                      : 'No Date'}
                  </td>

                  <td>{task.status}</td>

                  <td>
                    <div className="task-action-buttons">
                      <button
                        type="button"
                        className="edit-task-btn"
                        onClick={() => handleEdit(task)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-task-btn"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {tasks.length === 0 && (
                <tr>
                  <td colSpan="6">No tasks available</td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Selected Task Details */}
        {selectedTask && (
          <div className="task-details">
            <h2>Task Details</h2>

            <p>
              <strong>Task Title:</strong> {selectedTask.title}
            </p>

            <p>
              <strong>Description:</strong>{' '}
              {selectedTask.description || 'No Description'}
            </p>

            <p>
              <strong>Assigned Person:</strong>{' '}
              {selectedTask.assigned_person || 'Not Assigned'}
            </p>

            <p>
              <strong>Priority:</strong> {selectedTask.priority}
            </p>

            <p>
              <strong>Due Date:</strong>{' '}
              {selectedTask.due_date
                ? String(selectedTask.due_date).split('T')[0]
                : 'No Date'}
            </p>

            <p>
              <strong>Status:</strong> {selectedTask.status}
            </p>

            <button
              type="button"
              onClick={() => setSelectedTask(null)}
            >
              Close
            </button>
          </div>
        )}

      </main>
    </div>
  )
}

export default App
