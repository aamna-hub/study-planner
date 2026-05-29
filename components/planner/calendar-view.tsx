'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useStore } from '@/lib/store'
import { format } from 'date-fns'

export function CalendarView() {
  const store = useStore()

  // Safe fallback
  const tasks = store?.tasks || []

  // Group tasks by deadline date
  const groupedTasks = tasks.reduce((acc: any, task: any) => {
    const date = task?.deadline || 'No Deadline'

    if (!acc[date]) {
      acc[date] = []
    }

    acc[date].push(task)

    return acc
  }, {})

  const dates = Object.keys(groupedTasks)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendar View</CardTitle>
      </CardHeader>

      <CardContent>
        {dates.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            No tasks available
          </div>
        ) : (
          <div className="space-y-4">
            {dates.map((date, index) => (
              <div
                key={index}
                className="border rounded-lg p-4"
              >
                <h3 className="font-semibold mb-3">
                  {date !== 'No Deadline'
                    ? format(new Date(date), 'PPP')
                    : 'No Deadline'}
                </h3>

                <div className="space-y-2">
                  {groupedTasks[date]?.map(
                    (task: any, taskIndex: number) => (
                      <div
                        key={taskIndex}
                        className="flex justify-between items-center border rounded-md p-2"
                      >
                        <div>
                          <p className="font-medium">
                            {task?.subject || 'Untitled Task'}
                          </p>

                          <p className="text-sm text-muted-foreground">
                            {task?.status || 'pending'}
                          </p>
                        </div>

                        <div className="text-sm">
                          {task?.hours || 1}h
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}