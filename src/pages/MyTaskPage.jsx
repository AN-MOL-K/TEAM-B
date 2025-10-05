import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import AddTaskModal from '../components/AddTaskModal'
import EditTaskModal from '../components/EditTaskModal'

const priorityColors = {
  high: '#ff6b6b',
  medium: '#feca57',
  low: '#48dbfb'
}

const statusColors = {
  'completed': '#00d2d3',
  'in-progress': '#ff9ff3',
  'todo': '#54a0ff'
}

function TaskFilters({ filter, setFilter, sortBy, setSortBy, onAddTask }) {
  return (
    <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:20}}>
      <select 
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          background:'var(--panel)',
          border:'1px solid rgba(255,255,255,0.1)',
          borderRadius:8,
          color:'white',
          padding:'8px 12px',
          fontSize:14
        }}
      >
        <option value="all">All Tasks</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select 
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        style={{
          background:'var(--panel)',
          border:'1px solid rgba(255,255,255,0.1)',
          borderRadius:8,
          color:'white',
          padding:'8px 12px',
          fontSize:14
        }}
      >
        <option value="dueDate">Sort by Due Date</option>
        <option value="priority">Sort by Priority</option>
        <option value="progress">Sort by Progress</option>
        <option value="created">Sort by Created</option>
      </select>

      <button 
        onClick={onAddTask}
        style={{
          background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
          border:'none',
          borderRadius:8,
          color:'#111',
          padding:'8px 16px',
          fontSize:14,
          fontWeight:600,
          cursor:'pointer'
        }}
      >
        ➕ Add New Task
      </button>
    </div>
  )
}

