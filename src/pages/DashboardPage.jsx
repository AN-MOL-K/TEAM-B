import React from 'react'
import StatsGrid from '../components/StatsGrid'
import RecentTasks from '../components/RecentTasks'
import RightColumn from '../components/RightColumn'

export default function DashboardPage() {
  return (
    <>
      <StatsGrid />
      <div className="content-row">
        <RecentTasks />
        <RightColumn />
      </div>
    </>
  )
}