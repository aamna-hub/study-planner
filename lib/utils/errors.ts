/**
 * Validation Utilities
 * Comprehensive input validation for all forms and API calls
 */

export const validators = {
  // Email validation
  email: (value: string): { valid: boolean; error?: string } => {
    if (!value || value.trim().length === 0) {
      return { valid: false, error: 'Email is required' };
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return { valid: false, error: 'Please enter a valid email address' };
    }
    return { valid: true };
  },

  // Password validation
  password: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'Password is required' };
    }
    if (value.length < 8) {
      return { valid: false, error: 'Password must be at least 8 characters long' };
    }
    // Optionally add more strict requirements
    // if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
    //   return { valid: false, error: 'Password must contain uppercase, lowercase, and numbers' };
    // }
    return { valid: true };
  },

  // Name validation
  name: (value: string): { valid: boolean; error?: string } => {
    if (!value || value.trim().length === 0) {
      return { valid: false, error: 'Name is required' };
    }
    if (value.trim().length < 2) {
      return { valid: false, error: 'Name must be at least 2 characters long' };
    }
    if (value.length > 100) {
      return { valid: false, error: 'Name cannot exceed 100 characters' };
    }
    return { valid: true };
  },

  // Task title validation
  taskTitle: (value: string): { valid: boolean; error?: string } => {
    if (!value || value.trim().length === 0) {
      return { valid: false, error: 'Task title is required' };
    }
    if (value.trim().length < 3) {
      return { valid: false, error: 'Task title must be at least 3 characters long' };
    }
    if (value.length > 200) {
      return { valid: false, error: 'Task title cannot exceed 200 characters' };
    }
    return { valid: true };
  },

  // Subject validation
  subject: (value: string): { valid: boolean; error?: string } => {
    if (!value || value.trim().length === 0) {
      return { valid: false, error: 'Subject is required' };
    }
    if (value.trim().length < 2) {
      return { valid: false, error: 'Subject must be at least 2 characters long' };
    }
    if (value.length > 100) {
      return { valid: false, error: 'Subject cannot exceed 100 characters' };
    }
    return { valid: true };
  },

  // Deadline validation
  deadline: (value: string): { valid: boolean; error?: string } => {
    if (!value) {
      return { valid: false, error: 'Deadline is required' };
    }
    const deadlineDate = new Date(value);
    const now = new Date();
    if (deadlineDate <= now) {
      return { valid: false, error: 'Deadline must be in the future' };
    }
    return { valid: true };
  },

  // Priority validation
  priority: (value: string): { valid: boolean; error?: string } => {
    if (!['low', 'medium', 'high'].includes(value)) {
      return { valid: false, error: 'Invalid priority level' };
    }
    return { valid: true };
  },

  // Hours validation
  hours: (value: number): { valid: boolean; error?: string } => {
    if (typeof value !== 'number' || isNaN(value)) {
      return { valid: false, error: 'Hours must be a valid number' };
    }
    if (value < 0.5) {
      return { valid: false, error: 'Hours must be at least 0.5' };
    }
    if (value > 10) {
      return { valid: false, error: 'Hours cannot exceed 10' };
    }
    return { valid: true };
  },

  // Message validation
  message: (value: string): { valid: boolean; error?: string } => {
    if (!value || value.trim().length === 0) {
      return { valid: false, error: 'Message cannot be empty' };
    }
    if (value.length > 1000) {
      return { valid: false, error: 'Message is too long (max 1000 characters)' };
    }
    return { valid: true };
  },
};

/**
 * Error Handling Utilities
 * Standardized error responses and handling
 */

export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 400,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const errorMessages = {
  AUTH_FAILED: 'Authentication failed. Please check your credentials.',
  AUTH_REQUIRED: 'You must be logged in to perform this action.',
  INVALID_INPUT: 'Invalid input. Please check your data.',
  TASK_NOT_FOUND: 'Task not found.',
  USER_NOT_FOUND: 'User not found.',
  DUPLICATE_EMAIL: 'This email is already in use.',
  SERVER_ERROR: 'An error occurred. Please try again later.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You do not have permission to perform this action.',
};

export const handleError = (error: any): { message: string; code: string; statusCode: number } => {
  if (error instanceof AppError) {
    return {
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
    };
  }

  if (error instanceof TypeError) {
    return {
      message: errorMessages.NETWORK_ERROR,
      code: 'NETWORK_ERROR',
      statusCode: 503,
    };
  }

  if (error.message) {
    return {
      message: error.message,
      code: 'UNKNOWN_ERROR',
      statusCode: 500,
    };
  }

  return {
    message: errorMessages.SERVER_ERROR,
    code: 'UNKNOWN_ERROR',
    statusCode: 500,
  };
};

/**
 * API Response Utilities
 * Standardized API response format
 */

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
}

export const apiResponse = {
  success: <T>(data: T): ApiResponse<T> => ({
    success: true,
    data,
  }),

  error: (message: string, code: string = 'ERROR'): ApiResponse => ({
    success: false,
    error: { message, code },
  }),
};

/**
 * Rate Limiting Utilities
 * Basic rate limiting for API endpoints
 */

interface RateLimitStore {
  [key: string]: { count: number; resetTime: number };
}

const rateLimitStore: RateLimitStore = {};

export const rateLimit = (identifier: string, limit: number = 10, windowMs: number = 60000) => {
  const now = Date.now();
  const key = identifier;

  if (!rateLimitStore[key]) {
    rateLimitStore[key] = { count: 1, resetTime: now + windowMs };
    return { allowed: true, remaining: limit - 1 };
  }

  const record = rateLimitStore[key];

  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + windowMs;
    return { allowed: true, remaining: limit - 1 };
  }

  if (record.count >= limit) {
    return { allowed: false, remaining: 0, retryAfter: record.resetTime - now };
  }

  record.count++;
  return { allowed: true, remaining: limit - record.count };
};
