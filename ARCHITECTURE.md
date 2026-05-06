# 🏗️ System Architecture Overview

## Application Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      SAFE DRIVE SYSTEM                          │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                         │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐   ┌──────────────┐   ┌─────────────────┐     │
│  │   Landing   │──▶│     Auth     │──▶│   Dashboard     │     │
│  │    Page     │   │  Login/Signup│   │  (Role-based)   │     │
│  └─────────────┘   └──────────────┘   └─────────────────┘     │
│                                               │                  │
│                          ┌────────────────────┼────────────┐    │
│                          ▼                    ▼            ▼    │
│                  ┌──────────────┐   ┌──────────────┐  ┌──────┐│
│                  │    Driver    │   │  Instructor  │  │ Admin││
│                  │  Dashboard   │   │  Dashboard   │  │ Dash ││
│                  └──────────────┘   └──────────────┘  └──────┘│
│                          │                                      │
│                          ▼                                      │
│                  ┌──────────────┐                              │
│                  │     Test     │                              │
│                  │  Interface   │                              │
│                  └──────────────┘                              │
│                          │                                      │
│                          ▼                                      │
│                  ┌──────────────┐                              │
│                  │   Results    │                              │
│                  │     Page     │                              │
│                  └──────────────┘                              │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS API Calls
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│              BACKEND (Supabase Edge Functions - Deno)            │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────┐   ┌──────────────────┐   ┌─────────────┐ │
│  │  Authentication │   │    Scenarios     │   │    Tests    │ │
│  │    Routes       │   │     Routes       │   │   Routes    │ │
│  ├─────────────────┤   ├──────────────────┤   ├─────────────┤ │
│  │ • POST /signup  │   │ • GET /scenarios │   │ • POST      │ │
│  │ • GET /session  │   │ • POST /scenarios│   │   /start    │ │
│  └─────────────────┘   │ • GET /hazards   │   │ • POST      │ │
│                         └──────────────────┘   │   /responses│ │
│  ┌─────────────────┐                          │ • POST      │ │
│  │     Users &     │                          │   /complete │ │
│  │   Analytics     │                          └─────────────┘ │
│  ├─────────────────┤                                           │
│  │ • GET /users    │   ┌─────────────────────────────────┐   │
│  │ • GET /tests    │   │  Scoring & Validation Logic     │   │
│  │ • GET /analytics│   │  • Reaction time calculation    │   │
│  └─────────────────┘   │  • Correctness determination    │   │
│                         │  • Results aggregation          │   │
│                         └─────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
                              │
                              │ Data Operations
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│               DATABASE (Supabase KV Store)                       │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  user:{id}              scenario:{id}            test:{id}      │
│  ├─ id                  ├─ id                    ├─ id          │
│  ├─ email               ├─ title                 ├─ userId      │
│  ├─ name                ├─ difficulty            ├─ scenarios[] │
│  ├─ role                ├─ description           ├─ startedAt   │
│  └─ createdAt           ├─ videoUrl              └─ status      │
│                         └─ createdAt                            │
│                                                                  │
│  hazard:{scenarioId}:{id}    response:{testId}:{scenarioId}    │
│  ├─ id                        ├─ id                             │
│  ├─ scenarioId                ├─ testId                         │
│  ├─ appearTime                ├─ userId                         │
│  ├─ severity                  ├─ scenarioId                     │
│  └─ description               ├─ clickTime                      │
│                                ├─ isCorrect                      │
│  result:{userId}:{testId}     └─ reactionTime                   │
│  ├─ testId                                                      │
│  ├─ userId                                                      │
│  ├─ totalScore                                                  │
│  ├─ correctCount                                                │
│  ├─ missedCount                                                 │
│  ├─ avgReactionTime                                             │
│  └─ completedAt                                                 │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

## User Journey Flows

### 1. Driver Journey
```
Sign Up → Login → View Dashboard → Start Test → Watch Videos → 
Click on Hazards → Complete Test → View Results → Review History
```

### 2. Instructor Journey
```
Sign Up → Login → View Dashboard → Select Driver → 
View Performance → See Test History → Track Progress
```

