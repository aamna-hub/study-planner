'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useStore } from '@/lib/store'

export function ProgressChart() {
  const store = useStore()

  // Safe fallback
  const subjects = store?.subjects || []

  const data = subjects.map((subject: any, index: number) => ({
    name: subject?.name || `Subject ${index + 1}`,
    value: subject?.totalHours || 0,
    completed: subject?.completedHours || 0,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Study Progress</CardTitle>
      </CardHeader>

      <CardContent>
        {data.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            No progress data available yet
          </div>
        ) : (
          <div className="space-y-4">
            {data.map((item: any, index: number) => {
              const percentage =
                item.value > 0
                  ? Math.round((item.completed / item.value) * 100)
                  : 0

              return (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{item.name}</span>
                    <span>{percentage}%</span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
