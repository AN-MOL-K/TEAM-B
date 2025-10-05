import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { useTimer, useCurrentTime } from '../hooks/useTimer'

function Timer(){
  const { time, formattedTime, isRunning, start, pause, reset } = useTimer(0) // Start from 0
  const [currentTask, setCurrentTask] = useState(null)
  const { tasks } = useAppContext()

  const handleTaskSelect = (task) => {
    setCurrentTask(task)
    reset() // Reset timer when switching tasks
  }

  const handleComplete = () => {
    if (currentTask && time > 0) {
      // Here you could save the time spent to the task
      alert(`Task "${currentTask.title}" completed in ${formattedTime}!`)
      setCurrentTask(null)
      reset()
    }
  }

  return (
    <div className="panel">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{fontWeight:700,display:'flex',alignItems:'center',gap:8}}>
          ⏰ Timer
          <div style={{
            width:8,
            height:8,
            borderRadius:8,
            background: isRunning ? '#00d2d3' : '#ff6b6b'
          }} />
        </div>
        <div style={{color:'var(--accent-2)',fontSize:18,fontWeight:600}}>
          {formattedTime}
        </div>
      </div>

      {/* Current Task Display */}
      {currentTask && (
        <div style={{
          background:'var(--glass)',
          borderRadius:6,
          padding:8,
          marginBottom:8,
          fontSize:12
        }}>
          <div style={{color:'var(--muted)',marginBottom:2}}>Working on:</div>
          <div style={{fontWeight:600,color:'var(--accent-2)'}}>{currentTask.title}</div>
        </div>
      )}

      {/* Task Selection */}
      {!currentTask && (
        <div style={{marginBottom:8}}>
          <div style={{fontSize:11,color:'var(--muted)',marginBottom:4}}>Select a task to track:</div>
          <select 
            onChange={(e) => {
              const task = tasks.find(t => t.id === parseInt(e.target.value))
              if (task) handleTaskSelect(task)
            }}
            style={{
              width:'100%',
              background:'var(--panel)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:4,
              color:'white',
              padding:'4px 6px',
              fontSize:11
            }}
          >
            <option value="" style={{background:'var(--panel)', color:'white'}}>Choose task...</option>
            {tasks.filter(t => t.status !== 'completed').map(task => (
              <option key={task.id} value={task.id} style={{background:'var(--panel)', color:'white'}}>{task.title}</option>
            ))}
          </select>
        </div>
      )}
      
      <div style={{display:'flex',gap:6,marginTop:8}}>
        <button 
          onClick={isRunning ? pause : start}
          disabled={!currentTask}
          style={{
            flex:1,
            background: !currentTask ? 'var(--glass)' : 
                       isRunning ? 'linear-gradient(90deg, #ff6b6b, #ff8e53)' : 'linear-gradient(90deg,var(--accent),var(--accent-2))',
            border:'none',
            borderRadius:6,
            color: !currentTask ? 'var(--muted)' : '#111',
            padding:'6px 12px',
            fontSize:12,
            fontWeight:600,
            cursor: !currentTask ? 'not-allowed' : 'pointer',
            opacity: !currentTask ? 0.5 : 1
          }}
        >
          {isRunning ? '⏸️ Pause' : '▶️ Start'}
        </button>
        <button 
          onClick={reset}
          style={{
            background:'var(--glass)',
            border:'none',
            borderRadius:6,
            color:'var(--muted)',
            padding:'6px 8px',
            fontSize:12,
            cursor:'pointer'
          }}
        >
          🔄
        </button>
      </div>

      {/* Complete Task Button */}
      {currentTask && time > 0 && (
        <button 
          onClick={handleComplete}
          style={{
            width:'100%',
            background:'linear-gradient(90deg, #00d2d3, #48dbfb)',
            border:'none',
            borderRadius:6,
            color:'#111',
            padding:'8px',
            fontSize:11,
            fontWeight:600,
            cursor:'pointer',
            marginTop:8
          }}
        >
          ✅ Complete Task ({formattedTime})
        </button>
      )}

      {/* Time Summary */}
      {time > 0 && (
        <div style={{
          fontSize:10,
          color:'var(--muted)',
          textAlign:'center',
          marginTop:6
        }}>
          {time < 60 ? `${time} seconds` : 
           time < 3600 ? `${Math.floor(time/60)} minutes` : 
           `${Math.floor(time/3600)}h ${Math.floor((time%3600)/60)}m`} tracked
        </div>
      )}
    </div>
  )
}

