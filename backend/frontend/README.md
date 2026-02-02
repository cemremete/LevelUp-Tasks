# LevelUp Tasks 

A gamified task management app that turns your productivity into an adventure. Complete tasks, earn XP, level up, unlock achievements, and compete on leaderboards!

## Features

- **Gamification System** - Earn XP for completing tasks, level up, maintain streaks
- **Achievement System** - Unlock badges from common to legendary rarity
- **Real-time Leaderboards** - Compete globally and weekly with other users
- **Beautiful UI** - Neon cosmic design with smooth animations
- **Daily Quests** - Extra challenges for bonus XP

## Tech Stack

### Backend
- Node.js + Express
- PostgreSQL with Prisma ORM
- JWT Authentication
- Socket.io for real-time updates

### Frontend
- Vue.js 3 (Composition API)
- Pinia for state management
- Vue Router
- TailwindCSS
- Vite

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install

# Set up your .env file
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
npx prisma migrate dev

# Seed the database
npm run seed

# Start the server
npm run dev
```

### Frontend Setup

```bash
cd backend/frontend
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`

## Docker Setup

For quick deployment with Docker:

```bash
cd backend/frontend
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- Backend API on port 3000
- Frontend on port 5173

## API Endpoints

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/complete` - Complete task (earn XP!)

### Gamification
- `GET /api/gamification/xp` - XP details
- `GET /api/gamification/level` - Level info
- `GET /api/gamification/streak` - Streak info
- `GET /api/gamification/daily-quest` - Daily quest

### Leaderboard
- `GET /api/leaderboard/global` - Global rankings
- `GET /api/leaderboard/weekly` - Weekly rankings
- `GET /api/leaderboard/rank` - Your rank

### Achievements
- `GET /api/achievements` - All achievements
- `GET /api/achievements/unlocked` - Your unlocked achievements
- `GET /api/achievements/progress` - Achievement progress

## XP System

XP is calculated based on:
- **Difficulty**: Easy (10), Medium (25), Hard (50), Epic (100)
- **Priority Bonus**: Low (+0), Medium (+5), High (+10), Urgent (+15)
- **Deadline Bonus**: +20 XP if completed before deadline
- **Streak Multiplier**: Up to 2x for 30+ day streaks

## Level Formula

```
Level = floor(sqrt(totalXP / 100))
```

## Environment Variables

### Backend
```
DATABASE_URL=postgresql://user:pass@localhost:5432/levelup_tasks
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
PORT=3000
CLIENT_URL=http://localhost:5173
```

### Frontend
```
VITE_API_URL=http://localhost:3000
VITE_WS_URL=http://localhost:3000
```

Happy leveling! 🎮