### 3. Admin Journey
```
Sign Up → Login → View Dashboard → Create Scenarios → 
Add Hazards → Manage Users → View Analytics
```

## Data Flow Example: Taking a Test

```
1. Driver clicks "Start Test"
   ↓
2. Frontend → POST /tests/start
   ↓
3. Backend fetches 10 random scenarios from database
   ↓
4. Backend creates test record: test:{testId}
   ↓
5. Frontend receives test + scenarios
   ↓
6. Driver watches video and clicks on hazard
   ↓
7. Frontend → POST /tests/{id}/responses
   ↓
8. Backend calculates:
   - Reaction time = clickTime - hazardAppearTime
   - isCorrect = reactionTime <= 3000ms
   ↓
9. Backend stores: response:{testId}:{scenarioId}
   ↓
10. Repeat steps 6-9 for all 10 scenarios
   ↓
11. Driver completes last scenario
   ↓
12. Frontend → POST /tests/{id}/complete
   ↓
13. Backend:
    - Fetches all responses
    - Calculates: totalScore, avgReactionTime
    - Stores: result:{userId}:{testId}
   ↓
14. Frontend displays results page
```

## Security Model

```
┌─────────────────────────────────────────────────────────┐
│                  Request Flow                           │
└─────────────────────────────────────────────────────────┘

Frontend Request
    │
    │ Includes: Authorization: Bearer {accessToken}
    ▼
Backend Middleware
    │
    ├─▶ Parse Authorization header
    │
    ├─▶ Extract access token
    │
    ├─▶ Validate with Supabase Auth
    │
    ├─▶ Get user ID from token
    │
    ├─▶ Fetch user role from database
    │
    └─▶ Check permissions for requested action
         │
         ├─▶ ✅ Allowed → Process request
         │
         └─▶ ❌ Denied → Return 401/403 error
```

## Technology Stack Visual

```
┌──────────────────────────────────────────────────────┐
│                   TECHNOLOGY LAYERS                  │
├──────────────────────────────────────────────────────┤
│                                                      │
│  🎨 UI Layer                                         │
│  ├─ React 18                                        │
│  ├─ TypeScript                                      │
│  ├─ Tailwind CSS                                    │
│  └─ Radix UI / Shadcn UI                           │
│                                                      │
│  🔧 State Management                                │
│  ├─ React Hooks (useState, useEffect)              │
│  └─ Local Component State                          │
│                                                      │
│  🌐 API Layer                                        │
│  ├─ Fetch API                                       │
│  ├─ REST API calls                                  │
│  └─ JSON data format                                │
│                                                      │
│  🔐 Authentication                                   │
│  ├─ Supabase Auth                                   │
│  ├─ JWT access tokens                               │
│  └─ Session management                              │
│                                                      │
│  ⚙️ Backend Runtime                                  │
│  ├─ Deno (JavaScript/TypeScript)                    │
│  ├─ Hono (web framework)                            │
│  └─ Supabase Edge Functions                         │
│                                                      │
│  💾 Data Layer                                       │
│  ├─ Supabase PostgreSQL                             │
│  ├─ KV Store                                        │
│  └─ JSON data structures                            │
│                                                      │
└──────────────────────────────────────────────────────┘
```

## Key Concepts

### Role-Based Access Control (RBAC)
- **Driver**: Can only access own data and take tests
- **Instructor**: Can view driver data but not modify
- **Admin**: Full system access, can create scenarios

### Test Scoring Algorithm
```
totalScore = (correctHazards / 10) × 100

isCorrect = |clickTime - hazardAppearTime| ≤ 3000ms

reactionTime = clickTime - hazardAppearTime (if correct)

avgReactionTime = sum(reactionTimes) / correctCount
```

### Database Key Patterns
```
user:{userId}                    - User profiles
scenario:{scenarioId}            - Scenario definitions
hazard:{scenarioId}:{hazardId}  - Hazard points in scenarios
test:{testId}                    - Active tests
response:{testId}:{scenarioId}  - User responses
result:{userId}:{testId}         - Final test results
```

---

This architecture provides a scalable, secure, and maintainable system for hazard perception training.
