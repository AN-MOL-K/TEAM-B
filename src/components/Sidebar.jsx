import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

const menuItems = [
  { name: 'Dashboard', icon: '📊', active: true },
  { name: 'My Task', icon: '✓' },
  { name: 'Statistics', icon: '📈' },
  { name: 'Projects', icon: '📂' },
  { name: 'Calendar', icon: '📅' },
  { name: 'Settings', icon: '⚙️' }
]

const teamDepartments = [
  { name: 'Design', color: '#ff6b6b', icon: '🎨' },
  { name: 'Development', color: '#4ecdc4', icon: '💻' },
  { name: 'Marketing', color: '#45b7d1', icon: '📢' }
]

export default function Sidebar(){
  const { currentView, setCurrentView, stats, logout, teamMembers } = useAppContext()
  const [expandedTeam, setExpandedTeam] = useState(null)

  const handleNavigation = (itemName) => {
    setCurrentView(itemName)
  }

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout()
    }
  }

  // Group team members by department
  const getTeamMembersByDepartment = (departmentName) => {
    return teamMembers.filter(member => 
      member.department === departmentName ||
      (departmentName === 'Marketing' && !member.department) // Default to Marketing
    )
  }

  const toggleTeamExpansion = (teamName) => {
    setExpandedTeam(expandedTeam === teamName ? null : teamName)
  }

  return (
    <aside className="sidebar panel">
      <div className="logo">
        <div style={{
          width:40,
          height:40,
          borderRadius:8,
          background:'linear-gradient(135deg,var(--accent),var(--accent-2))',
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          fontSize:18
        }}>
          📋
        </div>
        <div>
          <div style={{fontSize:16,fontWeight:700}}>TEAM-B</div>
          <div style={{fontSize:12,color:'var(--muted)'}}>Project Manager</div>
        </div>
      </div>

      <nav style={{marginTop:24}}>
        <div style={{fontSize:12,color:'var(--muted)',marginBottom:8,textTransform:'uppercase',letterSpacing:1}}>
          General
        </div>
        {menuItems.map((item) => (
          <div 
            key={item.name} 
            className={`nav-item ${currentView === item.name ? 'active' : ''}`}
            onClick={() => handleNavigation(item.name)}
            style={{marginBottom:4}}
          >
            <div style={{
              width:20,
              height:20,
              display:'flex',
              alignItems:'center',
              justifyContent:'center',
              fontSize:14
            }}>
              {item.icon}
            </div>
            <div style={{flex:1}}>{item.name}</div>
          </div>
        ))}
      </nav>

      <div style={{marginTop:32}}>
        <div style={{fontSize:12,color:'var(--muted)',marginBottom:12,textTransform:'uppercase',letterSpacing:1}}>
          Teams
        </div>
        {teamDepartments.map((team) => {
          const departmentMembers = getTeamMembersByDepartment(team.name)
          const isExpanded = expandedTeam === team.name
          
          return (
            <div key={team.name} style={{marginBottom:8}}>
              <div 
                className="nav-item"
                style={{
                  marginBottom:4,
                  cursor:'pointer',
                  padding:'6px 0'
                }}
                onClick={() => toggleTeamExpansion(team.name)}
              >
                <div style={{
                  width:12,
                  height:12,
                  borderRadius:12,
                  background:team.color
                }} />
                <span style={{fontSize:12}}>{team.icon}</span>
                <div style={{flex:1,fontSize:13,fontWeight:500}}>{team.name}</div>
                <div style={{
                  fontSize:10,
                  background:'var(--glass)',
                  borderRadius:8,
                  padding:'2px 6px',
                  color:'var(--accent-2)',
                  marginRight:8
                }}>
                  {departmentMembers.length}
                </div>
                <div style={{
                  fontSize:10,
                  color:'var(--muted)',
                  transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}>
                  ▼
                </div>
              </div>
              
              {isExpanded && (
                <div style={{
                  marginLeft:20,
                  paddingLeft:8,
                  borderLeft:'2px solid rgba(255,255,255,0.1)',
                  animation: 'slideDown 0.2s ease'
                }}>
                  {departmentMembers.length > 0 ? departmentMembers.map(member => (
                    <div 
                      key={member.id}
                      style={{
                        display:'flex',
                        alignItems:'center',
                        gap:8,
                        padding:'4px 0',
                        fontSize:11,
                        color:'var(--muted)'
                      }}
                    >
                      <div style={{fontSize:14}}>{member.avatar}</div>
                      <div style={{flex:1}}>
                        <div style={{color:'white',fontSize:11,fontWeight:500}}>{member.name}</div>
                        <div style={{fontSize:9,color:'var(--muted)'}}>{member.role}</div>
                      </div>
                      <div style={{
                        width:6,
                        height:6,
                        borderRadius:6,
                        background: member.status === 'online' ? '#00d2d3' : 
                                   member.status === 'away' ? '#feca57' : '#ff6b6b'
                      }} />
                    </div>
                  )) : (
                    <div style={{
                      fontSize:10,
                      color:'var(--muted)',
                      padding:'4px 0',
                      fontStyle:'italic'
                    }}>
                      No members yet
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div style={{marginTop:'auto',paddingTop:20,borderTop:'1px solid rgba(255,255,255,0.1)'}}>
        <div style={{
          background:'var(--glass)',
          borderRadius:8,
          padding:12,
          marginBottom:12
        }}>
          <div style={{fontSize:12,color:'var(--muted)',marginBottom:6}}>
            Today's Progress
          </div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
            <span style={{fontSize:12}}>Tasks Completed</span>
            <span style={{fontSize:12,fontWeight:600}}>{stats.completed}/{stats.total}</span>
          </div>
          <div style={{height:4,background:'#2a2540',borderRadius:4}}>
            <div style={{
              width:`${(stats.completed / stats.total) * 100}%`,
              height:'100%',
              background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
              borderRadius:4
            }} />
          </div>
        </div>

        <div 
          className="nav-item" 
          style={{color:'#ff6b6b',cursor:'pointer'}}
          onClick={handleLogout}
        >
          <div style={{fontSize:16}}>🚪</div>
          <div>Logout</div>
        </div>
      </div>
    </aside>
  )
}
