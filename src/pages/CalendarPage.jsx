import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { useCurrentTime } from '../hooks/useTimer'
import AddEventModal from '../components/AddEventModal'

export default function CalendarPage() {
  const { events, getEventsForDate } = useAppContext()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false)
  const currentTime = useCurrentTime()

  const eventTypeColors = {
    'meeting': '#00d2d3',
    'presentation': '#ff9ff3',
    'review': '#feca57',
    'planning': '#48dbfb',
    'deadline': '#ff6b6b'
  }

  function CalendarHeader({ currentDate, onDateChange }) {
    const monthNames = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"]

    const goToPrevMonth = () => {
      onDateChange(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const goToNextMonth = () => {
      onDateChange(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }

    const goToToday = () => {
      onDateChange(new Date())
    }

    return (
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:24}}>
        <div>
          <h1 style={{margin:0,fontSize:32,fontWeight:700}}>
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h1>
          <p style={{color:'var(--muted)',fontSize:16,margin:0}}>Manage your schedule and events</p>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button 
            onClick={() => setIsAddEventModalOpen(true)}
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
            ➕ Add Event
          </button>
          <button 
            onClick={goToToday}
            style={{
              background:'var(--glass)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:8,
              color:'white',
              padding:'8px 16px',
              fontSize:14,
              cursor:'pointer'
            }}
          >
            Today
          </button>
          <button 
            onClick={goToPrevMonth}
            style={{
              background:'var(--panel)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:8,
              color:'white',
              padding:'8px 12px',
              fontSize:14,
              cursor:'pointer'
            }}
          >
            ←
          </button>
          <button 
            onClick={goToNextMonth}
            style={{
              background:'var(--panel)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:8,
              color:'white',
              padding:'8px 12px',
              fontSize:14,
              cursor:'pointer'
            }}
          >
            →
          </button>
        </div>
      </div>
    )
  }

function CalendarGrid({ currentDate, events, onDateSelect, selectedDate, eventTypeColors }) {
  const today = new Date()
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  
  const getDayEvents = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter(event => event.date === dateStr)
  }

  const isToday = (day) => {
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear()
  }

  const isSelected = (day) => {
    return selectedDate && 
           day === selectedDate.getDate() && 
           currentDate.getMonth() === selectedDate.getMonth() && 
           currentDate.getFullYear() === selectedDate.getFullYear()
  }

  const renderCalendarDays = () => {
    const days = []
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty" />)
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getDayEvents(day)
      
      days.push(
        <div 
          key={day}
          className="calendar-day"
          onClick={() => onDateSelect(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
          style={{
            padding: 8,
            minHeight: 80,
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: 8,
            cursor: 'pointer',
            background: isSelected(day) ? 'rgba(111,75,216,0.2)' : 
                       isToday(day) ? 'rgba(111,75,216,0.1)' : 
                       'transparent',
            borderColor: isToday(day) ? 'var(--accent)' : 'rgba(255,255,255,0.05)'
          }}
        >
          <div style={{
            fontSize: 14,
            fontWeight: isToday(day) ? 700 : 600,
            color: isToday(day) ? 'var(--accent-2)' : 'white',
            marginBottom: 4
          }}>
            {day}
          </div>
          {dayEvents.map(event => (
            <div 
              key={event.id}
              style={{
                background: eventTypeColors[event.type],
                color: '#111',
                padding: '2px 4px',
                borderRadius: 4,
                fontSize: 10,
                fontWeight: 600,
                marginBottom: 2,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {event.title}
            </div>
          ))}
        </div>
      )
    }
    
    return days
  }

  return (
    <div className="panel" style={{padding:20}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:8,marginBottom:8}}>
        {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
          <div key={day} style={{
            textAlign:'center',
            padding:8,
            fontSize:12,
            fontWeight:600,
            color:'var(--muted)',
            textTransform:'uppercase'
          }}>
            {day.slice(0, 3)}
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:8}}>
        {renderCalendarDays()}
      </div>
    </div>
  )
}

function EventList({ events, selectedDate, onAddEvent }) {
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getEventsForDate = () => {
    if (!selectedDate) return []
    const dateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`
    return events.filter(event => event.date === dateStr)
  }

  const eventsForDate = getEventsForDate()

  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>
        {selectedDate ? `Events for ${formatDate(selectedDate)}` : 'Select a date to view events'}
      </h3>
      
      {eventsForDate.length === 0 ? (
        <div style={{textAlign:'center',padding:40,color:'var(--muted)'}}>
          <div style={{fontSize:32,marginBottom:8}}>📅</div>
          <div>No events scheduled</div>
          <button 
            onClick={onAddEvent}
            style={{
              background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
              border:'none',
              borderRadius:8,
              color:'#111',
              padding:'8px 16px',
              fontSize:12,
              fontWeight:600,
              cursor:'pointer',
              marginTop:12
            }}
          >
            ➕ Add Event
          </button>
        </div>
      ) : (
        eventsForDate.map(event => (
          <div key={event.id} style={{
            background:'var(--glass)',
            borderRadius:8,
            padding:16,
            marginBottom:12,
            borderLeft:`4px solid ${eventTypeColors[event.type]}`
          }}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',marginBottom:8}}>
              <h4 style={{margin:0,fontSize:16}}>{event.title}</h4>
              <div style={{
                background: eventTypeColors[event.type],
                color: '#111',
                padding: '2px 8px',
                borderRadius: 12,
                fontSize: 10,
                fontWeight: 600,
                textTransform: 'capitalize'
              }}>
                {event.type}
              </div>
            </div>
            <div style={{fontSize:14,color:'var(--muted)',marginBottom:8}}>
              🕐 {event.time} ({event.duration} min)
            </div>
            <div style={{fontSize:12,color:'var(--muted)'}}>
              👥 {event.attendees.join(', ')}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

  const handleAddEvent = () => {
    setIsAddEventModalOpen(true)
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
  }

  return (
    <div>
      <CalendarHeader 
        currentDate={currentDate} 
        onDateChange={setCurrentDate}
      />
      
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}}>
        <CalendarGrid 
          currentDate={currentDate}
          events={events}
          onDateSelect={handleDateSelect}
          selectedDate={selectedDate}
          eventTypeColors={eventTypeColors}
        />
        <EventList 
          events={events}
          selectedDate={selectedDate}
          onAddEvent={handleAddEvent}
          eventTypeColors={eventTypeColors}
        />
      </div>

      <AddEventModal
        isOpen={isAddEventModalOpen}
        onClose={() => setIsAddEventModalOpen(false)}
        selectedDate={selectedDate}
      />
    </div>
  )
}
