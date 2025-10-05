import React from 'react'
import { AppProvider, useAppContext } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import DashboardPage from './pages/DashboardPage'
import MyTaskPage from './pages/MyTaskPage'
import StatisticsPage from './pages/StatisticsPage'
import ProjectsPage from './pages/ProjectsPage'
import CalendarPage from './pages/CalendarPage'
import SettingsPage from './pages/SettingsPage'
import LoginPage from './pages/LoginPage'

function AppContent() {
  const { currentView, isAuthenticated, login } = useAppContext()

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage onLogin={login} />
  }

  const renderCurrentPage = () => {
    switch (currentView) {
      case 'Dashboard':
        return <DashboardPage />
      case 'My Task':
        return <MyTaskPage />
      case 'Statistics':
        return <StatisticsPage />
      case 'Projects':
        return <ProjectsPage />
      case 'Calendar':
        return <CalendarPage />
      case 'Settings':
        return <SettingsPage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="app-root">
      <Sidebar />
      <main className="main-area">
        <Header />
        {renderCurrentPage()}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
