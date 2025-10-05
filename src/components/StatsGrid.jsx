import React from 'react'
import { useAppContext } from '../context/AppContext'

function StatCard({title, value, color, icon}){
  return (
    <div className="stat-card panel" style={{background:color}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
        <div style={{color:'var(--accent-2)',fontSize:12,fontWeight:700}}>{title}</div>
        <div style={{fontSize:20,opacity:0.7}}>{icon}</div>
      </div>
      <div className="stat-number">{value}</div>
      <div style={{fontSize:11,color:'rgba(255,255,255,0.6)',marginTop:4}}>
        {title === 'Completed' && 'Tasks finished'}
        {title === 'In Progress' && 'Active tasks'}
        {title === 'Team Members' && 'Active users'}
      </div>
    </div>
  )
}

function TeamMemberAvatars({ members }) {
  return (
    <div style={{display:'flex',alignItems:'center',gap:8,marginTop:8}}>
      {members.slice(0, 4).map((member, i) => (
        <div 
          key={member.id}
          style={{
            width:32,
            height:32,
            borderRadius:32,
            background:'linear-gradient(135deg, var(--accent), var(--accent-2))',
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            fontSize:12,
            color:'#111',
            fontWeight:600,
            marginLeft: i > 0 ? -8 : 0,
            border:'2px solid var(--panel)',
            position:'relative',
            zIndex: 4 - i
          }}
          title={member.name}
        >
          {member.avatar}
        </div>
      ))}
      {members.length > 4 && (
        <div style={{
          width:32,
          height:32,
          borderRadius:32,
          background:'var(--glass)',
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          fontSize:11,
          color:'var(--muted)',
          marginLeft:-8,
          border:'2px solid var(--panel)'
        }}>
          +{members.length - 4}
        </div>
      )}
    </div>
  )
}

export default function StatsGrid(){
  const { stats, teamMembers } = useAppContext()
  
  return (
    <div className="stats-grid">
      <StatCard 
        title="Completed" 
        value={stats.completed} 
        color={'linear-gradient(135deg, rgba(111,75,216,0.9), rgba(199,166,255,0.7))'} 
        icon="✅"
      />
      <StatCard 
        title="In Progress" 
        value={stats.inProgress} 
        color={'linear-gradient(135deg, rgba(255,180,100,0.15), rgba(255,200,120,0.05))'} 
        icon="⏳"
      />
      <div style={{width:280}} className="panel">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:12,color:'var(--muted)'}}>Team Members</div>
          <div style={{fontSize:16}}>👥</div>
        </div>
        <div className="stat-number">{stats.teamSize}</div>
        <div style={{fontSize:11,color:'rgba(255,255,255,0.6)',marginBottom:4}}>
          {teamMembers.filter(m => m.status === 'online').length} online now
        </div>
        <TeamMemberAvatars members={teamMembers} />
      </div>
    </div>
  )
}
