'use client'

import { useState, useRef, useEffect } from 'react'
import { useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { format } from 'date-fns'
import { Send, Bot, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const prebuiltPrompts = [
  'Create a study plan for my exams',
  'How should I prepare for math in 5 days?',
  'What are effective study techniques?',
  'Help me prioritize my subjects',
]

export function ChatInterface() {
  const [input, setInput] = useState('')

  const { chatMessages, sendChatMessage } = useStore()

  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatMessages])

  const handleSend = async () => {
    if (!input.trim()) return

    await sendChatMessage(input)

    setInput('')
  }

  const handleKeyDown = async (
    e: React.KeyboardEvent
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      await handleSend()
    }
  }

  const handlePromptClick = (
    prompt: string
  ) => {
    setInput(prompt)
    inputRef.current?.focus()
  }

  return (
    <Card className="border-border/50 h-[calc(100vh-12rem)] flex flex-col">
      <CardHeader className="border-b border-border/50 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Bot className="h-5 w-5 text-primary" />
          </div>

          <div>
            <CardTitle className="text-lg">
              AI Study Assistant
            </CardTitle>

            <p className="text-xs text-muted-foreground">
              Powered by AI - Always ready to help
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        {/* Chat Messages */}

        <ScrollArea
          className="flex-1 p-4"
          ref={scrollRef}
        >
          <div className="space-y-4">
            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex gap-3',
                  message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                )}
              >
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}

                <div
                  className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-2.5',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  )}
                >
                  <p className="text-sm leading-relaxed">
                    {message.content}
                  </p>

                  <p
                    className={cn(
                      'text-[10px] mt-1',
                      message.role === 'user'
                        ? 'text-primary-foreground/70'
                        : 'text-muted-foreground'
                    )}
                  >
                    {message.timestamp
                      ? format(
                          new Date(message.timestamp),
                          'h:mm a'
                        )
                      : ''}
                  </p>
                </div>

                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback className="bg-secondary">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Quick Prompts */}

        <div className="p-4 pt-0">
          <div className="flex flex-wrap gap-2 mb-3">
            {prebuiltPrompts.map(
              (prompt, index) => (
                <button
                  key={index}
                  onClick={() =>
                    handlePromptClick(prompt)
                  }
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                >
                  {prompt}
                </button>
              )
            )}
          </div>

          {/* Input */}

          <div className="flex gap-2">
            <Input
              ref={inputRef}
              placeholder="Ask me anything about studying..."
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={handleKeyDown}
              className="flex-1"
            />

            <Button
              onClick={handleSend}
              disabled={!input.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-[10px] text-muted-foreground text-center mt-2">
            AI responses are simulated.
            Connect your backend API later for
            real AI functionality.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}