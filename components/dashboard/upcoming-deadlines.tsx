'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { format, differenceInDays } from 'date-fns'
import { Clock, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

export function UpcomingDeadlines() {
  const { tasks } = useStore()

  const upcomingTasks = tasks
    .filter(task => task.status !== 'completed')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5)

  const getDaysRemaining = (deadline: Date) => {
    const days = differenceInDays(new Date(deadline), new Date())
    return days
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      case 'medium':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
      case 'low':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  if (upcomingTasks.length === 0) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
          <CardDescription>Your upcoming study deadlines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Clock className="h-10 w-10 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">No upcoming deadlines</p>
            <p className="text-xs text-muted-foreground">Add tasks in the Planner to get started</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
        <CardDescription>Your upcoming study deadlines</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcomingTasks.map(task => {
          const daysRemaining = getDaysRemaining(task.deadline)
          const isUrgent = daysRemaining <= 2

          return (
            <div
              key={task.id}
              className={cn(
                'flex items-center justify-between p-3 rounded-lg bg-muted/50',
                isUrgent && 'bg-red-50 dark:bg-red-900/10'
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                {isUrgent && (
                  <AlertTriangle className="h-4 w-4 text-red-500 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">{task.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(task.deadline), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="secondary" className={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
                <span className={cn(
                  'text-xs font-medium',
                  daysRemaining <= 2 ? 'text-red-600' : 'text-muted-foreground'
                )}>
                  {daysRemaining === 0 ? 'Today' : daysRemaining === 1 ? '1 day' : `${daysRemaining} days`}
                </span>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
