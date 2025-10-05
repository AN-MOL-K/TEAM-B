import React, { useState } from 'react'

export default function ChangePasswordModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.currentPassword) {
      newErrors.currentPassword = 'Current password is required'
    }
    
    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required'
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password'
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    if (formData.currentPassword === formData.newPassword) {
      newErrors.newPassword = 'New password must be different from current password'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Here you would make an actual API call to change password
      alert('Password changed successfully!')
      
      // Reset form
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
      setErrors({})
      onClose()
    } catch (error) {
      setErrors({ general: 'Failed to change password. Please try again.' })
    } finally {
      setIsLoading(false)
    }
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
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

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
        maxWidth: 400,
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
            🔐 Change Password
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

        {errors.general && (
          <div style={{
            background: 'rgba(255, 107, 107, 0.1)',
            border: '1px solid rgba(255, 107, 107, 0.3)',
            borderRadius: 6,
            color: '#ff6b6b',
            padding: 12,
            marginBottom: 16,
            fontSize: 14
          }}>
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: 'block',
              marginBottom: 6,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Current Password *
            </label>
            <input
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              placeholder="Enter your current password"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.currentPassword ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none'
              }}
            />
            {errors.currentPassword && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 11,
                marginTop: 4
              }}>
                {errors.currentPassword}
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
              New Password *
            </label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter your new password"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.newPassword ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none'
              }}
            />
            {errors.newPassword && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 11,
                marginTop: 4
              }}>
                {errors.newPassword}
              </div>
            )}
            <div style={{
              fontSize: 10,
              color: 'var(--muted)',
              marginTop: 4
            }}>
              Must be at least 8 characters long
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
              Confirm New Password *
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your new password"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.confirmPassword ? '1px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'white',
                padding: '8px 12px',
                fontSize: 14,
                outline: 'none'
              }}
            />
            {errors.confirmPassword && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 11,
                marginTop: 4
              }}>
                {errors.confirmPassword}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              style={{
                background: 'var(--glass)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 6,
                color: 'var(--muted)',
                padding: '10px 20px',
                fontSize: 14,
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.5 : 1
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              style={{
                background: isLoading ? 'var(--glass)' : '#ff6b6b',
                border: 'none',
                borderRadius: 6,
                color: isLoading ? 'var(--muted)' : 'white',
                padding: '10px 20px',
                fontSize: 14,
                fontWeight: 600,
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.5 : 1
              }}
            >
              {isLoading ? 'Changing...' : 'Change Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}