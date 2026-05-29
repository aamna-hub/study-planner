import { Task } from '@/lib/types';

interface CreateTaskRequest {
  title: string;
  subject: string;
  description?: string;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
  hoursEstimated: number;
  userId: string;
}

interface UpdateTaskRequest extends Partial<CreateTaskRequest> {
  id: string;
}

interface TasksResponse {
  success: boolean;
  tasks?: Task[];
  task?: Task;
  error?: string;
}

export const taskService = {
  async createTask(data: CreateTaskRequest): Promise<TasksResponse> {
    try {
      if (!data.title || !data.subject || !data.deadline) {
        return { success: false, error: 'Missing required fields' };
      }

      if (data.hoursEstimated < 0.5 || data.hoursEstimated > 10) {
        return {
          success: false,
          error: 'Hours must be between 0.5 and 10',
        };
      }

      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', ...data }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Create task failed' };
      }

      const result = await response.json();
      return { success: true, task: result.task };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Create task error',
      };
    }
  },

  async getTasks(userId: string): Promise<TasksResponse> {
    try {
      const response = await fetch(`/api/tasks?userId=${userId}`);

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Fetch tasks failed' };
      }

      const result = await response.json();
      return { success: true, tasks: result.tasks };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Fetch tasks error',
      };
    }
  },

  async updateTask(data: UpdateTaskRequest): Promise<TasksResponse> {
    try {
      const response = await fetch('/api/tasks', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update', ...data }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Update task failed' };
      }

      const result = await response.json();
      return { success: true, task: result.task };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Update task error',
      };
    }
  },

  async deleteTask(id: string): Promise<TasksResponse> {
    try {
      const response = await fetch('/api/tasks', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Delete task failed' };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Delete task error',
      };
    }
  },

  async completeTask(id: string): Promise<TasksResponse> {
    try {
      const response = await fetch('/api/tasks', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, completed: true }),
      });

      if (!response.ok) {
        const error = await response.json();
        return {
          success: false,
          error: error.message || 'Complete task failed',
        };
      }

      const result = await response.json();
      return { success: true, task: result.task };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Complete task error',
      };
    }
  },
};
