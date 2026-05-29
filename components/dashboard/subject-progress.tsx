'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function SubjectProgress() {
  const { subjects } = useStore()

  if (subjects.length === 0) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Subject Progress</CardTitle>
          <CardDescription>Track your progress by subject</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-sm text-muted-foreground">No subjects yet</p>
            <p className="text-xs text-muted-foreground">Add tasks to start tracking progress</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Subject Progress</CardTitle>
        <CardDescription>Track your progress by subject</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {subjects.map((subject, index) => {
          const percentage = Math.round((subject.completedHours / subject.totalHours) * 100)
          const colors = [
            'bg-chart-1',
            'bg-chart-2',
            'bg-chart-3',
            'bg-chart-4',
            'bg-chart-5',
          ]

          return (
            <div key={subject.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={cn('h-3 w-3 rounded-full', colors[index % colors.length])} />
                  <span className="text-sm font-medium text-foreground">{subject.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {subject.completedHours}/{subject.totalHours}h
                </span>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
