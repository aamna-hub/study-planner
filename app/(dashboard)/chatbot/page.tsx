'use client'

import { ChatInterface } from '@/components/chatbot/chat-interface'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Lightbulb, BookOpen, Clock, Target } from 'lucide-react'

const tips = [
  {
    icon: Clock,
    title: 'Pomodoro Technique',
    description: 'Study for 25 minutes, then take a 5-minute break to maintain focus.',
  },
  {
    icon: BookOpen,
    title: 'Active Recall',
    description: 'Test yourself regularly instead of just re-reading notes.',
  },
  {
    icon: Target,
    title: 'Set Clear Goals',
    description: 'Break down large topics into smaller, achievable objectives.',
  },
  {
    icon: Lightbulb,
    title: 'Spaced Repetition',
    description: 'Review material at increasing intervals for better retention.',
  },
]

export default function ChatbotPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
          AI Study Assistant
        </h1>

        <p className="text-muted-foreground mt-1">
          Get personalized study advice and create smart study plans
        </p>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <ChatInterface />
        </div>

        {/* Tips Sidebar */}
        <div className="space-y-4">

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                Study Tips
              </CardTitle>

              <CardDescription>
                Quick tips to improve your learning
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {tips.map((tip, index) => (
                <div key={index} className="flex gap-3">

                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                    <tip.icon className="h-4 w-4 text-primary" />
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      {tip.title}
                    </h4>

                    <p className="text-xs text-muted-foreground mt-0.5">
                      {tip.description}
                    </p>
                  </div>

                </div>
              ))}
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  )
}