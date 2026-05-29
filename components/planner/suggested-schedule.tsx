'use client'

import { useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'

export function SuggestedSchedule() {
  const store = useStore()

  const tasks = store?.tasks || []
  const generateStudyPlan = store?.generateStudyPlan

  // Safe fallback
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

  const upcomingGoals = dailyGoals.slice(0, 7)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Suggested Schedule</CardTitle>
      </CardHeader>

      <CardContent>
        {upcomingGoals.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            No study schedule available yet
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingGoals.map((goal: any, index: number) => (
              <div
                key={index}
                className="border rounded-lg p-3"
              >
                <div className="font-medium mb-2">
                  Day {index + 1}
                </div>

                {goal.tasks?.map((task: any, taskIndex: number) => (
                  <div
                    key={taskIndex}
                    className="flex justify-between text-sm py-1"
                  >
                    <span>
                      {task.subject || 'Study Task'}
                    </span>

                    <span>
                      {task.hours || 1}h
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        <div className="mt-4">
          <Button
            onClick={() =>
              generateStudyPlan && generateStudyPlan()
            }
          >
            Generate Schedule
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}