function TaskCard({ task, onProgressChange, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleProgressChange = (e) => {
    const newProgress = parseInt(e.target.value)
    onProgressChange(task.id, newProgress)
  }

  const handleDelete = () => {
    onDeleteTask(task.id)
    setShowDeleteConfirm(false)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="panel" style={{marginBottom:16,padding:20,position:'relative'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
        <div style={{flex:1}}>
          <h3 style={{margin:0,marginBottom:8,fontSize:18}}>{task.title}</h3>
          <p style={{color:'var(--muted)',fontSize:14,marginBottom:12,lineHeight:1.5}}>{task.description}</p>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <div 
            style={{
              background: priorityColors[task.priority],
              color: '#111',
              padding: '4px 12px',
              borderRadius: 16,
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase'
            }}
          >
            {task.priority}
          </div>
          <div 
            style={{
              background: statusColors[task.status],
              color: '#111',
              padding: '4px 12px',
              borderRadius: 16,
              fontSize: 12,
              fontWeight: 600
            }}
          >
            {task.status.replace('-', ' ')}
          </div>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            style={{
              background: '#ff6b6b',
              border: 'none',
              borderRadius: 6,
              color: 'white',
              padding: '4px 8px',
              fontSize: 12,
              cursor: 'pointer'
            }}
          >
            🗑️
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div style={{
          position: 'absolute',
          top: 16,
          right: 16,
          background: 'var(--panel)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 8,
          padding: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          zIndex: 10
        }}>
          <div style={{fontSize:12,marginBottom:8}}>Delete this task?</div>
          <div style={{display:'flex',gap:6}}>
            <button
              onClick={handleDelete}
              style={{
                background: '#ff6b6b',
                border: 'none',
                borderRadius: 4,
                color: 'white',
                padding: '4px 8px',
                fontSize: 11,
                cursor: 'pointer'
              }}
            >
              Yes
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              style={{
                background: 'var(--glass)',
                border: 'none',
                borderRadius: 4,
                color: 'white',
                padding: '4px 8px',
                fontSize: 11,
                cursor: 'pointer'
              }}
            >
              No
            </button>
          </div>
        </div>
      )}

      <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:16,fontSize:14,color:'var(--muted)'}}>
        <span>📅 Due: {formatDate(task.dueDate)}</span>
        <span>👤 {task.assignee}</span>
        <span>📅 Created: {formatDate(task.createdAt)}</span>
      </div>

      <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:16}}>
        {task.tags.map(tag => (
          <span 
            key={tag}
            style={{
              background:'var(--glass)',
              padding:'4px 8px',
              borderRadius:8,
              fontSize:12,
              color:'var(--accent-2)'
            }}
          >
            #{tag}
          </span>
        ))}
      </div>

      <div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <span style={{fontSize:14,color:'var(--muted)'}}>Progress</span>
          <span style={{fontSize:14,fontWeight:600}}>{task.progress}%</span>
        </div>
        
        {isEditing ? (
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <input 
              type="range"
              min="0"
              max="100"
              value={task.progress}
              onChange={handleProgressChange}
              style={{flex:1,height:8}}
            />
            <button 
              onClick={() => setIsEditing(false)}
              style={{
                background:'var(--accent)',
                border:'none',
                borderRadius:6,
                color:'white',
                padding:'6px 12px',
                fontSize:12,
                cursor:'pointer'
              }}
            >
              ✓ Done
            </button>
          </div>
        ) : (
          <div 
            style={{
              height:12,
              background:'#2a2540',
              borderRadius:8,
              cursor:'pointer',
              position:'relative'
            }}
            onClick={() => setIsEditing(true)}
          >
            <div 
              style={{
                width:`${task.progress}%`,
                height:'100%',
                background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
                borderRadius:8,
                transition:'width 0.3s ease'
              }} 
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default function MyTaskPage() {
  const { tasks, updateTaskProgress, deleteTask, searchQuery, selectedTaskForEdit, setSelectedTaskForEdit } = useAppContext()
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('dueDate')
  const [showAddModal, setShowAddModal] = useState(false)

  const getFilteredAndSortedTasks = () => {
    let filteredTasks = tasks.filter(task => {
      const matchesFilter = filter === 'all' || task.status === filter
      const matchesSearch = searchQuery === '' || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      return matchesFilter && matchesSearch
    })

    // Sort tasks
    filteredTasks.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          return priorityOrder[b.priority] - priorityOrder[a.priority]
        case 'progress':
          return b.progress - a.progress
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt)
        case 'dueDate':
        default:
          return new Date(a.dueDate) - new Date(b.dueDate)
      }
    })

    return filteredTasks
  }

  const filteredTasks = getFilteredAndSortedTasks()

  return (
    <div>
      <div style={{marginBottom:24}}>
        <h1 style={{margin:0,marginBottom:8,fontSize:32,fontWeight:700}}>My Tasks</h1>
        <p style={{color:'var(--muted)',fontSize:16}}>Manage and track your personal tasks</p>
      </div>

      <TaskFilters 
        filter={filter} 
        setFilter={setFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onAddTask={() => setShowAddModal(true)}
      />

      <div style={{marginBottom:20}}>
        <div style={{fontSize:14,color:'var(--muted)'}}>
          Showing {filteredTasks.length} of {tasks.length} tasks
          {searchQuery && ` matching "${searchQuery}"`}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="panel" style={{textAlign:'center',padding:60}}>
          <div style={{fontSize:48,marginBottom:16}}>📋</div>
          <h3 style={{margin:0,marginBottom:8}}>No tasks found</h3>
          <p style={{color:'var(--muted)',marginBottom:20}}>
            {searchQuery ? 'Try adjusting your search or filter' : 'Create your first task to get started'}
          </p>
          <button 
            onClick={() => setShowAddModal(true)}
            style={{
              background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
              border:'none',
              borderRadius:8,
              color:'#111',
              padding:'12px 24px',
              fontSize:14,
              fontWeight:600,
              cursor:'pointer'
            }}
          >
            ➕ Add New Task
          </button>
        </div>
      ) : (
        filteredTasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onProgressChange={updateTaskProgress}
            onDeleteTask={deleteTask}
          />
        ))
      )}

      <AddTaskModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      <EditTaskModal 
        isOpen={!!selectedTaskForEdit}
        onClose={() => setSelectedTaskForEdit(null)}
        task={selectedTaskForEdit}
      />
    </div>
  )
}