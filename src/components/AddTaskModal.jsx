import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

export default function AddTaskModal({ isOpen, onClose }) {
  const { addTask, teamMembers } = useAppContext()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    tags: '',
    budget: ''
  })
  const [errors, setErrors] = useState({})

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

    const newTask = {
      id: Date.now(), // Simple ID generation
      title: formData.title.trim(),
      description: formData.description.trim(),
      status: 'todo',
      progress: 0,
      priority: formData.priority,
      assignee: formData.assignee,
      dueDate: formData.dueDate,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      budget: formData.budget ? parseFloat(formData.budget) : null,
      createdAt: new Date().toISOString().split('T')[0]
    }

    addTask(newTask)
    handleClose()
  }

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      assignee: '',
      dueDate: '',
      tags: '',
      budget: ''
    })
    setErrors({})
    onClose()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  if (!isOpen) return null

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'var(--panel)',
        borderRadius: 12,
        padding: 24,
        width: '90%',
        maxWidth: 500,
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Add New Task</h2>
          <button
            onClick={handleClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--muted)',
              fontSize: 24,
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
              Task Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter task title..."
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg)',
                border: `1px solid ${errors.title ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: 8,
                color: 'white',
                fontSize: 14
              }}
            />
            {errors.title && (
              <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                {errors.title}
              </div>
            )}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Describe the task..."
              rows={3}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg)',
                border: `1px solid ${errors.description ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: 8,
                color: 'white',
                fontSize: 14,
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
            />
            {errors.description && (
              <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                {errors.description}
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'var(--bg)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8,
                  color: 'white',
                  fontSize: 14
                }}
              >
                <option value="low" style={{background:'var(--bg)', color:'white'}}>Low</option>
                <option value="medium" style={{background:'var(--bg)', color:'white'}}>Medium</option>
                <option value="high" style={{background:'var(--bg)', color:'white'}}>High</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                Due Date *
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleChange('dueDate', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'var(--bg)',
                  border: `1px solid ${errors.dueDate ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: 8,
                  color: 'white',
                  fontSize: 14
                }}
              />
              {errors.dueDate && (
                <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                  {errors.dueDate}
                </div>
              )}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
              Assignee *
            </label>
            <select
              value={formData.assignee}
              onChange={(e) => handleChange('assignee', e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg)',
                border: `1px solid ${errors.assignee ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: 8,
                color: 'white',
                fontSize: 14
              }}
            >
              <option value="" style={{background:'var(--bg)', color:'white'}}>Select assignee...</option>
              {teamMembers.map(member => (
                <option key={member.id} value={member.name} style={{background:'var(--bg)', color:'white'}}>
                  {member.name}
                </option>
              ))}
            </select>
            {errors.assignee && (
              <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                {errors.assignee}
              </div>
            )}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => handleChange('tags', e.target.value)}
              placeholder="e.g., Frontend, React, UI/UX"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                color: 'white',
                fontSize: 14
              }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
              Budget (optional)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.budget}
              onChange={(e) => handleChange('budget', e.target.value)}
              placeholder="e.g., 1500.00"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--bg)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                color: 'white',
                fontSize: 14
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
                borderRadius: 8,
                color: 'white',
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
                background: 'linear-gradient(90deg,var(--accent),var(--accent-2))',
                border: 'none',
                borderRadius: 8,
                color: '#111',
                padding: '10px 20px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}