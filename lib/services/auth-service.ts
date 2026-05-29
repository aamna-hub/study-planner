import { User, Task, StudyPlan } from '@/lib/types';

interface LoginRequest {
  email: string;
  password: string;
}

interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', ...data }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Login failed' };
      }

      const result = await response.json();
      return { success: true, user: result.user, token: result.token };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Login error',
      };
    }
  },

  async signup(data: SignupRequest): Promise<AuthResponse> {
    try {
      if (!data.email || !data.password || !data.name) {
        return { success: false, error: 'Missing required fields' };
      }

      if (data.password.length < 8) {
        return { success: false, error: 'Password must be at least 8 characters' };
      }

      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'signup', ...data }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { success: false, error: error.message || 'Signup failed' };
      }

      const result = await response.json();
      return { success: true, user: result.user, token: result.token };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Signup error',
      };
    }
  },

  async logout(): Promise<void> {
    try {
      await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  async validateToken(token: string): Promise<{ valid: boolean; user?: User }> {
    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'validate', token }),
      });

      if (!response.ok) {
        return { valid: false };
      }

      const result = await response.json();
      return { valid: true, user: result.user };
    } catch (error) {
      return { valid: false };
    }
  },
};