function Calendar(){
  const currentTime = useCurrentTime()
  const [selectedDate, setSelectedDate] = useState(new Date())
  
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }
  
  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }
  
  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(selectedDate)
    const firstDay = getFirstDayOfMonth(selectedDate)
    const today = currentTime.getDate()
    const currentMonth = currentTime.getMonth()
    const currentYear = currentTime.getFullYear()
    
    const days = []
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} style={{width:28,height:28}} />)
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === today && 
                     selectedDate.getMonth() === currentMonth && 
                     selectedDate.getFullYear() === currentYear
      
      days.push(
        <div 
          key={day}
          style={{
            width:28,
            height:28,
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            borderRadius:6,
            fontSize:12,
            cursor:'pointer',
            background: isToday ? 'linear-gradient(90deg,var(--accent),var(--accent-2))' : 'transparent',
            color: isToday ? '#111' : 'inherit',
            fontWeight: isToday ? 600 : 400
          }}
        >
          {day}
        </div>
      )
    }
    
    return days
  }

  return (
    <div className="panel" style={{marginTop:12}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{fontWeight:700}}>📅 {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}</div>
        <div style={{display:'flex',gap:4}}>
          <button 
            onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))}
            style={{background:'none',border:'none',color:'var(--muted)',cursor:'pointer'}}
          >
            ←
          </button>
          <button 
            onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))}
            style={{background:'none',border:'none',color:'var(--muted)',cursor:'pointer'}}
          >
            →
          </button>
        </div>
      </div>
      
      <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:2,fontSize:10,color:'var(--muted)',marginBottom:4}}>
        {['S','M','T','W','T','F','S'].map((day, index) => (
          <div key={`day-header-${index}`} style={{textAlign:'center',padding:4}}>{day}</div>
        ))}
      </div>
      
      <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:2}}>
        {renderCalendarDays()}
      </div>
    </div>
  )
}

function Messages(){
  const { messages, markMessageAsRead, setMessages, currentUser } = useAppContext()
  const [newMessage, setNewMessage] = useState('')
  
  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        sender: currentUser.name,
        message: newMessage.trim(),
        timestamp: new Date().toISOString(),
        unread: false
      }
      setMessages(prevMessages => [...prevMessages, message])
      setNewMessage('')
    }
  }

  return (
    <div className="panel" style={{marginTop:12}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{fontWeight:700}}>💬 Messages</div>
        <div style={{
          background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
          color:'#111',
          borderRadius:12,
          width:20,
          height:20,
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          fontSize:10,
          fontWeight:600
        }}>
          {messages.filter(m => m.unread).length}
        </div>
      </div>
      
      <div style={{maxHeight:200,overflowY:'auto'}}>
        {messages.map(message => (
          <div 
            key={message.id}
            style={{
              padding:8,
              borderRadius:8,
              marginBottom:6,
              background: message.unread ? 'rgba(111,75,216,0.1)' : 'transparent',
              borderLeft: message.unread ? '3px solid var(--accent)' : '3px solid transparent',
              cursor:'pointer'
            }}
            onClick={() => markMessageAsRead(message.id)}
          >
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:2}}>
              <div style={{fontSize:12,fontWeight:600,color:message.unread ? 'white' : 'var(--muted)'}}>
                {message.sender}
              </div>
              <div style={{fontSize:10,color:'var(--muted)'}}>
                {formatMessageTime(message.timestamp)}
              </div>
            </div>
            <div style={{fontSize:11,color:'var(--muted)',lineHeight:1.4}}>
              {message.message}
            </div>
            {message.unread && (
              <div style={{
                width:6,
                height:6,
                borderRadius:6,
                background:'var(--accent)',
                marginTop:4
              }} />
            )}
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSendMessage} style={{marginTop:8}}>
        <div style={{display:'flex',gap:4}}>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            style={{
              flex:1,
              background:'var(--glass)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:6,
              color:'white',
              padding:'6px 8px',
              fontSize:11,
              outline:'none'
            }}
          />
          <button 
            type="submit"
            disabled={!newMessage.trim()}
            style={{
              background: newMessage.trim() ? 'linear-gradient(90deg,var(--accent),var(--accent-2))' : 'var(--glass)',
              border:'none',
              borderRadius:6,
              color: newMessage.trim() ? '#111' : 'var(--muted)',
              padding:'6px 10px',
              fontSize:11,
              cursor: newMessage.trim() ? 'pointer' : 'not-allowed',
              opacity: newMessage.trim() ? 1 : 0.5
            }}
          >
            📤
          </button>
        </div>
      </form>
    </div>
  )
}

export default function RightColumn(){
  return (
    <aside className="right-col">
      <Timer />
      <Calendar />
      <Messages />
    </aside>
  )
}
