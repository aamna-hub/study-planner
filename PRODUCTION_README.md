# StudyAI - Smart Study Planner with AI Chatbot

A production-ready web application designed to help students manage their studies effectively with an AI-powered chatbot assistant, intelligent study planning, and progress tracking.

## Project Structure

```
app/
├── (auth)/                    # Authentication routes
│   ├── login/
│   ├── signup/
│   └── layout.tsx
├── (dashboard)/              # Protected dashboard routes
│   ├── dashboard/            # Main dashboard with overview
│   ├── planner/              # Study planner with calendar/list
│   ├── chatbot/              # AI chatbot interface
│   ├── profile/              # User profile management
│   └── layout.tsx
├── api/
│   ├── auth/route.ts         # Authentication endpoints
│   ├── tasks/route.ts        # Task management endpoints
│   ├── chat/route.ts         # AI chatbot endpoints
│   └── study-plan/route.ts   # Study plan generation
├── layout.tsx
└── page.tsx                  # Landing page

lib/
├── services/                 # Business logic layer
│   ├── auth-service.ts       # Authentication operations
│   ├── task-service.ts       # Task management operations
│   ├── study-plan-service.ts # Study plan generation
│   ├── chatbot-service.ts    # Chatbot operations
│   └── index.ts
├── utils/
│   ├── errors.ts            # Error handling & validation
│   └── validation.ts        # Input validation utilities
├── store.tsx                # Global state management
├── auth.tsx                 # Auth context provider
├── types.ts                 # TypeScript interfaces
└── utils.ts                 # UI utilities

components/
├── sidebar.tsx              # Navigation sidebar
├── dashboard/               # Dashboard components
├── planner/                 # Planner components
├── chatbot/                 # Chatbot components
└── ui/                      # Shadcn UI components
```

## Key Features

### 1. Authentication System
- Email/password signup and login
- Session management with token validation
- User profile management
- Ready for IBM App ID integration

**Integration Points:**
- Replace mock authentication in `/app/api/auth/route.ts` with IBM App ID OAuth
- Implement password hashing with bcryptjs
- Add email verification flow

### 2. Task Management
- Create, read, update, delete tasks
- Set priorities (low, medium, high) and deadlines
- Track estimated vs completed hours
- Filter by subject and status

**Integration Points:**
- Connect to IBM Cloudant database in `/app/api/tasks/route.ts`
- Replace in-memory storage with actual DB queries
- Add data persistence

### 3. Intelligent Study Plan Engine
- Automatic priority scoring based on:
  - Days until deadline (urgency)
  - Task difficulty/priority
  - Estimated hours required
- Intelligent task distribution across study days
- Prevents overloading (max 6-8 hours per day)
- Respects study day preferences

### 4. AI Chatbot Assistant
- Pre-built study prompts (planning, motivation, tips)
- Conversation history tracking
- Study-specific suggestions and guidance
- Ready for OpenAI/Watson integration

**Integration Options:**
1. **Vercel AI SDK** (Recommended):
   ```typescript
   import { streamText } from 'ai';
   import { openai } from '@ai-sdk/openai';
   ```

2. **IBM Watson Assistant**:
   ```typescript
   import AssistantV2 from 'ibm-watson/assistant/v2';
   ```

3. **OpenAI Direct**:
   ```typescript
   import OpenAI from 'openai';
   ```

## Services Layer

All business logic is abstracted into services for maintainability and testability:

### Auth Service (`lib/services/auth-service.ts`)
```typescript
authService.login(credentials)
authService.signup(userData)
authService.logout()
authService.validateToken(token)
```

### Task Service (`lib/services/task-service.ts`)
```typescript
taskService.createTask(taskData)
taskService.getTasks(userId)
taskService.updateTask(id, updates)
taskService.deleteTask(id)
taskService.completeTask(id)
```

### Study Plan Service (`lib/services/study-plan-service.ts`)
```typescript
studyPlanService.calculatePriority(task)        // Priority scoring algorithm
studyPlanService.generateStudyPlan(tasks)       // Create optimized schedule
studyPlanService.getAISuggestedSchedule(tasks)  // AI-powered planning
```

### Chatbot Service (`lib/services/chatbot-service.ts`)
```typescript
chatbotService.sendMessage(message)
chatbotService.getConversationHistory(userId, conversationId)
chatbotService.getPrebuiltPrompts()
```

