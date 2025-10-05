import React from 'react'
import { useAppContext } from '../context/AppContext'
import { useCurrentTime } from '../hooks/useTimer'

const getGreeting = (hour) => {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Header(){
  const { currentUser, searchQuery, setSearchQuery } = useAppContext()
  const currentTime = useCurrentTime()
  const greeting = getGreeting(currentTime.getHours())

  return (
    <header className="header">
      <div style={{display:'flex',flexDirection:'column'}}>
        <div style={{fontSize:24,fontWeight:700}}>{greeting}, {currentUser.name}!</div>
        <div style={{color:'var(--muted)',fontSize:14}}>Welcome back to your dashboard</div>
      </div>

      <div style={{display:'flex',alignItems:'center',gap:16}}>
        <div style={{position:'relative'}}>
          <input 
            type="text"
            placeholder="🔍 Search tasks, projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search"
            style={{
              border:'none',
              outline:'none',
              background:'var(--glass)',
              color:'#fff',
              fontSize:14
            }}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              style={{
                position:'absolute',
                right:10,
                top:'50%',
                transform:'translateY(-50%)',
                background:'none',
                border:'none',
                color:'var(--muted)',
                cursor:'pointer'
              }}
            >
              ✕
            </button>
          )}
        </div>
        <div 
          style={{
            width:44,
            height:44,
            borderRadius:44,
            background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            color:'#111',
            fontWeight:700,
            fontSize:16
          }}
        >
          {currentUser.name[0]}
        </div>
      </div>
    </header>
  )
}
