# Equipment Tracker
Full-stack equipment CRUD with live multi-tab updates.
Stack: React, Vite, Tailwind, Express, MongoDB Atlas, Socket.IO, JWT, Docker.

## Setup
1. Create a MongoDB Atlas cluster and database user, and allow your IP.
2. Copy `.env.example` to `.env` in `backend/` and `frontend/`.
3. Fill in `MONGO_URI` and `JWT_SECRET` (a long random string).

## Run
    cd backend && npm install && npm run dev
    cd frontend && npm install && npm run dev
Or: `docker compose up --build`. Open http://localhost:5173.

## API (prefix /api)
| Method | Path | Purpose |
|---|---|---|
| POST | /auth/register, /auth/login | Get a token |
| GET | /auth/me | Current user |
| GET, POST | /equipment | List, create |
| GET, PUT, DELETE | /equipment/:id | Read, update, delete |
| PATCH | /equipment/:id/status | Change status |

## Socket events
equipment:created, equipment:updated, equipment:statusChanged, equipment:deleted.
Sent only to the owner's room `user:<id>`.