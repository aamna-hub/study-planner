'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

const StoreContext = createContext<any>(null)

export function StoreProvider({ children }: any) {
  // Fake logged in user
  const [user, setUser] = useState({
    id: '1',
    name: 'Demo User',
    email: 'demo@example.com',
  })

  // Tasks
  const [tasks, setTasks] = useState<any[]>([])

  // Loading
  const [tasksLoading, setTasksLoading] = useState(false)

  // Subjects
  const [subjects, setSubjects] = useState<any[]>([])

  // Chat
  const [chatMessages, setChatMessages] = useState<any[]>([])

  // Study Plan
  const [studyPlan, setStudyPlan] = useState<any>({
    dailyGoals: [],
  })

  // Fetch tasks
  useEffect(() => {
    async function fetchTasks() {
      try {
        setTasksLoading(true)

        const res = await fetch('/api/tasks')
        const data = await res.json()

        setTasks(data || [])
      } catch (error) {
        console.error(error)
      } finally {
        setTasksLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Add task
  const addTask = async (task: any) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(task),
      })

      const data = await res.json()

      setTasks((prev) => [...prev, data])
    } catch (error) {
      console.error(error)
    }
  }

  // Update task
  const updateTask = async (id: string, updates: any) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      )
    )
  }

  // Delete task
  const deleteTask = async (id: string) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    )
  }

  // Complete task
  const completeTask = async (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: 'completed' }
          : task
      )
    )
  }

  // Generate study plan
 const generateStudyPlan = async () => {
  if (tasks.length === 0) {
    setStudyPlan({
      dailyGoals: [],
    })

    return
  }

  // Create one study goal per task
  const dailyGoals = tasks.map((task, index) => ({
    id: index + 1,

    date:
      task.deadline ||
      new Date().toISOString(),

    tasks: [
      {
        taskId: task.id,
        subject: task.subject || 'Study Task',
        hours: Number(task.hours) || 1,
        status: task.status || 'pending',
      },
    ],
  }))

  setStudyPlan({
    dailyGoals,
  })

  console.log('Generated Plan:', dailyGoals)
}

  // Chatbot
  const sendChatMessage = async (message: string) => {
  if (!message.trim()) return

  // User message
  const userMessage = {
    id: Date.now().toString(),
    role: 'user',
    content: message,
  }

  // Fake AI response
  const botMessage = {
    id: (Date.now() + 1).toString(),
    role: 'assistant',
    content: `AI Study Assistant: Based on your schedule, you should focus on your highest priority subjects first and study consistently every day.`,
  }

  setChatMessages((prev) => [
    ...prev,
    userMessage,
    botMessage,
  ])
}

  return (
    <StoreContext.Provider
      value={{
        user,
        setUser,

        tasks,
        setTasks,
        tasksLoading,

        subjects,
        setSubjects,

        chatMessages,
        sendChatMessage,

        studyPlan,
        generateStudyPlan,

        addTask,
        updateTask,
        deleteTask,
        completeTask,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)

  if (!context) {
    throw new Error(
      'useStore must be used within StoreProvider'
    )
  }

  return context
}