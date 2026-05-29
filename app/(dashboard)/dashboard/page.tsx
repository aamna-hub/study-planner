'use client'

import { useStore } from '@/lib/store'
import { StatsCard } from '@/components/dashboard/stats-card'
import { ProgressChart } from '@/components/dashboard/progress-chart'
import { UpcomingDeadlines } from '@/components/dashboard/upcoming-deadlines'
import { SubjectProgress } from '@/components/dashboard/subject-progress'
import { DailyPlan } from '@/components/dashboard/daily-plan'
import { BookOpen, Target, Clock, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { tasks = [], subjects = [] } = useStore()

 const totalHours = (subjects || []).reduce(
  (sum, s) => sum + (s.totalHours || 0),
  0
)
  const completedHours = (subjects || []).reduce(
  (sum, s) => sum + (s.completedHours || 0),
  0
)
  const completionRate = totalHours > 0 ? Math.round((completedHours / totalHours) * 100) : 0
  const activeTasks = (tasks || []).filter(
  t => t.status !== 'completed'
).length
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Track your study progress and stay on top of your goals</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Subjects"
          value={subjects.length}
          description="Active subjects"
          icon={BookOpen}
        />
        <StatsCard
          title="Active Tasks"
          value={activeTasks}
          description="Tasks in progress"
          icon={Target}
        />
        <StatsCard
          title="Study Hours"
          value={`${completedHours}/${totalHours}`}
          description="Hours completed"
          icon={Clock}
        />
        <StatsCard
          title="Completion Rate"
          value={`${completionRate}%`}
          description="Overall progress"
          icon={TrendingUp}
          trend={{ value: 12, isPositive: true }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <DailyPlan />
          <UpcomingDeadlines />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <ProgressChart />
          <SubjectProgress />
        </div>
      </div>
    </div>
  )
}
