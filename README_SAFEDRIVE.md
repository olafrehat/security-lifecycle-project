# Safe Drive Multimedia Simulator for Hazard Perception

A complete web-based hazard perception training platform for driving license examinations. Built with React, Tailwind CSS, and Supabase.

## 🚗 System Overview

This platform simulates hazard perception tests used in driving license examinations. Users watch driving scenario videos and click when they detect a hazard. The system measures reaction time, evaluates accuracy, and generates detailed performance analytics.

## 👥 User Roles

### 1. Driver (Test Taker)
- Take hazard perception tests with 10 video scenarios
- Click when hazards are detected
- View test results with scores and reaction times
- Track performance history and progress

### 2. Instructor
- View list of all drivers
- Monitor individual driver performance
- Access detailed test history per driver
- View performance analytics

### 3. Admin
- Manage users (view all users and roles)
- Create and manage hazard scenarios
- Upload video scenarios (placeholder support)
- View system-wide statistics and reports

## 🏗️ Architecture

### Frontend (React + Tailwind CSS)
- **Landing Page**: Introduction and system overview
- **Authentication**: Login/Signup with role selection
- **Role-based Dashboards**: Different interfaces for each user type
- **Test Interface**: Video-based hazard detection with timer
- **Results Page**: Detailed feedback and recommendations
- **Fully Responsive**: Works on desktop and mobile browsers

### Backend (Supabase Edge Functions - Deno Runtime)

**Important Note**: The backend runs on Supabase Edge Functions which use the **Deno runtime** (not traditional Node.js). However, Deno is very similar to Node.js:
- Uses JavaScript/TypeScript
- Can import npm packages via `npm:` prefix
- Similar APIs and patterns to Node.js
- More secure and modern than Node.js

#### API Endpoints:

**Authentication:**
- `POST /auth/signup` - Create new user account
- `GET /auth/session` - Get current user session

**Scenarios:**
- `GET /scenarios` - Get all hazard scenarios
- `POST /scenarios` - Create new scenario (admin only)
- `GET /scenarios/:id/hazards` - Get hazards for a scenario

**Tests:**
- `POST /tests/start` - Start a new test with 10 random scenarios
- `POST /tests/:id/responses` - Submit hazard click response
- `POST /tests/:id/complete` - Complete test and calculate results

**Users & Analytics:**
- `GET /users` - Get all users (instructor/admin only)
- `GET /users/:id/tests` - Get user's test history
- `GET /analytics/system` - Get system-wide statistics (admin only)

### Database Structure (Supabase KV Store)

The system uses Supabase's key-value store for data persistence:

**Users**: `user:{userId}`
- id, email, name, role, createdAt

**Scenarios**: `scenario:{scenarioId}`
- id, title, difficulty, description, videoUrl, createdAt, createdBy

**Hazards**: `hazard:{scenarioId}:{hazardId}`
- id, scenarioId, appearTime (ms), severity, description

**Tests**: `test:{testId}`
- id, userId, scenarios[], startedAt, status, completedAt

**Responses**: `response:{testId}:{scenarioId}`
- id, testId, userId, scenarioId, clickTime, hazardDetected, isCorrect, reactionTime

**Results**: `result:{userId}:{testId}`
- testId, userId, totalScore, correctCount, missedCount, avgReactionTime, completedAt

## 🎯 Test Logic

### Hazard Detection System
1. Each test contains exactly 10 video scenarios
2. Each scenario has predefined hazard timestamps
3. When a user clicks:
   - System records the click timestamp
   - Calculates reaction time from hazard appearance
   - Response is correct if clicked within 3 seconds of hazard
4. No pausing, skipping, or replaying videos during test

### Scoring Algorithm
- **Score**: (Correct Hazards / 10) × 100%
- **Reaction Time**: Time difference between hazard appearance and click
- **Pass Threshold**: Typically 60-70% (configurable)

## 🚀 Getting Started

### Default Test Accounts

You can create accounts with any of these roles:
- **Driver**: For taking tests
- **Instructor**: For monitoring students
- **Admin**: For managing content and users

### Creating Scenarios (Admin)

1. Log in as Admin
2. Go to "Scenarios" tab
3. Click "Add Scenario"
4. Fill in:
   - Title (e.g., "Urban Junction Scenario")
   - Difficulty (Easy/Medium/Hard)
   - Description
   - Video URL (optional - uses placeholder if empty)
5. System automatically creates sample hazard timestamps

### Taking a Test (Driver)

1. Log in as Driver
2. Click "Start New Test"
3. Watch 10 video scenarios
4. Click "Click When You See a Hazard" when you spot danger
5. View results with:
   - Overall score percentage
   - Correct vs missed hazards
   - Average reaction time
   - Performance recommendations

## 📊 Analytics Features

### Driver Dashboard
- Total tests completed
- Average score across all tests
- Average reaction time
- Complete test history

### Instructor Dashboard
- List of all drivers
- Individual driver performance
- Test history per driver
- Performance trends

### Admin Dashboard
- Total system users
- Total scenarios available
- System-wide average score
- Total tests completed
- User management
- Scenario management

## 🎨 Design Features

- **Modern UI**: Clean, professional design with gradient backgrounds
- **Driving Safety Theme**: Blue/indigo color scheme representing safety
- **Responsive Layout**: Works on all screen sizes
- **Toast Notifications**: Real-time feedback for user actions
- **Loading States**: Visual feedback during async operations
- **Error Handling**: Comprehensive error messages and logging

## 🔒 Security Features

- **Role-based Access Control**: Different permissions for each role
- **Secure Authentication**: Supabase Auth with access tokens
- **Protected Routes**: Backend validates user permissions
- **Session Management**: Automatic token refresh and expiry

## 📝 Note About Video Content

The system currently uses **video placeholders**. In a production environment, actual driving hazard videos would be uploaded by administrators. The placeholders demonstrate the system architecture and flow.

## 🎓 Educational Purpose

This system is designed for **educational and demonstration purposes**. It showcases:
- Multi-role web application architecture
- Real-time data tracking and analytics
- Video-based testing interfaces
- Role-based access control
- Professional UI/UX design
- Full-stack application development

## 📈 Future Enhancements

Potential additions for production use:
- Video file upload to Supabase Storage
- VR integration for immersive training
- More detailed scenario configuration
- Certificate generation
- Mobile app versions
- Multiplayer/competitive modes
- AI-powered hazard detection analysis

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI Components**: Radix UI, Shadcn UI
- **Backend**: Supabase Edge Functions (Deno runtime)
- **Database**: Supabase PostgreSQL + KV Store
- **Authentication**: Supabase Auth
- **Notifications**: Sonner (toast notifications)
- **Icons**: Lucide React

---

**Safe Drive** - Professional Hazard Perception Training Platform
