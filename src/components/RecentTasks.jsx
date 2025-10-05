import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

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

function TaskCard({ task, onEdit, onDelete }) {
  const { updateTaskProgress } = useAppContext()
  const [isEditing, setIsEditing] = useState(false)

  const handleProgressChange = (e) => {
    const newProgress = parseInt(e.target.value)
    updateTaskProgress(task.id, newProgress)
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
    <div className="task-card" style={{position:'relative'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:8}}>
        <div>
          <div className="task-title" style={{marginBottom:4}}>{task.title}</div>
          <div style={{color:'var(--muted)',fontSize:12,marginBottom:6}}>{task.description}</div>
        </div>
        <div 
          style={{
            background: priorityColors[task.priority],
            color: '#111',
            padding: '2px 8px',
            borderRadius: 12,
            fontSize: 10,
            fontWeight: 600,
            textTransform: 'uppercase'
          }}
        >
          {task.priority}
        </div>
      </div>

      <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8,fontSize:12,color:'var(--muted)'}}>
        <span>📅 {formatDate(task.dueDate)}</span>
        <span>•</span>
        <span>👤 {task.assignee}</span>
        {task.budget && (
          <>
            <span>•</span>
            <span>💰 ${task.budget.toLocaleString()}</span>
          </>
        )}
        <span>•</span>
        <div 
          style={{
            background: statusColors[task.status],
            color: '#111',
            padding: '2px 6px',
            borderRadius: 8,
            fontSize: 10,
            fontWeight: 600
          }}
        >
          {task.status.replace('-', ' ')}
        </div>
      </div>

      <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:8}}>
        {task.tags.map(tag => (
          <span 
            key={tag}
            style={{
              background:'var(--glass)',
              padding:'2px 6px',
              borderRadius:6,
              fontSize:10,
              color:'var(--accent-2)'
            }}
          >
            #{tag}
          </span>
        ))}
        <div style={{marginLeft:'auto',display:'flex',gap:4}}>
          <button
            onClick={() => onEdit(task)}
            style={{
              background:'var(--glass)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:4,
              color:'var(--accent-2)',
              padding:'2px 6px',
              fontSize:10,
              cursor:'pointer',
              display:'flex',
              alignItems:'center',
              gap:2
            }}
          >
            ✏️ Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            style={{
              background:'rgba(255,107,107,0.1)',
              border:'1px solid rgba(255,107,107,0.3)',
              borderRadius:4,
              color:'#ff6b6b',
              padding:'2px 6px',
              fontSize:10,
              cursor:'pointer',
              display:'flex',
              alignItems:'center',
              gap:2
            }}
          >
            🗑️
          </button>
        </div>
      </div>

      <div style={{marginBottom:6}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
          <span style={{fontSize:12,color:'var(--muted)'}}>Progress</span>
          <span style={{fontSize:12,fontWeight:600}}>{task.progress}%</span>
        </div>
        
        {isEditing ? (
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <input 
              type="range"
              min="0"
              max="100"
              value={task.progress}
              onChange={handleProgressChange}
              style={{flex:1,height:6}}
            />
            <button 
              onClick={() => setIsEditing(false)}
              style={{
                background:'var(--accent)',
                border:'none',
                borderRadius:4,
                color:'white',
                padding:'4px 8px',
                fontSize:10,
                cursor:'pointer'
              }}
            >
              ✓
            </button>
          </div>
        ) : (
          <div 
            style={{
              height:8,
              background:'#2a2540',
              borderRadius:6,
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
                borderRadius:6,
                transition:'width 0.3s ease'
              }} 
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default function RecentTasks(){
  const { filteredTasks, searchQuery, setCurrentView, deleteTask, setSelectedTaskForEdit } = useAppContext()
  const [filter, setFilter] = useState('all')
  
  const getFilteredTasks = () => {
    let tasks = filteredTasks
    
    if (filter !== 'all') {
      tasks = tasks.filter(task => task.status === filter)
    }
    
    return tasks.slice(0, 5) // Show only 5 recent tasks
  }

  const filteredTaskList = getFilteredTasks()

  const handleViewAll = () => {
    setCurrentView('My Task')
  }

  const handleEdit = (task) => {
    setSelectedTaskForEdit(task)
    setCurrentView('My Task') // Navigate to task view where edit modal will open
  }

  const handleDelete = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId)
    }
  }

  return (
    <section className="recent panel">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
        <h3 style={{margin:0}}>Recent Tasks</h3>
        <div style={{display:'flex',gap:8}}>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              background:'var(--glass)',
              border:'none',
              borderRadius:6,
              color:'white',
              padding:'4px 8px',
              fontSize:12
            }}
          >
            <option value="all" style={{background:'var(--panel)', color:'white'}}>All</option>
            <option value="todo" style={{background:'var(--panel)', color:'white'}}>To Do</option>
            <option value="in-progress" style={{background:'var(--panel)', color:'white'}}>In Progress</option>
            <option value="completed" style={{background:'var(--panel)', color:'white'}}>Completed</option>
          </select>
          <button 
            onClick={handleViewAll}
            className="pill" 
            style={{fontSize:12,padding:'6px 12px',cursor:'pointer'}}
          >
            View All ({filteredTasks.length})
          </button>
        </div>
      </div>

      {searchQuery && (
        <div style={{marginBottom:12,fontSize:12,color:'var(--muted)'}}>
          Showing results for "{searchQuery}" ({filteredTaskList.length} found)
        </div>
      )}

      {filteredTaskList.length === 0 ? (
        <div style={{textAlign:'center',padding:40,color:'var(--muted)'}}>
          <div style={{fontSize:32,marginBottom:8}}>📋</div>
          <div>No tasks found</div>
          {searchQuery && <div style={{fontSize:12}}>Try adjusting your search</div>}
        </div>
      ) : (
        filteredTaskList.map(task => (
          <TaskCard key={task.id} task={task} onEdit={handleEdit} onDelete={handleDelete} />
        ))
      )}
    </section>
  )
}
