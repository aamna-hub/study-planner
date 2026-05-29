'use client'

import { useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { format } from 'date-fns'
import { Sparkles, Clock, RefreshCw } from 'lucide-react'

export function DailyPlan() {
  const store = useStore()

  const tasks = store?.tasks || []
  const generateStudyPlan = store?.generateStudyPlan

  // Safe fallback for dailyGoals
  const dailyGoals = store?.studyPlan?.dailyGoals || []

  useEffect(() => {
    if (
      dailyGoals.length === 0 &&
      tasks.length > 0 &&
      generateStudyPlan
    ) {
      generateStudyPlan()
    }
  }, [dailyGoals, tasks, generateStudyPlan])

  const todayGoal =
  dailyGoals.length > 0
    ? dailyGoals[0]
    : null

  return (
    <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-accent/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">
              Today&apos;s Study Plan
            </CardTitle>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => generateStudyPlan && generateStudyPlan()}
            className="text-xs"
          >
            <RefreshCw className="h-3 w-3 mr-1" />
            Refresh
          </Button>
        </div>

        <CardDescription>
          AI-generated daily goals based on your deadlines
        </CardDescription>
      </CardHeader>

      <CardContent>
        {!todayGoal || !todayGoal.tasks || todayGoal.tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <Sparkles className="h-8 w-8 text-muted-foreground mb-2" />

            <p className="text-sm text-muted-foreground">
              No study plan for today
            </p>

            <p className="text-xs text-muted-foreground mb-3">
              Add tasks to generate a personalized plan
            </p>

            <Button
              variant="outline"
              size="sm"
              onClick={() => generateStudyPlan && generateStudyPlan()}
            >
              Generate Plan
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {todayGoal.tasks.map((task: any, index: number) => (
              <div
                key={`${task.taskId || index}-${index}`}
                className="flex items-center justify-between p-3 rounded-lg bg-background/60 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                    {index + 1}
                  </div>

                  <span className="text-sm font-medium text-foreground">
                    {task.subject || 'Study Task'}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />

                  <span className="text-xs">
                    {task.hours || 0}h
                  </span>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between pt-2 border-t border-border/50">
              <span className="text-sm text-muted-foreground">
                Total study time
              </span>

              <span className="text-sm font-semibold text-foreground">
                {todayGoal.tasks.reduce(
                  (sum: number, t: any) => sum + (t.hours || 0),
                  0
                )}{' '}
                hours
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}