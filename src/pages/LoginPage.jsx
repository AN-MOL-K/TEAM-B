import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

export default function LoginPage({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  // Sample existing users data
  const existingUsers = [
    {
      email: 'john@team-b.com',
      password: 'password123',
      profile: {
        name: 'John Doe',
        role: 'Project Manager',
        avatar: '',
        timezone: 'UTC-5'
      }
    },
    {
      email: 'sarah@team-b.com',
      password: 'password123',
      profile: {
        name: 'Sarah Chen',
        role: 'UI/UX Designer',
        avatar: '',
        timezone: 'UTC-8'
      }
    },
    {
      email: 'mike@team-b.com',
      password: 'password123',
      profile: {
        name: 'Mike Johnson',
        role: 'Full Stack Developer',
        avatar: '',
        timezone: 'UTC-6'
      }
    }
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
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
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Check if user exists
      const existingUser = existingUsers.find(
        user => user.email.toLowerCase() === formData.email.toLowerCase() && 
                user.password === formData.password
      )

      if (existingUser) {
        // Existing user - load their profile
        console.log('Existing user found:', existingUser.profile.name)
        onLogin(existingUser.profile, true) // true indicates existing user
      } else {
        // New user - create profile from email
        const newUserProfile = {
          name: formData.email.split('@')[0].charAt(0).toUpperCase() + formData.email.split('@')[0].slice(1),
          role: 'Team Member',
          email: formData.email,
          avatar: '',
          timezone: 'UTC+5:30' // Default to IST
        }
        console.log('New user created:', newUserProfile.name)
        onLogin(newUserProfile, false) // false indicates new user
      }

    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' })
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

  const handleDemoLogin = (userEmail) => {
    setFormData({
      email: userEmail,
      password: 'password123'
    })
    setErrors({})
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        background: 'var(--panel)',
        borderRadius: 16,
        padding: 40,
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        {/* Logo/Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: 32
        }}>
          <div style={{
            width: 60,
            height: 60,
            borderRadius: 60,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            color: '#111',
            fontWeight: 700,
            margin: '0 auto 16px'
          }}>
            📋
          </div>
          <h1 style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 700,
            color: 'white',
            marginBottom: 8
          }}>
            Welcome to TEAM-B
          </h1>
          <p style={{
            margin: 0,
            color: 'var(--muted)',
            fontSize: 14
          }}>
            Sign in to continue to your dashboard
          </p>
        </div>

        {/* Demo Users */}
        <div style={{
          background: 'var(--glass)',
          borderRadius: 8,
          padding: 12,
          marginBottom: 24,
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{
            fontSize: 12,
            color: 'var(--muted)',
            marginBottom: 8,
            fontWeight: 600
          }}>
            Demo Users (click to auto-fill):
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {existingUsers.map(user => (
              <button
                key={user.email}
                onClick={() => handleDemoLogin(user.email)}
                style={{
                  background: 'rgba(111,75,216,0.1)',
                  border: '1px solid rgba(111,75,216,0.3)',
                  borderRadius: 4,
                  color: 'var(--accent-2)',
                  padding: '4px 8px',
                  fontSize: 10,
                  cursor: 'pointer'
                }}
              >
                {user.profile.name}
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {errors.general && (
          <div style={{
            background: 'rgba(255, 107, 107, 0.1)',
            border: '1px solid rgba(255, 107, 107, 0.3)',
            borderRadius: 8,
            color: '#ff6b6b',
            padding: 12,
            marginBottom: 20,
            fontSize: 14,
            textAlign: 'center'
          }}>
            {errors.general}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <label style={{
              display: 'block',
              marginBottom: 8,
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.email ? '2px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                color: 'white',
                padding: '12px 16px',
                fontSize: 16,
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
            />
            {errors.email && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 12,
                marginTop: 6
              }}>
                {errors.email}
              </div>
            )}
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{
              display: 'block',
              marginBottom: 8,
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--accent-2)'
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              style={{
                width: '100%',
                background: 'var(--glass)',
                border: errors.password ? '2px solid #ff6b6b' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                color: 'white',
                padding: '12px 16px',
                fontSize: 16,
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
            />
            {errors.password && (
              <div style={{
                color: '#ff6b6b',
                fontSize: 12,
                marginTop: 6
              }}>
                {errors.password}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              background: isLoading ? 'var(--glass)' : 'linear-gradient(90deg, var(--accent), var(--accent-2))',
              border: 'none',
              borderRadius: 8,
              color: isLoading ? 'var(--muted)' : '#111',
              padding: '14px 20px',
              fontSize: 16,
              fontWeight: 700,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
              transition: 'all 0.3s ease'
            }}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: 24,
          padding: '16px 0',
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }}>
          <p style={{
            margin: 0,
            color: 'var(--muted)',
            fontSize: 12
          }}>
            Don't have an account? Just sign in with any email to create one!
          </p>
        </div>
      </div>
    </div>
  )
}