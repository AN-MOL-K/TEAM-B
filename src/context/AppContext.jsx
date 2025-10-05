import React, { createContext, useContext, useState, useEffect } from 'react'

// Sample data
const sampleTasks = [
  {
    id: 1,
    title: 'Task Manager Dashboard',
    description: 'Design and implement the main dashboard UI with modern styling',
    status: 'in-progress',
    progress: 65,
    priority: 'high',
    assignee: 'John Doe',
    dueDate: '2025-10-15',
    tags: ['UI/UX', 'Frontend', 'React'],
    createdAt: '2025-10-01'
  },
  {
    id: 2,
    title: 'Banking App Design',
    description: 'Create mobile-first banking application interface',
    status: 'in-progress',
    progress: 30,
    priority: 'medium',
    assignee: 'Sarah Chen',
    dueDate: '2025-10-20',
    tags: ['Mobile', 'Finance', 'Design'],
    createdAt: '2025-09-28'
  },
  {
    id: 3,
    title: 'Music Dashboard Website',
    description: 'Build responsive music streaming dashboard',
    status: 'completed',
    progress: 100,
    priority: 'low',
    assignee: 'Mike Johnson',
    dueDate: '2025-10-07',
    tags: ['Web', 'Music', 'Dashboard'],
    createdAt: '2025-09-25'
  },
  {
    id: 4,
    title: 'API Integration',
    description: 'Integrate REST APIs for data fetching and user authentication',
    status: 'todo',
    progress: 0,
    priority: 'high',
    assignee: 'Alex Rivera',
    dueDate: '2025-10-25',
    tags: ['Backend', 'API', 'Auth'],
    createdAt: '2025-10-03'
  },
  {
    id: 5,
    title: 'Performance Optimization',
    description: 'Optimize app performance and implement lazy loading',
    status: 'completed',
    progress: 100,
    priority: 'medium',
    assignee: 'Emma Wilson',
    dueDate: '2025-10-05',
    tags: ['Performance', 'Optimization'],
    createdAt: '2025-09-30'
  }
]

const sampleTeamMembers = [
  { id: 1, name: 'John Doe', role: 'Project Manager', avatar: '👨‍💻', status: 'online', department: 'Development' },
  { id: 2, name: 'Sarah Chen', role: 'UI/UX Designer', avatar: '👩‍🎨', status: 'online', department: 'Design' },
  { id: 3, name: 'Mike Johnson', role: 'Full Stack Developer', avatar: '👨‍💼', status: 'away', department: 'Development' },
  { id: 4, name: 'Alex Rivera', role: 'Backend Developer', avatar: '👩‍💻', status: 'online', department: 'Development' },
  { id: 5, name: 'Emma Wilson', role: 'DevOps Engineer', avatar: '👩‍🔧', status: 'offline', department: 'Development' }
]

const sampleMessages = [
  {
    id: 1,
    sender: 'Sarah Chen',
    message: 'Hey team! I just uploaded the new design mockups for review.',
    timestamp: '2025-10-05T15:30:00Z',
    unread: true
  },
  {
    id: 2,
    sender: 'Mike Johnson',
    message: 'The music dashboard is ready for testing. Please check it out!',
    timestamp: '2025-10-05T14:15:00Z',
    unread: true
  },
  {
    id: 3,
    sender: 'Alex Rivera',
    message: 'API documentation has been updated. Let me know if you need clarification.',
    timestamp: '2025-10-05T12:45:00Z',
    unread: false
  }
]

const sampleEvents = [
  {
    id: 1,
    title: 'Team Standup',
    type: 'meeting',
    date: '2025-10-15',
    time: '09:00',
    duration: 30,
    attendees: ['John Doe', 'Sarah Chen', 'Mike Johnson']
  },
  {
    id: 2,
    title: 'Design Review',
    type: 'review',
    date: '2025-10-15',
    time: '14:00',
    duration: 60,
    attendees: ['Sarah Chen', 'Alex Rivera']
  },
  {
    id: 3,
    title: 'Project Deadline',
    type: 'deadline',
    date: '2025-10-18',
    time: '23:59',
    duration: 0,
    attendees: ['All Team']
  }
]

