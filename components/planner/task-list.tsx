'use client'

import { useStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { format, differenceInDays } from 'date-fns'
import { MoreVertical, Trash2, Edit, CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export function TaskList() {
  const { tasks, updateTask, deleteTask } = useStore()

  const sortedTasks = [...tasks].sort((a, b) => {
    // Sort by status first (pending/in-progress before completed)
    if (a.status === 'completed' && b.status !== 'completed') return 1
    if (a.status !== 'completed' && b.status === 'completed') return -1
    // Then by deadline
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
  })

  const handleDelete = (id: string) => {
    deleteTask(id)
    toast.success('Task deleted successfully')
  }

  const handleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id)
    if (task) {
      updateTask(id, {
        status: task.status === 'completed' ? 'in-progress' : 'completed',
        hoursCompleted: task.status === 'completed' ? task.hoursCompleted : task.hoursRequired,
      })
      toast.success(task.status === 'completed' ? 'Task marked as in-progress' : 'Task completed!')
    }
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
      case 'in-progress':
        return <Clock className="h-4 w-4 text-amber-500" />
      default:
        return <ListTodo className="h-4 w-4 text-muted-foreground" />
    }
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <ListTodo className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground">No tasks yet</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Add your first study task to get started
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {sortedTasks.map(task => {
        const daysRemaining = differenceInDays(new Date(task.deadline), new Date())
        const isOverdue = daysRemaining < 0 && task.status !== 'completed'
        const progressPercent = Math.round((task.hoursCompleted / task.hoursRequired) * 100)

        return (
          <Card
            key={task.id}
            className={cn(
              'border-border/50 transition-colors',
              task.status === 'completed' && 'opacity-60',
              isOverdue && 'border-red-300 dark:border-red-800'
            )}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => handleComplete(task.id)}
                    className="mt-0.5 shrink-0"
                  >
                    {getStatusIcon(task.status)}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={cn(
                        'font-medium text-foreground',
                        task.status === 'completed' && 'line-through'
                      )}>
                        {task.subject}
                      </h4>
                      <Badge variant="secondary" className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      {isOverdue && (
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Overdue
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span>Due: {format(new Date(task.deadline), 'MMM d, yyyy')}</span>
                      <span>{task.hoursCompleted}/{task.hoursRequired} hours</span>
                    </div>
                    <div className="mt-3">
                      <Progress value={progressPercent} className="h-1.5" />
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleComplete(task.id)}>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      {task.status === 'completed' ? 'Mark as in-progress' : 'Mark as complete'}
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit task
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => handleDelete(task.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete task
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