## Error Handling & Validation

### Input Validation (`lib/utils/errors.ts`)
```typescript
validators.email(value)
validators.password(value)
validators.taskTitle(value)
validators.deadline(value)
validators.hours(value)
// ... more validators
```

### Error Handling
```typescript
// Standardized error responses
throw new AppError('INVALID_INPUT', 'Email is required', 400);

// Error handling in services
const response = handleError(error);
```

## Global State Management

Using React Context with async operations:

```typescript
const { user, tasks, addTask, fetchTasks, sendChatMessage } = useStore();
```

Key actions:
- `fetchTasks(userId)` - Load user tasks
- `addTask(taskData)` - Create new task
- `updateTask(id, updates)` - Modify task
- `deleteTask(id)` - Remove task
- `sendChatMessage(message)` - Send to chatbot
- `generateStudyPlan()` - Create study schedule

## API Endpoints

### Authentication
- `POST /api/auth` - Login, signup, validate token, logout

### Tasks
- `GET /api/tasks?userId={id}` - Get user tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks` - Update task
- `DELETE /api/tasks` - Delete task
- `PATCH /api/tasks` - Mark complete

### Chat
- `POST /api/chat` - Send message / get history
- `GET /api/chat?userId={id}&conversationId={id}` - Get chat history

## Integration Checklist

### Phase 1: Database
- [ ] Set up IBM Cloudant or alternative database
- [ ] Create collections for users, tasks, chat history
- [ ] Update API routes with DB queries
- [ ] Test CRUD operations

### Phase 2: Authentication
- [ ] Implement IBM App ID OAuth
- [ ] Add password hashing (bcryptjs)
- [ ] Set up JWT token generation
- [ ] Add email verification
- [ ] Implement session management

### Phase 3: AI Integration
- [ ] Choose AI provider (Vercel AI SDK, OpenAI, Watson)
- [ ] Implement streaming responses
- [ ] Add context awareness to chatbot
- [ ] Test conversation quality

### Phase 4: Deployment
- [ ] Set up environment variables
- [ ] Deploy to Vercel or IBM Cloud
- [ ] Configure databases for production
- [ ] Set up monitoring and logging
- [ ] Add rate limiting and security headers

## Environment Variables

Required environment variables:

```env
# Authentication
IBM_APPID_CLIENT_ID=
IBM_APPID_SECRET=
IBM_APPID_DISCOVERY_ENDPOINT=

# Database
CLOUDANT_URL=
CLOUDANT_API_KEY=
CLOUDANT_DB_NAME=

# AI Integration
OPENAI_API_KEY=          # For OpenAI
WATSON_API_KEY=          # For IBM Watson
AI_GATEWAY_API_KEY=      # For Vercel AI Gateway

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Development

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start dev server:
   ```bash
   pnpm dev
   ```

3. Open http://localhost:3000

## Key Design Patterns

### Services Layer Pattern
All external operations (API calls, DB queries) are abstracted into services for:
- Easy testing with mocks
- Centralized error handling
- Consistent interfaces

### Context-Based State Management
- Minimal prop drilling
- Centralized async operations
- Easy to test and debug

### Validation-First Approach
- All inputs validated before API calls
- Standardized error messages
- User-friendly feedback

## Performance Considerations

1. **Task Loading**: Tasks are fetched on demand to reduce initial load
2. **Study Plan Generation**: Algorithm runs client-side; scales to 100+ tasks
3. **Chat History**: Stored in mock storage; ready for DB optimization
4. **UI Responsiveness**: Components use loading states for async operations

## Security Considerations

- ✅ Input validation on all forms
- ✅ Error messages don't leak sensitive data
- ✅ Token-based authentication
- ✅ Session expiration (24 hours)
- TODO: CSRF protection
- TODO: Rate limiting on APIs
- TODO: HTTPS-only cookies
- TODO: SQL injection prevention (when using actual DB)

## Contributing

1. Follow the existing code structure
2. Add error handling to new functions
3. Validate all user inputs
4. Add JSDoc comments to functions
5. Test edge cases

## Support

For issues or questions, please refer to the inline comments in:
- `/app/api/**/route.ts` - API integration points
- `/lib/services/*.ts` - Service layer documentation
- `/lib/utils/errors.ts` - Error handling guide
