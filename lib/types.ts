export interface Task {
  id: string
  subject: string
  deadline: Date
  priority: 'low' | 'medium' | 'high'
  hoursRequired: number
  hoursCompleted: number
  status: 'pending' | 'in-progress' | 'completed'
  createdAt: Date
}

export interface Subject {
  id: string
  name: string
  color: string
  totalHours: number
  completedHours: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface DailyGoal {
  date: Date
  tasks: {
    taskId: string
    subject: string
    hours: number
  }[]
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}
