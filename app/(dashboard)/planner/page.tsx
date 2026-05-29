'use client'

import { useState } from 'react'
import { TaskForm } from '@/components/planner/task-form'
import { TaskList } from '@/components/planner/task-list'
import { CalendarView } from '@/components/planner/calendar-view'
import { SuggestedSchedule } from '@/components/planner/suggested-schedule'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, List } from 'lucide-react'

export default function PlannerPage() {
  const [view, setView] = useState<'list' | 'calendar'>('list')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Study Planner</h1>
          <p className="text-muted-foreground mt-1">Organize your study tasks and track deadlines</p>
        </div>
        <TaskForm />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Task List/Calendar */}
        <div className="lg:col-span-2">
          <Tabs value={view} onValueChange={(v) => setView(v as 'list' | 'calendar')}>
            <TabsList className="mb-4">
              <TabsTrigger value="list" className="flex items-center gap-2">
                <List className="h-4 w-4" />
                List View
              </TabsTrigger>
              <TabsTrigger value="calendar" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Calendar View
              </TabsTrigger>
            </TabsList>
            <TabsContent value="list" className="mt-0">
              <TaskList />
            </TabsContent>
            <TabsContent value="calendar" className="mt-0">
              <CalendarView />
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Suggested Schedule */}
        <div>
          <SuggestedSchedule />
        </div>
      </div>
    </div>
  )
}
