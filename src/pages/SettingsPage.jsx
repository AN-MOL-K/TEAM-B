import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import ChangePasswordModal from '../components/ChangePasswordModal'

function SettingSection({ title, children }) {
  return (
    <div className="panel" style={{padding:20,marginBottom:16}}>
      <h3 style={{margin:0,marginBottom:16,fontSize:18}}>{title}</h3>
      {children}
    </div>
  )
}

function SettingItem({ label, description, children }) {
  return (
    <div style={{
      display:'flex',
      justifyContent:'space-between',
      alignItems:'flex-start',
      padding:'12px 0',
      borderBottom:'1px solid rgba(255,255,255,0.05)',
      gap:16
    }}>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:14,fontWeight:600,marginBottom:4}}>{label}</div>
        {description && (
          <div style={{fontSize:12,color:'var(--muted)',lineHeight:1.4,wordWrap:'break-word'}}>{description}</div>
        )}
      </div>
      <div style={{flexShrink:0}}>{children}</div>
    </div>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <div 
      onClick={() => onChange(!checked)}
      style={{
        width:48,
        height:24,
        borderRadius:24,
        background: checked ? 'linear-gradient(90deg,var(--accent),var(--accent-2))' : '#2a2540',
        position:'relative',
        cursor:'pointer',
        transition:'background 0.3s ease'
      }}
    >
      <div style={{
        width:20,
        height:20,
        borderRadius:20,
        background:'white',
        position:'absolute',
        top:2,
        left: checked ? 26 : 2,
        transition:'left 0.3s ease'
      }} />
    </div>
  )
}

