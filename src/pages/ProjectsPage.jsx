import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

const sampleProjects = [
  {
    id: 1,
    name: 'E-commerce Website Redesign',
    description: 'Complete redesign of the main e-commerce platform with modern UI/UX',
    status: 'active',
    progress: 68,
    team: ['John Doe', 'Sarah Chen', 'Mike Johnson'],
    deadline: '2025-11-15',
    budget: '$45,000',
    tasks: 24,
    completedTasks: 16,
    priority: 'high'
  },
  {
    id: 2,
    name: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android platforms',
    status: 'active',
    progress: 42,
    team: ['Alex Rivera', 'Emma Wilson'],
    deadline: '2025-12-30',
    budget: '$62,000',
    tasks: 18,
    completedTasks: 8,
    priority: 'high'
  },
  {
    id: 3,
    name: 'API Integration Project',
    description: 'Integration of third-party APIs and microservices architecture',
    status: 'completed',
    progress: 100,
    team: ['Alex Rivera', 'John Doe'],
    deadline: '2025-10-01',
    budget: '$28,000',
    tasks: 12,
    completedTasks: 12,
    priority: 'medium'
  },
  {
    id: 4,
    name: 'Marketing Dashboard',
    description: 'Analytics dashboard for marketing team with real-time data',
    status: 'planning',
    progress: 15,
    team: ['Sarah Chen', 'Emma Wilson', 'Mike Johnson'],
    deadline: '2025-12-15',
    budget: '$35,000',
    tasks: 8,
    completedTasks: 1,
    priority: 'medium'
  }
]

const statusColors = {
  'active': '#00d2d3',
  'completed': '#48dbfb',
  'planning': '#feca57',
  'on-hold': '#ff6b6b'
}

const priorityColors = {
  'high': '#ff6b6b',
  'medium': '#feca57',
  'low': '#48dbfb'
}

