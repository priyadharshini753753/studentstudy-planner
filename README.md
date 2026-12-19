# Smart Study Planner (MERN Stack)

A full-stack web app where students plan study sessions, set in-app reminders and track their daily progress. Every student sees only their own sessions.

- **Live app:** `<add your deployed link here>`
- **GitHub:** `<add your repository link here>`

## Features

- Register, login and logout (JWT authentication, bcrypt password hashing)
- Add, view, edit and delete study sessions
- Mark a session Completed (or back to Pending)
- Dashboard showing today's sessions
- Reminder labels: **Due Now** and **Overdue**
- Daily progress summary (completed vs total sessions, minutes completed)
- Protected pages: the dashboard and session pages need a login
- Users can only access their own sessions (enforced on the server)

### How reminder labels work

Reminders are shown inside the app only (no email/SMS/push). Labels refresh every 30 seconds.

| Situation (session is Pending) | Label |
|---|---|
| Study date is before today | **Overdue** |
| Today, reminder time has arrived | **Due Now** |
| Today, reminder time + duration has passed | **Overdue** |
| Later today or a future date | Upcoming (no label) |

Completed sessions show a green *Completed* badge.

## Technologies used

- **Frontend:** React 18, React Router 6, Vite, Fetch API (async/await)
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Auth:** bcrypt, jsonwebtoken (JWT)

## Project structure

```
smart-study-planner/
├── client/   # React app (Vite)
└── server/   # Express API
```

## Setup steps (run locally)

Prerequisites: Node.js 18+, a free MongoDB Atlas cluster.

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd smart-study-planner
   ```
2. **Server**
   ```bash
   cd server
   npm install
   cp .env.example .env     # then fill in the values
   npm run dev
   ```
   The API runs at `http://localhost:5000`.
3. **Client** (in a second terminal)
   ```bash
   cd client
   npm install
   cp .env.example .env     # then check the API URL
   npm run dev
   ```
   Open `http://localhost:5173`.

## Environment variable names (no real values)

**server/.env**

| Name | Purpose |
|---|---|
| `PORT` | Port for the Express server (default 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random string used to sign JWTs |
| `CLIENT_URL` | Frontend URL allowed by CORS |

**client/.env**

| Name | Purpose |
|---|---|
| `VITE_API_URL` | Base URL of the API, e.g. `http://localhost:5000/api` |

Never commit `.env` files or `node_modules` (both are in `.gitignore`).

## API endpoints

Protected routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register (name, email, password) |
| POST | `/api/auth/login` | No | Login (email, password) – returns token |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/sessions` | Yes | List your sessions (optional `?date=YYYY-MM-DD`) |
| GET | `/api/sessions/:id` | Yes | Get one of your sessions |
| POST | `/api/sessions` | Yes | Create a session |
| PUT | `/api/sessions/:id` | Yes | Update a session |
| PATCH | `/api/sessions/:id/status` | Yes | Toggle Pending / Completed |
| DELETE | `/api/sessions/:id` | Yes | Delete a session |

Example session body:

```json
{
  "subject": "Mathematics",
  "topic": "Integration by parts",
  "studyDate": "2026-12-19",
  "duration": 45,
  "reminderTime": "18:30",
  "status": "Pending"
}
```

## Data models

- **User:** name, email (unique), password (hashed)
- **StudySession:** subject, topic, studyDate (YYYY-MM-DD), duration (> 0), reminderTime (HH:mm), status (Pending/Completed, default Pending), user (ref to User)

## Test login

Register a new account on the Register page, or use this demo account after you create it:

- Email: `<your demo email>`
- Password: `<your demo password>`

## Deployment

- **Database:** MongoDB Atlas (allow your host's IP / `0.0.0.0/0` under Network Access)
- **Server:** e.g. Render – root directory `server`, build `npm install`, start `npm start`; set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`
- **Client:** e.g. Vercel / Netlify – root directory `client`, build `npm run build`, output `dist`; set `VITE_API_URL` to `https://<your-server>/api`. Add a rewrite of all paths to `/index.html` so React Router works on refresh.

## Screenshots

Add 4–6 screenshots here: Login, Dashboard, Add Session, Progress summary.

## AI usage

See [AI_PROMPTS.md](./AI_PROMPTS.md) for the prompts used and how the output was checked.
