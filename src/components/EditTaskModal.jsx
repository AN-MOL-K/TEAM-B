import React, { useState, useEffect } from 'react'
import { useAppContext } from '../context/AppContext'

export default function EditTaskModal({ isOpen, onClose, task }) {
  const { setTasks, teamMembers } = useAppContext()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    tags: '',
    budget: '',
    status: 'todo'
  })
  const [errors, setErrors] = useState({})

  // Populate form with task data when task changes
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'medium',
        assignee: task.assignee || '',
        dueDate: task.dueDate || '',
        tags: task.tags ? task.tags.join(', ') : '',
        budget: task.budget || '',
        status: task.status || 'todo'
      })
    }
  }, [task])

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Task description is required'
    }
    
    if (!formData.assignee) {
      newErrors.assignee = 'Please select an assignee'
    }
    
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const updatedTask = {
      ...task,
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      assignee: formData.assignee,
      dueDate: formData.dueDate,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      budget: formData.budget,
      status: formData.status
    }

    // Update task in the tasks array
    setTasks(prevTasks =>
      prevTasks.map(t => t.id === task.id ? updatedTask : t)
    )

    // Reset form and close modal
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      assignee: '',
      dueDate: '',
      tags: '',
      budget: '',
      status: 'todo'
    })
    setErrors({})
    onClose()
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      assignee: '',
      dueDate: '',
      tags: '',
      budget: '',
      status: 'todo'
    })
    setErrors({})
    onClose()
  }

  if (!isOpen || !task) return null

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 20
    }}>
      <div style={{
        background: 'var(--panel)',
        borderRadius: 12,
        padding: 24,
        width: '100%',
        maxWidth: 500,
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20
        }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
            ✏️ Edit Task
          </h2>
          <button
            onClick={handleClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--muted)',
              cursor: 'pointer',
              fontSize: 18,
              padding: 4
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: 'block',
              marginBottom: 6,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Task Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.title ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none'
              }}
            />
            {errors.title && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 11,
                marginTop: 4
              }}>
                {errors.title}
              </div>
            )}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: 'block',
              marginBottom: 6,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={3}
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.description ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none',
                resize: 'vertical'
              }}
            />
            {errors.description && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 11,
                marginTop: 4
              }}>
                {errors.description}
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: 6,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--accent-2)'
              }}>
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                style={{
                  width: '100%',
                  background: 'var(--glass)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 6,
                  color: 'white',
                  padding: '8px 12px',
                  fontSize: 14,
                  outline: 'none'
                }}
              >
                <option value="low" style={{background:'var(--panel)', color:'white'}}>Low</option>
                <option value="medium" style={{background:'var(--panel)', color:'white'}}>Medium</option>
                <option value="high" style={{background:'var(--panel)', color:'white'}}>High</option>
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                marginBottom: 6,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--accent-2)'
              }}>
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                style={{
                  width: '100%',
                  background: 'var(--glass)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 6,
                  color: 'white',
                  padding: '8px 12px',
                  fontSize: 14,
                  outline: 'none'
                }}
              >
                <option value="todo" style={{background:'var(--panel)', color:'white'}}>To Do</option>
                <option value="in-progress" style={{background:'var(--panel)', color:'white'}}>In Progress</option>
                <option value="completed" style={{background:'var(--panel)', color:'white'}}>Completed</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: 'block',
              marginBottom: 6,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Assignee *
            </label>
            <select
              name="assignee"
              value={formData.assignee}
              onChange={handleChange}
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.assignee ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none'
              }}
            >
              <option value="" style={{background:'var(--panel)', color:'white'}}>Select assignee</option>
              {teamMembers.map(member => (
                <option key={member.id} value={member.name} style={{background:'var(--panel)', color:'white'}}>
                  {member.name}
                </option>
              ))}
            </select>
            {errors.assignee && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 11,
                marginTop: 4
              }}>
                {errors.assignee}
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: 6,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--accent-2)'
              }}>
                Due Date *
              </label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                style={{
                  width: '100%',
                  background: 'var(--glass)',
                  border: errors.dueDate ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 6,
                  color: 'white',
                  padding: '8px 12px',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
              {errors.dueDate && (
                <div style={{
                  color: '#ff6b6b',
                  fontSize: 11,
                  marginTop: 4
                }}>
                  {errors.dueDate}
                </div>
              )}
            </div>

            <div>
              <label style={{
                display: 'block',
                marginBottom: 6,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--accent-2)'
              }}>
                Budget
              </label>
              <input
                type="text"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="e.g., $5000"
                style={{
                  width: '100%',
                  background: 'var(--glass)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 6,
                  color: 'white',
                  padding: '8px 12px',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{
              display: 'block',
              marginBottom: 6,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., Frontend, React, UI (comma separated)"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={handleClose}
              style={{
                background: 'var(--glass)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'var(--muted)',
                padding: '10px 20px',
                fontSize: 14,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                border: 'none',
                borderRadius: 6,
                color: '#111',
                padding: '10px 20px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ✅ Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}