function Select({ value, onChange, options }) {
  return (
    <select 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        background:'var(--panel)',
        border:'1px solid rgba(255,255,255,0.1)',
        borderRadius:8,
        color:'white',
        padding:'8px 12px',
        fontSize:14,
        minWidth:120
      }}
    >
      {options.map(option => (
        <option key={option.value} value={option.value} style={{background:'var(--panel)', color:'white'}}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

function ProfileSection({ settings, onUpdate }) {
  const { currentUser } = useAppContext()
  const [profileData, setProfileData] = useState(settings)
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(settings.avatar)

  // Update parent when profileData changes
  React.useEffect(() => {
    onUpdate(profileData)
  }, [profileData, onUpdate])

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert('File size must be less than 5MB')
        return
      }
      setAvatarFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarPreview(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAvatarClick = () => {
    document.getElementById('avatar-upload').click()
  }

  return (
    <SettingSection title="👤 Profile">
      <div style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:16,alignItems:'center',marginBottom:20}}>
        <div style={{
          width:80,
          height:80,
          borderRadius:80,
          background: avatarPreview ? `url(${avatarPreview})` : 'linear-gradient(135deg,var(--accent),var(--accent-2))',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          fontSize:32,
          color:'#111',
          fontWeight:700,
          cursor:'pointer',
          border: avatarPreview ? 'none' : undefined
        }}
        onClick={handleAvatarClick}
        title="Click to change avatar"
        >
          {!avatarPreview && profileData.name[0]}
        </div>
        <div>
          <div style={{fontSize:20,fontWeight:700,marginBottom:4}}>{profileData.name}</div>
          <div style={{color:'var(--muted)',fontSize:14,marginBottom:8}}>{profileData.role}</div>
          <button 
            onClick={handleAvatarClick}
            style={{
              background:'var(--glass)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:6,
              color:'white',
              padding:'6px 12px',
              fontSize:12,
              cursor:'pointer'
            }}
          >
            Change Avatar
          </button>
          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={{display:'none'}}
          />
        </div>
      </div>

      <SettingItem label="Full Name" description="Your display name">
        <input 
          type="text"
          value={profileData.name}
          onChange={(e) => setProfileData({...profileData, name: e.target.value})}
          style={{
            background:'var(--panel)',
            border:'1px solid rgba(255,255,255,0.1)',
            borderRadius:6,
            color:'white',
            padding:'8px 12px',
            fontSize:14,
            width:200
          }}
        />
      </SettingItem>

      <SettingItem label="Email Address" description="Your contact email">
        <input 
          type="email"
          value={profileData.email}
          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
          style={{
            background:'var(--panel)',
            border:'1px solid rgba(255,255,255,0.1)',
            borderRadius:6,
            color:'white',
            padding:'8px 12px',
            fontSize:14,
            width:200
          }}
        />
      </SettingItem>

      <SettingItem label="Role" description="Your job title or position">
        <input 
          type="text"
          value={profileData.role}
          onChange={(e) => setProfileData({...profileData, role: e.target.value})}
          style={{
            background:'var(--panel)',
            border:'1px solid rgba(255,255,255,0.1)',
            borderRadius:6,
            color:'white',
            padding:'8px 12px',
            fontSize:14,
            width:200
          }}
        />
      </SettingItem>

      <SettingItem label="Timezone" description="Your local timezone">
        <Select 
          value={profileData.timezone}
          onChange={(value) => setProfileData({...profileData, timezone: value})}
          options={[
            { value: 'UTC-8', label: 'Pacific Time (UTC-8)' },
            { value: 'UTC-7', label: 'Mountain Time (UTC-7)' },
            { value: 'UTC-6', label: 'Central Time (UTC-6)' },
            { value: 'UTC-5', label: 'Eastern Time (UTC-5)' },
            { value: 'UTC+0', label: 'UTC (GMT)' },
            { value: 'UTC+1', label: 'Central European Time (UTC+1)' },
            { value: 'UTC+5:30', label: 'India Standard Time (IST)' }
          ]}
        />
      </SettingItem>
    </SettingSection>
  )
}

function NotificationSettings({ settings, onUpdate }) {
  const [notifications, setNotifications] = useState(settings)

  // Update parent when notifications change
  React.useEffect(() => {
    onUpdate(notifications)
  }, [notifications, onUpdate])

  const updateNotification = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }))
  }

  return (
    <SettingSection title="🔔 Notifications">
      <SettingItem 
        label="Task Reminders" 
        description="Get notified about upcoming deadlines"
      >
        <Toggle 
          checked={notifications.taskReminders}
          onChange={(value) => updateNotification('taskReminders', value)}
        />
      </SettingItem>

      <SettingItem 
        label="Project Updates" 
        description="Notifications when projects are updated"
      >
        <Toggle 
          checked={notifications.projectUpdates}
          onChange={(value) => updateNotification('projectUpdates', value)}
        />
      </SettingItem>

      <SettingItem 
        label="Team Messages" 
        description="Get notified of new team messages"
      >
        <Toggle 
          checked={notifications.teamMessages}
          onChange={(value) => updateNotification('teamMessages', value)}
        />
      </SettingItem>

      <SettingItem 
        label="Email Digest" 
        description="Weekly summary email"
      >
        <Toggle 
          checked={notifications.emailDigest}
          onChange={(value) => updateNotification('emailDigest', value)}
        />
      </SettingItem>

      <SettingItem 
        label="Desktop Notifications" 
        description="Show notifications on your desktop"
      >
        <Toggle 
          checked={notifications.desktopNotifications}
          onChange={(value) => updateNotification('desktopNotifications', value)}
        />
      </SettingItem>

      <SettingItem 
        label="Sound Alerts" 
        description="Play sound for notifications"
      >
        <Toggle 
          checked={notifications.soundAlerts}
          onChange={(value) => updateNotification('soundAlerts', value)}
        />
      </SettingItem>
    </SettingSection>
  )
}

