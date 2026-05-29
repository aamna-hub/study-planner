interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatRequest {
  message: string;
  userId: string;
  conversationId?: string;
}

interface ChatResponse {
  success: boolean;
  message?: Message;
  error?: string;
}

interface PrebuiltPrompt {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: string;
  category: 'planning' | 'motivation' | 'tips' | 'help';
}

export const chatbotService = {
  prebuiltPrompts: [
    {
      id: 'urgent-tasks',
      title: 'What should I study urgently?',
      description: 'Get recommendations for urgent tasks',
      prompt:
        'Based on my current tasks and deadlines, what should I prioritize studying right now?',
      icon: 'Zap',
      category: 'planning',
    },
    {
      id: 'study-tips',
      title: 'Give me study tips',
      description: 'Get personalized study techniques',
      prompt:
        'What are some effective study techniques I can use for difficult subjects?',
      icon: 'Lightbulb',
      category: 'tips',
    },
    {
      id: 'motivation',
      title: 'Motivate me',
      description: 'Get motivational advice',
      prompt:
        'I&apos;m feeling overwhelmed with my studies. Can you help motivate me and suggest ways to manage my workload?',
      icon: 'Heart',
      category: 'motivation',
    },
    {
      id: 'schedule-help',
      title: 'Help with schedule',
      description: 'Get scheduling assistance',
      prompt:
        'Can you help me create a balanced study schedule that doesn&apos;t overwhelm me?',
      icon: 'Clock',
      category: 'help',
    },
    {
      id: 'exam-prep',
      title: 'Exam preparation tips',
      description: 'Learn exam prep strategies',
      prompt:
        'I have exams coming up. What&apos;s the best way to prepare and retain information?',
      icon: 'BookOpen',
      category: 'tips',
    },
    {
      id: 'time-management',
      title: 'Time management advice',
      description: 'Improve time management',
      prompt:
        'I struggle with time management. How can I make better use of my study time?',
      icon: 'Timer',
      category: 'help',
    },
  ] as PrebuiltPrompt[],

  async sendMessage(data: ChatRequest): Promise<ChatResponse> {
    try {
      if (!data.message.trim()) {
        return { success: false, error: 'Message cannot be empty' };
      }

      if (data.message.length > 1000) {
        return { success: false, error: 'Message is too long (max 1000 characters)' };
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', ...data }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Send message failed' };
      }

      const result = await response.json();
      return {
        success: true,
        message: {
          id: result.messageId || `msg-${Date.now()}`,
          role: 'assistant',
          content: result.response,
          timestamp: new Date(),
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Send message error',
      };
    }
  },

  async getConversationHistory(
    userId: string,
    conversationId: string
  ): Promise<{ success: boolean; messages?: Message[]; error?: string }> {
    try {
      const response = await fetch(
        `/api/chat?userId=${userId}&conversationId=${conversationId}`
      );

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Fetch history failed' };
      }

      const result = await response.json();
      return { success: true, messages: result.messages };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Fetch history error',
      };
    }
  },

  getPrebuiltPrompts(): PrebuiltPrompt[] {
    return this.prebuiltPrompts;
  },

  getPromptsForCategory(category: 'planning' | 'motivation' | 'tips' | 'help'): PrebuiltPrompt[] {
    return this.prebuiltPrompts.filter((p) => p.category === category);
  },
};
