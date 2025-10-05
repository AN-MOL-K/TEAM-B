import React from 'react'
import { useAppContext } from '../context/AppContext'

function StatCard({ title, value, change, icon, color }) {
  return (
    <div className="panel" style={{padding:20}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <div style={{fontSize:32,opacity:0.8}}>{icon}</div>
        <div style={{
          background: change > 0 ? '#00d2d3' : '#ff6b6b',
          color: '#111',
          padding: '4px 8px',
          borderRadius: 12,
          fontSize: 12,
          fontWeight: 600
        }}>
          {change > 0 ? '+' : ''}{change}%
        </div>
      </div>
      <div style={{fontSize:28,fontWeight:700,marginBottom:4}}>{value}</div>
      <div style={{color:'var(--muted)',fontSize:14}}>{title}</div>
    </div>
  )
}

function ChartPlaceholder({ title, height = 200 }) {
  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>{title}</h3>
      <div style={{
        height,
        background:'linear-gradient(135deg, rgba(111,75,216,0.1), rgba(199,166,255,0.05))',
        borderRadius:8,
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        border:'2px dashed rgba(111,75,216,0.3)',
        color:'var(--muted)'
      }}>
        📊 Chart visualization would go here
      </div>
    </div>
  )
}

function TaskCompletionChart() {
  const completionData = [
    { month: 'Jan', completed: 24, total: 30 },
    { month: 'Feb', completed: 18, total: 25 },
    { month: 'Mar', completed: 32, total: 38 },
    { month: 'Apr', completed: 28, total: 35 },
    { month: 'May', completed: 22, total: 28 },
    { month: 'Jun', completed: 35, total: 42 },
  ]

  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>Task Completion Trend</h3>
      <div style={{display:'flex',alignItems:'end',justifyContent:'space-between',height:260,gap:8}}>
        {completionData.map((data, i) => {
          const percentage = (data.completed / data.total) * 100
          const barHeight = (percentage / 100) * 200
          return (
            <div key={data.month} style={{display:'flex',flexDirection:'column',alignItems:'center',flex:1}}>
              <div style={{
                width:'100%',
                height:barHeight,
                background:'linear-gradient(180deg,var(--accent),var(--accent-2))',
                borderRadius:'4px 4px 0 0',
                marginBottom:8,
                position:'relative',
                display:'flex',
                alignItems:'end',
                justifyContent:'center',
                paddingBottom:4
              }}>
                <span style={{fontSize:10,fontWeight:600,color:'#111'}}>{data.completed}</span>
              </div>
              <div style={{fontSize:12,color:'var(--muted)',textAlign:'center'}}>{data.month}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PriorityDistributionChart() {
  const priorities = [
    { name: 'High', value: 35, color: '#ff6b6b' },
    { name: 'Medium', value: 45, color: '#feca57' },
    { name: 'Low', value: 20, color: '#48dbfb' }
  ]

  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>Priority Distribution</h3>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {priorities.map(priority => (
          <div key={priority.name} style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:60,fontSize:12,color:'var(--muted)'}}>{priority.name}</div>
            <div style={{flex:1,height:20,background:'rgba(255,255,255,0.05)',borderRadius:10,overflow:'hidden'}}>
              <div style={{
                width:`${priority.value}%`,
                height:'100%',
                background:priority.color,
                borderRadius:10,
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                fontSize:10,
                fontWeight:600,
                color:'#111'
              }}>
                {priority.value}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TeamPerformanceChart() {
  const { teamMembers } = useAppContext()
  const performanceData = teamMembers.slice(0,4).map((member, i) => ({
    name: member.name.split(' ')[0],
    performance: [85, 92, 78, 96, 88][i] || 85
  }))

  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>Team Performance</h3>
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {performanceData.map(member => (
          <div key={member.name} style={{display:'flex',alignItems:'center',gap:8}}>
            <div style={{width:50,fontSize:11,color:'var(--muted)'}}>{member.name}</div>
            <div style={{flex:1,height:16,background:'rgba(255,255,255,0.05)',borderRadius:8,overflow:'hidden'}}>
              <div style={{
                width:`${member.performance}%`,
                height:'100%',
                background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
                borderRadius:8
              }} />
            </div>
            <div style={{fontSize:11,fontWeight:600,width:35,textAlign:'right'}}>{member.performance}%</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TimeTrackingChart() {
  const timeData = [
    { label: 'Development', hours: 32, color: '#00d2d3' },
    { label: 'Design', hours: 18, color: '#ff9ff3' },
    { label: 'Meetings', hours: 12, color: '#feca57' },
    { label: 'Planning', hours: 8, color: '#48dbfb' }
  ]
  const totalHours = timeData.reduce((sum, item) => sum + item.hours, 0)

  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>Time Tracking Overview</h3>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {timeData.map(item => {
          const percentage = (item.hours / totalHours) * 100
          return (
            <div key={item.label}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
                <span style={{fontSize:12,color:'var(--muted)'}}>{item.label}</span>
                <span style={{fontSize:12,fontWeight:600}}>{item.hours}h</span>
              </div>
              <div style={{height:8,background:'rgba(255,255,255,0.05)',borderRadius:4,overflow:'hidden'}}>
                <div style={{
                  width:`${percentage}%`,
                  height:'100%',
                  background:item.color,
                  borderRadius:4
                }} />
              </div>
            </div>
          )
        })}
      </div>
      <div style={{marginTop:16,textAlign:'center',color:'var(--muted)',fontSize:12}}>
        Total: {totalHours} hours this week
      </div>
    </div>
  )
}

function ProductivityTable() {
  const weekData = [
    { day: 'Monday', tasksCompleted: 8, hoursWorked: 7.5, efficiency: 92 },
    { day: 'Tuesday', tasksCompleted: 6, hoursWorked: 8.0, efficiency: 88 },
    { day: 'Wednesday', tasksCompleted: 10, hoursWorked: 7.0, efficiency: 95 },
    { day: 'Thursday', tasksCompleted: 7, hoursWorked: 8.5, efficiency: 85 },
    { day: 'Friday', tasksCompleted: 9, hoursWorked: 6.5, efficiency: 98 },
  ]

  return (
    <div className="panel" style={{padding:20}}>
      <h3 style={{margin:0,marginBottom:16}}>Weekly Productivity</h3>
      <div style={{overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead>
            <tr style={{borderBottom:'1px solid rgba(255,255,255,0.1)'}}>
              <th style={{textAlign:'left',padding:'12px 0',color:'var(--muted)',fontSize:12,textTransform:'uppercase'}}>Day</th>
              <th style={{textAlign:'center',padding:'12px 0',color:'var(--muted)',fontSize:12,textTransform:'uppercase'}}>Tasks</th>
              <th style={{textAlign:'center',padding:'12px 0',color:'var(--muted)',fontSize:12,textTransform:'uppercase'}}>Hours</th>
              <th style={{textAlign:'center',padding:'12px 0',color:'var(--muted)',fontSize:12,textTransform:'uppercase'}}>Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {weekData.map((day, i) => (
              <tr key={day.day} style={{borderBottom: i < weekData.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none'}}>
                <td style={{padding:'12px 0',fontWeight:600}}>{day.day}</td>
                <td style={{padding:'12px 0',textAlign:'center'}}>{day.tasksCompleted}</td>
                <td style={{padding:'12px 0',textAlign:'center'}}>{day.hoursWorked}h</td>
                <td style={{padding:'12px 0',textAlign:'center'}}>
                  <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
                    <span>{day.efficiency}%</span>
                    <div style={{
                      width:40,
                      height:6,
                      background:'#2a2540',
                      borderRadius:3
                    }}>
                      <div style={{
                        width:`${day.efficiency}%`,
                        height:'100%',
                        background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
                        borderRadius:3
                      }} />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function StatisticsPage() {
  const { stats, tasks } = useAppContext()
  
  const averageProgress = Math.round(
    tasks.reduce((acc, task) => acc + task.progress, 0) / tasks.length
  )
  
  const completionRate = Math.round((stats.completed / stats.total) * 100)

  return (
    <div>
      <div style={{marginBottom:32}}>
        <h1 style={{margin:0,marginBottom:8,fontSize:32,fontWeight:700}}>Statistics</h1>
        <p style={{color:'var(--muted)',fontSize:16}}>Track your productivity and performance metrics</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))',gap:16,marginBottom:24}}>
        <StatCard 
          title="Tasks Completed"
          value={stats.completed}
          change={12}
          icon="✅"
          color="#00d2d3"
        />
        <StatCard 
          title="In Progress"
          value={stats.inProgress}
          change={-5}
          icon="⏳"
          color="#ff9ff3"
        />
        <StatCard 
          title="Average Progress"
          value={`${averageProgress}%`}
          change={8}
          icon="📊"
          color="#feca57"
        />
        <StatCard 
          title="Completion Rate"
          value={`${completionRate}%`}
          change={15}
          icon="🎯"
          color="#48dbfb"
        />
      </div>

      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16,marginBottom:24}}>
        <TaskCompletionChart />
        <div>
          <PriorityDistributionChart />
          <div style={{height:16}} />
          <TeamPerformanceChart />
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
        <ProductivityTable />
        <TimeTrackingChart />
      </div>
    </div>
  )
}