function ProjectCard({ project }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="panel" style={{padding:20,marginBottom:16}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',marginBottom:12}}>
        <div style={{flex:1}}>
          <h3 style={{margin:0,marginBottom:8,fontSize:20}}>{project.name}</h3>
          <p style={{color:'var(--muted)',fontSize:14,marginBottom:16,lineHeight:1.5}}>
            {project.description}
          </p>
        </div>
        <div style={{display:'flex',gap:8}}>
          <div style={{
            background: statusColors[project.status],
            color: '#111',
            padding: '4px 12px',
            borderRadius: 16,
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'capitalize'
          }}>
            {project.status}
          </div>
          <div style={{
            background: priorityColors[project.priority],
            color: '#111',
            padding: '4px 12px',
            borderRadius: 16,
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'capitalize'
          }}>
            {project.priority}
          </div>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(120px, 1fr))',gap:16,marginBottom:16}}>
        <div>
          <div style={{fontSize:12,color:'var(--muted)',marginBottom:4}}>Deadline</div>
          <div style={{fontSize:14,fontWeight:600}}>📅 {formatDate(project.deadline)}</div>
        </div>
        <div>
          <div style={{fontSize:12,color:'var(--muted)',marginBottom:4}}>Budget</div>
          <div style={{fontSize:14,fontWeight:600}}>💰 {project.budget}</div>
        </div>
        <div>
          <div style={{fontSize:12,color:'var(--muted)',marginBottom:4}}>Tasks</div>
          <div style={{fontSize:14,fontWeight:600}}>📋 {project.completedTasks}/{project.tasks}</div>
        </div>
        <div>
          <div style={{fontSize:12,color:'var(--muted)',marginBottom:4}}>Team</div>
          <div style={{fontSize:14,fontWeight:600}}>👥 {project.team.length} members</div>
        </div>
      </div>

      <div style={{marginBottom:16}}>
        <div style={{fontSize:12,color:'var(--muted)',marginBottom:4}}>Team Members</div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          {project.team.map(member => (
            <div key={member} style={{
              background:'var(--glass)',
              padding:'4px 8px',
              borderRadius:8,
              fontSize:12,
              color:'var(--accent-2)'
            }}>
              {member}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <span style={{fontSize:12,color:'var(--muted)'}}>Project Progress</span>
          <span style={{fontSize:14,fontWeight:600}}>{project.progress}%</span>
        </div>
        <div style={{height:8,background:'#2a2540',borderRadius:6}}>
          <div style={{
            width:`${project.progress}%`,
            height:'100%',
            background:'linear-gradient(90deg,var(--accent),var(--accent-2))',
            borderRadius:6,
            transition:'width 0.3s ease'
          }} />
        </div>
      </div>
    </div>
  )
}

function ProjectStats({ projects }) {
  const activeProjects = projects.filter(p => p.status === 'active').length
  const completedProjects = projects.filter(p => p.status === 'completed').length
  const totalBudget = projects.reduce((sum, p) => sum + parseInt(p.budget.replace(/[$,]/g, '')), 0)
  const avgProgress = Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)

  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:16,marginBottom:24}}>
      <div className="panel" style={{padding:16,textAlign:'center'}}>
        <div style={{fontSize:24,fontWeight:700,color:'var(--accent-2)'}}>{activeProjects}</div>
        <div style={{fontSize:12,color:'var(--muted)',textTransform:'uppercase'}}>Active Projects</div>
      </div>
      <div className="panel" style={{padding:16,textAlign:'center'}}>
        <div style={{fontSize:24,fontWeight:700,color:'#00d2d3'}}>{completedProjects}</div>
        <div style={{fontSize:12,color:'var(--muted)',textTransform:'uppercase'}}>Completed</div>
      </div>
      <div className="panel" style={{padding:16,textAlign:'center'}}>
        <div style={{fontSize:24,fontWeight:700,color:'#feca57'}}>${totalBudget.toLocaleString()}</div>
        <div style={{fontSize:12,color:'var(--muted)',textTransform:'uppercase'}}>Total Budget</div>
      </div>
      <div className="panel" style={{padding:16,textAlign:'center'}}>
        <div style={{fontSize:24,fontWeight:700,color:'#48dbfb'}}>{avgProgress}%</div>
        <div style={{fontSize:12,color:'var(--muted)',textTransform:'uppercase'}}>Avg Progress</div>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all')
  const [projects] = useState(sampleProjects)
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredProjects = projects.filter(project => 
    filter === 'all' || project.status === filter
  )

  return (
    <div>
      <div style={{marginBottom:24}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <h1 style={{margin:0,fontSize:32,fontWeight:700}}>Projects</h1>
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
            ➕ New Project
          </button>
        </div>
        <p style={{color:'var(--muted)',fontSize:16}}>Manage and track your project portfolio</p>
      </div>

      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'var(--panel)',
            borderRadius: 12,
            padding: 24,
            width: '90%',
            maxWidth: 400
          }}>
            <h3 style={{margin:0,marginBottom:16}}>Add New Project</h3>
            <p style={{color:'var(--muted)',marginBottom:20}}>
              Project creation functionality would go here. This is a placeholder modal.
            </p>
            <button 
              onClick={() => setShowAddModal(false)}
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
              Close
            </button>
          </div>
        </div>
      )}

      <ProjectStats projects={projects} />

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
          <option value="all">All Projects</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="planning">Planning</option>
          <option value="on-hold">On Hold</option>
        </select>

        <div style={{fontSize:14,color:'var(--muted)'}}>
          Showing {filteredProjects.length} of {projects.length} projects
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="panel" style={{textAlign:'center',padding:60}}>
          <div style={{fontSize:48,marginBottom:16}}>📂</div>
          <h3 style={{margin:0,marginBottom:8}}>No projects found</h3>
          <p style={{color:'var(--muted)',marginBottom:20}}>
            Create your first project to get started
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
            ➕ Create Project
          </button>
        </div>
      ) : (
        filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))
      )}
    </div>
  )
}