const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])
  const [teamMembers, setTeamMembers] = useState([])
  const [messages, setMessages] = useState([])
  const [events, setEvents] = useState([])
  const [currentUser, setCurrentUser] = useState(null) // Changed to null for login state
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentView, setCurrentView] = useState('Dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTaskForEdit, setSelectedTaskForEdit] = useState(null)

  // Load all data from localStorage on initial load
  React.useEffect(() => {
    const loadFromStorage = (key, defaultData, setter) => {
      try {
        const saved = localStorage.getItem(key)
        if (saved) {
          setter(JSON.parse(saved))
        } else {
          setter(defaultData)
          localStorage.setItem(key, JSON.stringify(defaultData))
        }
      } catch (error) {
        console.error(`Error loading ${key}:`, error)
        setter(defaultData)
      }
    }

    // Load all application data
    loadFromStorage('team-b-tasks', sampleTasks, setTasks)
    loadFromStorage('team-b-team-members', sampleTeamMembers, setTeamMembers)
    loadFromStorage('team-b-messages', sampleMessages, setMessages)
    loadFromStorage('team-b-events', sampleEvents, setEvents)
    
    // Load user session
    const savedUser = localStorage.getItem('team-b-user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setCurrentUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Error loading user session:', error)
        localStorage.removeItem('team-b-user')
      }
    }

    // Load last view
    const savedView = localStorage.getItem('team-b-current-view')
    if (savedView) {
      setCurrentView(savedView)
    }

    // Load last search query
    const savedSearch = localStorage.getItem('team-b-search-query')
    if (savedSearch) {
      setSearchQuery(JSON.parse(savedSearch))
    }
  }, [])

  // Function to save data to localStorage
  const saveToStorage = (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error(`Error saving ${key}:`, error)
    }
  }

  // Auto-save tasks when they change
  React.useEffect(() => {
    if (tasks.length > 0) {
      saveToStorage('team-b-tasks', tasks)
    }
  }, [tasks])

  // Auto-save team members when they change
  React.useEffect(() => {
    if (teamMembers.length > 0) {
      saveToStorage('team-b-team-members', teamMembers)
    }
  }, [teamMembers])

  // Auto-save messages when they change
  React.useEffect(() => {
    if (messages.length > 0) {
      saveToStorage('team-b-messages', messages)
    }
  }, [messages])

  // Auto-save events when they change
  React.useEffect(() => {
    if (events.length > 0) {
      saveToStorage('team-b-events', events)
    }
  }, [events])

  // Auto-save current view
  React.useEffect(() => {
    saveToStorage('team-b-current-view', currentView)
  }, [currentView])

  // Auto-save search query  
  React.useEffect(() => {
    if (searchQuery) {
      saveToStorage('team-b-search-query', searchQuery)
    }
  }, [searchQuery])

  // Function to generate avatar based on name
  const generateAvatar = (name) => {
    const avatars = ['👨‍💻', '👩‍💻', '👨‍💼', '👩‍💼', '👨‍🎨', '👩‍🎨', '👨‍🔧', '👩‍🔧', '👨‍🚀', '👩‍🚀']
    const index = name.length % avatars.length
    return avatars[index]
  }

  // Function to determine department based on role
  const getDepartmentFromRole = (role) => {
    const roleLower = role.toLowerCase()
    if (roleLower.includes('design') || roleLower.includes('ui') || roleLower.includes('ux')) {
      return 'Design'
    } else if (roleLower.includes('develop') || roleLower.includes('engineer') || roleLower.includes('backend') || roleLower.includes('frontend')) {
      return 'Development'
    } else {
      return 'Marketing' // Default department changed to Marketing
    }
  }

  // Function to add new team member
  const addTeamMember = (userProfile) => {
    const department = getDepartmentFromRole(userProfile.role)
    
    const newMember = {
      id: Date.now(),
      name: userProfile.name,
      role: userProfile.role,
      avatar: generateAvatar(userProfile.name),
      status: 'online',
      department: department
    }
    
    setTeamMembers(prevMembers => {
      const updatedMembers = [...prevMembers, newMember]
      localStorage.setItem('team-b-team-members', JSON.stringify(updatedMembers))
      return updatedMembers
    })
    
    console.log(`Added ${newMember.name} to ${department} team`)
    return newMember
  }

  // Check if user is already a team member
  const isExistingTeamMember = (userName) => {
    return teamMembers.some(member => member.name.toLowerCase() === userName.toLowerCase())
  }

  // Login function
  const login = (userProfile, isExistingUser) => {
    setCurrentUser(userProfile)
    setIsAuthenticated(true)
    localStorage.setItem('team-b-user', JSON.stringify(userProfile))
    
    // Add to team members if not already present
    if (!isExistingTeamMember(userProfile.name)) {
      const newMember = addTeamMember(userProfile)
      console.log('Added new team member:', newMember.name)
    }
    
    if (isExistingUser) {
      console.log('Welcome back,', userProfile.name)
    } else {
      console.log('Welcome to TEAM-B,', userProfile.name, '- You have been added to the team!')
    }
  }

  // Logout function  
  // Logout function with data clearing options
  const logout = (clearAllData = false) => {
    if (clearAllData) {
      // Clear all application data
      if (window.confirm('This will delete all tasks, messages, and team data. Are you sure?')) {
        localStorage.clear()
        setTasks(sampleTasks)
        setTeamMembers(sampleTeamMembers)
        setMessages(sampleMessages)
        setEvents(sampleEvents)
        saveToStorage('team-b-tasks', sampleTasks)
        saveToStorage('team-b-team-members', sampleTeamMembers)
        saveToStorage('team-b-messages', sampleMessages)
        saveToStorage('team-b-events', sampleEvents)
      } else {
        return // User cancelled
      }
    } else {
      // Just clear user session
      localStorage.removeItem('team-b-user')
      localStorage.removeItem('team-b-settings')
      localStorage.removeItem('team-b-current-view')
    }
    
    setCurrentUser(null)
    setIsAuthenticated(false)
    setCurrentView('Dashboard')
  }

  // Calculated statistics
  const stats = {
    completed: tasks.filter(task => task.status === 'completed').length,
    inProgress: tasks.filter(task => task.status === 'in-progress').length,
    total: tasks.length,
    teamSize: teamMembers.length
  }

  // Filter tasks based on search
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  // Update task progress
  const updateTaskProgress = (taskId, newProgress) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { 
              ...task, 
              progress: newProgress,
              status: newProgress === 100 ? 'completed' : task.status === 'completed' ? 'in-progress' : task.status
            }
          : task
      )
    )
  }

  // Add new task
  const addTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks, newTask])
  }

  // Delete task
  const deleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId))
  }

  // Mark message as read
  const markMessageAsRead = (messageId) => {
    setMessages(prevMessages =>
      prevMessages.map(msg =>
        msg.id === messageId ? { ...msg, unread: false } : msg
      )
    )
  }

  // Add new event
  const addEvent = (newEvent) => {
    setEvents(prevEvents => [...prevEvents, newEvent])
  }

  // Delete event
  const deleteEvent = (eventId) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId))
  }

  // Get events for a specific date
  const getEventsForDate = (date) => {
    const dateString = date.toISOString().split('T')[0]
    return events.filter(event => event.date === dateString)
  }

  const value = {
    tasks,
    setTasks,
    teamMembers,
    setTeamMembers,
    addTeamMember,
    isExistingTeamMember,
    messages,
    setMessages,
    events,
    setEvents,
    currentUser,
    setCurrentUser,
    isAuthenticated,
    login,
    logout,
    currentView,
    setCurrentView,
    searchQuery,
    setSearchQuery,
    selectedTaskForEdit,
    setSelectedTaskForEdit,
    stats,
    filteredTasks,
    updateTaskProgress,
    addTask,
    deleteTask,
    markMessageAsRead,
    addEvent,
    deleteEvent,
    getEventsForDate
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}