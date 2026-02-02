# LevelUp Tasks - Gamified Task Management

A gamified task management app that turns your productivity into an adventure! Complete tasks, earn XP, level up, unlock achievements, and compete on leaderboards.

## 🎮 Features

- **Gamification System** - Earn XP for completing tasks, level up, maintain streaks
- **Achievement System** - Unlock badges from common to legendary rarity  
- **Real-time Leaderboards** - Compete globally and weekly with other users
- **Beautiful UI** - Neon cosmic design with smooth animations
- **Daily Quests** - Extra challenges for bonus XP
- **WebSocket Integration** - Live updates and notifications

## 🛠 Tech Stack

### Backend
- Node.js + Express
- PostgreSQL with Prisma ORM
- JWT Authentication
- Socket.io for real-time updates
- Winston logging
- Jest testing

### Frontend
- Vue.js 3 (Composition API)
- Pinia for state management
- Vue Router
- TailwindCSS
- Vite
- Vitest testing

##  Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd levelup-tasks
```

2. **Backend Setup**
```bash
cd backend
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run database migrations
npx prisma migrate dev

# Seed the database
npm run seed
```

3. **Frontend Setup**
```bash
cd frontend
npm install
```

4. **Start the Application**

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run dev
```

5. **Access the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## 📱 Demo User

For testing, you can use the demo account:
- Email: `demo@example.com`
- Password: `demo123`

## 🧪 Testing

**Backend Tests:**
```bash
cd backend
npm test
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

## 🐳 Docker Deployment

```bash
# From frontend directory
docker-compose up -d
```

This will start:
- PostgreSQL database
- Backend API (port 3000)
- Frontend app (port 5173)

## 📊 Project Structure

```
levelup-tasks/
├── backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utility functions
│   │   └── config/          # Configuration
│   ├── prisma/             # Database schema & migrations
│   └── __tests__/           # Test files
└── frontend/
    ├── src/
    │   ├── components/      # Vue components
    │   ├── views/           # Page components
    │   ├── stores/          # Pinia stores
    │   ├── services/        # API services
    │   └── utils/           # Utility functions
    └── public/              # Static assets
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Tasks
- `GET /api/tasks` - Get user tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/complete` - Complete task

### Gamification
- `GET /api/gamification/xp` - Get XP details
- `GET /api/gamification/level` - Get level info
- `GET /api/gamification/streak` - Get streak info
- `GET /api/gamification/daily-quest` - Get daily quest

### Leaderboard
- `GET /api/leaderboard/global` - Global leaderboard
- `GET /api/leaderboard/weekly` - Weekly leaderboard

## 🎯 Gamification Features

### XP System
- Earn XP for completing tasks
- XP based on task difficulty and priority
- Level progression with XP thresholds

### Achievements
- 20+ achievements with different rarities
- Common, Rare, Epic, Legendary
- Unlock conditions based on tasks, streaks, levels

### Streaks
- Daily activity tracking
- Streak bonuses for consecutive days
- Longest streak tracking

## Security Features

- JWT authentication with secure token handling
- Password hashing with bcrypt
- Rate limiting on auth endpoints
- Input validation and sanitization
- CORS configuration
- Security headers with Helmet.js

## Performance

- Database indexes for optimal queries
- WebSocket connection pooling
- Frontend code splitting and lazy loading
- Optimized bundle sizes

## Testing Coverage

- Backend: 54% code coverage
- Frontend: 100% test pass rate
- 63 total tests passing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Design System

The app features a cosmic dark theme with:
- Neon color accents
- Glass morphism effects
- Smooth animations and transitions
- Responsive design for all devices

## Production Deployment

The application is production-ready with:
- Docker containerization
- Environment variable configuration
- Comprehensive error handling
- Structured logging
- Security hardening


