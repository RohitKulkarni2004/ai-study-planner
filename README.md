# 🧠 AI Study Planner

Intelligent Learning & Productivity Web Application

## Tech Stack

**Frontend:** React + Vite, Tailwind CSS, Framer Motion, Zustand, React Router DOM  
**Backend:** Node.js, Express.js, MongoDB + Mongoose, JWT Auth

## Project Structure

```
ai-study-planner/
├── frontend/          # React + Vite app
└── backend/           # Node.js + Express API
```

## Getting Started

### Backend

```bash
cd backend
cp .env.example .env    # fill in your values
npm install
npm run dev             # runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev             # runs on http://localhost:5173
```

## Environment Variables

### Backend `.env`
| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Access token secret |
| `JWT_EXPIRES_IN` | Access token expiry (e.g. `7d`) |
| `JWT_REFRESH_SECRET` | Refresh token secret |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry (e.g. `30d`) |
| `CLIENT_URL` | Frontend URL for CORS |

### Frontend `.env`
| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL |

## API Endpoints (Phase 1)

| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/v1/health` | None | Health check |
| POST | `/api/v1/auth/register` | None | Register user |
| POST | `/api/v1/auth/login` | None | Login |
| POST | `/api/v1/auth/logout` | JWT | Logout |
| POST | `/api/v1/auth/refresh` | Cookie | Refresh token |
| GET | `/api/v1/auth/me` | JWT | Get profile |
| PATCH | `/api/v1/auth/me` | JWT | Update profile |

## Development Phases

- ✅ **Phase 1** — Project setup, routing, navbar, sidebar, homepage, dark mode, auth API
- 🔜 Phase 2 — Dashboard, study schedule, task management
- 🔜 Phase 3 — Notes, AI recommendations, analytics
- 🔜 Phase 4 — Pomodoro, notifications, settings

---
Made with ❤️ for students everywhere.
