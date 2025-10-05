import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

export default function AddEventModal({ isOpen, onClose, selectedDate }) {
  const { addEvent, teamMembers } = useAppContext()
  const [formData, setFormData] = useState({
    title: '',
    type: 'meeting',
    date: selectedDate ? selectedDate.toISOString().split('T')[0] : '',
    time: '09:00',
    duration: 60,
    attendees: []
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Event title is required'
    }
    
    if (!formData.date) {
      newErrors.date = 'Event date is required'
    }
    
    if (!formData.time) {
      newErrors.time = 'Event time is required'
    }
    
    if (formData.duration < 15) {
      newErrors.duration = 'Duration must be at least 15 minutes'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const newEvent = {
      id: Date.now(),
      title: formData.title.trim(),
      type: formData.type,
      date: formData.date,
      time: formData.time,
      duration: parseInt(formData.duration),
      attendees: formData.attendees.length > 0 ? formData.attendees : ['All Team']
    }

    addEvent(newEvent)
    handleClose()
  }

  const handleClose = () => {
    setFormData({
      title: '',
      type: 'meeting',
      date: selectedDate ? selectedDate.toISOString().split('T')[0] : '',
      time: '09:00',
      duration: 60,
      attendees: []
    })
    setErrors({})
    onClose()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleAttendeeToggle = (memberName) => {
    setFormData(prev => ({
      ...prev,
      attendees: prev.attendees.includes(memberName)
        ? prev.attendees.filter(name => name !== memberName)
        : [...prev.attendees, memberName]
    }))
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
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Add New Event</h2>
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
              Event Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter event title..."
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                Event Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => handleChange('type', e.target.value)}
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
                <option value="meeting" style={{background:'var(--bg)', color:'white'}}>Meeting</option>
                <option value="presentation" style={{background:'var(--bg)', color:'white'}}>Presentation</option>
                <option value="review" style={{background:'var(--bg)', color:'white'}}>Review</option>
                <option value="planning" style={{background:'var(--bg)', color:'white'}}>Planning</option>
                <option value="deadline" style={{background:'var(--bg)', color:'white'}}>Deadline</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'var(--bg)',
                  border: `1px solid ${errors.date ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: 8,
                  color: 'white',
                  fontSize: 14
                }}
              />
              {errors.date && (
                <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                  {errors.date}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                Time *
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => handleChange('time', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'var(--bg)',
                  border: `1px solid ${errors.time ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: 8,
                  color: 'white',
                  fontSize: 14
                }}
              />
              {errors.time && (
                <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                  {errors.time}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                Duration (minutes)
              </label>
              <input
                type="number"
                min="15"
                max="480"
                value={formData.duration}
                onChange={(e) => handleChange('duration', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'var(--bg)',
                  border: `1px solid ${errors.duration ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: 8,
                  color: 'white',
                  fontSize: 14
                }}
              />
              {errors.duration && (
                <div style={{ color: '#ff6b6b', fontSize: 12, marginTop: 4 }}>
                  {errors.duration}
                </div>
              )}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>
              Attendees
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {teamMembers.map(member => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleAttendeeToggle(member.name)}
                  style={{
                    background: formData.attendees.includes(member.name) 
                      ? 'linear-gradient(90deg,var(--accent),var(--accent-2))'
                      : 'var(--glass)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 6,
                    color: formData.attendees.includes(member.name) ? '#111' : 'white',
                    padding: '6px 12px',
                    fontSize: 12,
                    cursor: 'pointer'
                  }}
                >
                  {member.name}
                </button>
              ))}
            </div>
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
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}