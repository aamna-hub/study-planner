import { Task, StudyPlan } from '@/lib/types';

interface PriorityScore {
  taskId: string;
  score: number;
  urgency: number;
  difficulty: number;
}

interface StudyPlanRequest {
  tasks: Task[];
  hoursPerDay?: number;
  studyDays?: string[];
}

interface StudyPlanResponse {
  success: boolean;
  plan?: StudyPlan;
  error?: string;
}

export const studyPlanService = {
  /**
   * Calculate priority score for a task based on multiple factors
   * Score = (urgency * 0.5) + (difficulty * 0.3) + (hoursRemaining * 0.2)
   */
  calculatePriority(task: Task): number {
    const now = new Date();
    const deadline = new Date(task.deadline);
    const daysUntilDeadline = Math.ceil(
      (deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );

    // Urgency: 0-1, closer to deadline = higher urgency
    const urgency = Math.max(0, Math.min(1, 1 - daysUntilDeadline / 14));

    // Difficulty: map priority to 0-1
    const difficultyMap = { low: 0.3, medium: 0.6, high: 0.9 };
    const difficulty = difficultyMap[task.priority];

    // Hours remaining: normalized to 0-1 (assume max 10 hours)
    const hoursRemaining = Math.min(1, task.hoursEstimated / 10);

    return urgency * 0.5 + difficulty * 0.3 + hoursRemaining * 0.2;
  },

  /**
   * Generate study plan that distributes tasks intelligently
   */
  generateStudyPlan(
    tasks: Task[],
    hoursPerDay: number = 6,
    studyDays: string[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  ): StudyPlan {
    // Calculate priority scores for all tasks
    const tasksWithScores = tasks
      .map((task) => ({
        ...task,
        priorityScore: this.calculatePriority(task),
      }))
      .sort((a, b) => b.priorityScore - a.priorityScore);

    // Distribute tasks across days
    const dailyPlans = new Map<string, { tasks: Task[]; hoursUsed: number }>();
    studyDays.forEach((day) => {
      dailyPlans.set(day, { tasks: [], hoursUsed: 0 });
    });

    // Assign tasks to days using greedy algorithm
    tasksWithScores.forEach((task) => {
      // Find the day with most available hours
      let bestDay: string | null = null;
      let maxAvailableHours = 0;

      for (const [day, plan] of dailyPlans.entries()) {
        const availableHours = hoursPerDay - plan.hoursUsed;
        if (availableHours >= task.hoursEstimated && availableHours > maxAvailableHours) {
          bestDay = day;
          maxAvailableHours = availableHours;
        }
      }

      // If no day has enough space, find any day with available hours
      if (!bestDay) {
        for (const [day, plan] of dailyPlans.entries()) {
          const availableHours = hoursPerDay - plan.hoursUsed;
          if (availableHours > 0 && availableHours > maxAvailableHours) {
            bestDay = day;
            maxAvailableHours = availableHours;
          }
        }
      }

      // Assign task to best day
      if (bestDay) {
        const dayPlan = dailyPlans.get(bestDay)!;
        dayPlan.tasks.push(task);
        dayPlan.hoursUsed += Math.min(task.hoursEstimated, hoursPerDay - dayPlan.hoursUsed);
      }
    });

    // Convert to StudyPlan format
    const schedule = Array.from(dailyPlans.entries()).map(([day, plan]) => ({
      day,
      tasks: plan.tasks,
      totalHours: plan.hoursUsed,
    }));

    return {
      id: `plan-${Date.now()}`,
      userId: tasks[0]?.userId || '',
      createdAt: new Date(),
      schedule,
      totalTasksPlanned: tasks.length,
      completionRate: 0,
    };
  },

  /**
   * Get AI-suggested schedule (placeholder for actual AI integration)
   */
  async getAISuggestedSchedule(tasks: Task[]): Promise<StudyPlanResponse> {
    try {
      const response = await fetch('/api/study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'generate', tasks }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Generate plan failed' };
      }

      const result = await response.json();
      return { success: true, plan: result.plan };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Generate plan error',
      };
    }
  },

  /**
   * Recalculate plan after task changes
   */
  updateStudyPlan(
    existingPlan: StudyPlan,
    tasks: Task[]
  ): StudyPlan {
    const hoursPerDay = 6; // Default
    return this.generateStudyPlan(tasks, hoursPerDay);
  },
};