function SecuritySettings({ settings, onUpdate }) {
  const { logout } = useAppContext()
  const [security, setSecurity] = useState(settings)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  // Update parent when security settings change
  React.useEffect(() => {
    onUpdate(security)
  }, [security, onUpdate])

  const updateSecurity = (key, value) => {
    setSecurity(prev => ({ ...prev, [key]: value }))
  }

  const handleDownloadData = () => {
    // Create data object with all user data
    const userData = {
      profile: {
        name: 'John Doe',
        email: 'john@team-b.com',
        role: 'Project Manager'
      },
      settings: {
        notifications: {},
        security: security
      },
      tasks: JSON.parse(localStorage.getItem('team-b-tasks') || '[]'),
      teamMembers: JSON.parse(localStorage.getItem('team-b-team-members') || '[]'),
      messages: JSON.parse(localStorage.getItem('team-b-messages') || '[]'),
      events: JSON.parse(localStorage.getItem('team-b-events') || '[]'),
      exportDate: new Date().toISOString(),
      version: '1.0'
    }

    // Create and download JSON file
    const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `team-b-data-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleClearAllData = () => {
    logout(true) // Pass true to clear all data
  }

  return (
    <SettingSection title="🔐 Security">
      <div className="settings-item">
        <SettingItem 
          label="Two-Factor Authentication" 
          description="Add an extra layer of security to your account"
        >
          <Toggle 
            checked={security.twoFactorAuth}
            onChange={(value) => updateSecurity('twoFactorAuth', value)}
          />
        </SettingItem>
      </div>

      <div className="settings-item">
        <SettingItem 
          label="Session Timeout" 
          description="Automatically log out after period of inactivity"
        >
          <Select 
            value={security.sessionTimeout}
            onChange={(value) => updateSecurity('sessionTimeout', value)}
            options={[
              { value: '1h', label: '1 hour' },
              { value: '4h', label: '4 hours' },
              { value: '8h', label: '8 hours' },
              { value: '24h', label: '24 hours' },
              { value: 'never', label: 'Never' }
            ]}
          />
        </SettingItem>
      </div>

      <div className="settings-item">
        <SettingItem 
          label="Login Notifications" 
          description="Get notified of new login attempts to your account"
        >
          <Toggle 
            checked={security.loginNotifications}
            onChange={(value) => updateSecurity('loginNotifications', value)}
          />
        </SettingItem>
      </div>

      <div style={{paddingTop:16,borderTop:'1px solid rgba(255,255,255,0.05)'}}>
        <div className="settings-buttons" style={{display:'flex',gap:12,flexWrap:'wrap'}}>
          <button 
            onClick={() => setShowPasswordModal(true)}
            style={{
              background:'#ff6b6b',
              border:'none',
              borderRadius:8,
              color:'white',
              padding:'10px 20px',
              fontSize:14,
              fontWeight:600,
              cursor:'pointer',
              minWidth:140
            }}
          >
            Change Password
          </button>
          <button 
            onClick={handleDownloadData}
            style={{
              background:'var(--glass)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:8,
              color:'white',
              padding:'10px 20px',
              fontSize:14,
              cursor:'pointer',
              minWidth:140
            }}
          >
            Download Data
          </button>
          <button 
            onClick={handleClearAllData}
            style={{
              background:'#dc3545',
              border:'none',
              borderRadius:8,
              color:'white',
              padding:'10px 20px',
              fontSize:14,
              fontWeight:600,
              cursor:'pointer',
              minWidth:140
            }}
          >
            Clear All Data
          </button>
        </div>
        
        <ChangePasswordModal 
          isOpen={showPasswordModal}
          onClose={() => setShowPasswordModal(false)}
        />
      </div>
    </SettingSection>
  )
}

function DataManagement() {
  const getStorageUsage = () => {
    const storageKeys = [
      'team-b-tasks',
      'team-b-team-members', 
      'team-b-messages',
      'team-b-events',
      'team-b-user',
      'team-b-settings'
    ]
    
    let totalSize = 0
    const breakdown = {}
    
    storageKeys.forEach(key => {
      const item = localStorage.getItem(key)
      const size = item ? new Blob([item]).size : 0
      breakdown[key] = size
      totalSize += size
    })
    
    return { totalSize, breakdown }
  }

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const { totalSize, breakdown } = getStorageUsage()

  return (
    <SettingSection title="💾 Data Management">
      <SettingItem 
        label="Storage Usage" 
        description={`Total: ${formatBytes(totalSize)} stored locally`}
      >
        <div style={{
          background:'var(--glass)',
          borderRadius:6,
          padding:8,
          fontSize:11,
          color:'var(--muted)'
        }}>
          {Object.entries(breakdown).map(([key, size]) => (
            <div key={key} style={{display:'flex',justifyContent:'space-between',marginBottom:2}}>
              <span>{key.replace('team-b-', '')}</span>
              <span>{formatBytes(size)}</span>
            </div>
          ))}
        </div>
      </SettingItem>

      <SettingItem 
        label="Auto-Save" 
        description="Automatically save changes to browser storage"
      >
        <div style={{
          color:'#00d2d3',
          fontSize:12,
          fontWeight:600
        }}>
          ✓ Enabled
        </div>
      </SettingItem>

      <SettingItem 
        label="Data Persistence" 
        description="All your data is saved locally and persists between sessions"
      >
        <div style={{
          fontSize:11,
          color:'var(--muted)'
        }}>
          Tasks, team members, messages, events, and settings are automatically saved
        </div>
      </SettingItem>
    </SettingSection>
  )
}

export default function SettingsPage() {
  const { currentUser } = useAppContext()
  
  // Centralized state for all settings
  const [originalSettings, setOriginalSettings] = useState({
    profile: {
      name: currentUser.name,
      email: 'john@team-b.com',
      role: currentUser.role,
      avatar: '',
      timezone: 'UTC-5'
    },
    notifications: {
      taskReminders: true,
      projectUpdates: true,
      teamMessages: true,
      emailDigest: false,
      desktopNotifications: true,
      soundAlerts: false
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: '4h',
      loginNotifications: true
    }
  })
  
  const [currentSettings, setCurrentSettings] = useState(originalSettings)
  const [hasChanges, setHasChanges] = useState(false)

  // Check if settings have changed
  React.useEffect(() => {
    const settingsChanged = JSON.stringify(originalSettings) !== JSON.stringify(currentSettings)
    setHasChanges(settingsChanged)
  }, [originalSettings, currentSettings])

  const handleCancel = () => {
    if (hasChanges && window.confirm('Are you sure you want to discard all changes?')) {
      setCurrentSettings(originalSettings)
      alert('Changes discarded')
    } else if (!hasChanges) {
      alert('No changes to discard')
    }
  }

  const handleSave = () => {
    if (!hasChanges) {
      alert('No changes to save')
      return
    }

    // Here you would save to API/backend
    setOriginalSettings(currentSettings)
    
    // Save to localStorage as well
    localStorage.setItem('team-b-settings', JSON.stringify(currentSettings))
    
    alert('Settings saved successfully!')
  }

  // Calculate storage usage
  const getStorageUsage = () => {
    const storageKeys = [
      'team-b-tasks',
      'team-b-team-members', 
      'team-b-messages',
      'team-b-events',
      'team-b-user',
      'team-b-settings'
    ]
    
    let totalSize = 0
    const breakdown = {}
    
    storageKeys.forEach(key => {
      const item = localStorage.getItem(key)
      const size = item ? new Blob([item]).size : 0
      breakdown[key] = size
      totalSize += size
    })
    
    return { totalSize, breakdown }
  }

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div style={{paddingBottom:40}}>
      <div style={{marginBottom:32}}>
        <h1 style={{margin:0,marginBottom:8,fontSize:32,fontWeight:700}}>Settings</h1>
        <p style={{color:'var(--muted)',fontSize:16}}>Customize your TaskFlow experience</p>
      </div>

      <div style={{display:'grid',gap:0,maxWidth:'100%'}}>
        <ProfileSection 
          settings={currentSettings.profile}
          onUpdate={(profile) => setCurrentSettings(prev => ({ ...prev, profile }))}
        />
        <NotificationSettings 
          settings={currentSettings.notifications}
          onUpdate={(notifications) => setCurrentSettings(prev => ({ ...prev, notifications }))}
        />
        <SecuritySettings 
          settings={currentSettings.security}
          onUpdate={(security) => setCurrentSettings(prev => ({ ...prev, security }))}
        />
        <DataManagement />
      </div>

      <div style={{
        display:'flex',
        gap:12,
        justifyContent:'flex-end',
        marginTop:32,
        paddingTop:20,
        borderTop:'1px solid rgba(255,255,255,0.1)',
        background:'var(--bg)',
        paddingBottom:20,
        flexWrap:'wrap'
      }}>
        <button 
          onClick={handleCancel}
          style={{
            background:'var(--glass)',
            border:'1px solid rgba(255,255,255,0.1)',
            borderRadius:8,
            color:'white',
            padding:'12px 24px',
            fontSize:14,
            cursor:'pointer',
            minWidth:120
          }}
        >
          Cancel
        </button>
        <button 
          onClick={handleSave}
          style={{
            background: hasChanges ? 'linear-gradient(90deg,var(--accent),var(--accent-2))' : 'var(--glass)',
            border: hasChanges ? 'none' : '1px solid rgba(255,255,255,0.1)',
            borderRadius:8,
            color: hasChanges ? '#111' : 'var(--muted)',
            padding:'12px 24px',
            fontSize:14,
            fontWeight:600,
            cursor: hasChanges ? 'pointer' : 'not-allowed',
            minWidth:120,
            opacity: hasChanges ? 1 : 0.5
          }}
        >
          Save Changes {hasChanges && '●'}
        </button>
      </div>
    </div>
  )
}