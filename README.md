# Taskflow — Full-Stack Task Management System

A React + Express + MongoDB task manager with JWT authentication, protected routes, per-user task ownership, CRUD operations, input validation, loading skeletons, and non-blocking error notifications.

## Project structure

```text
task-management-fullstack/
├── backend/
│   ├── src/config/db.js
│   ├── src/controllers/{authController,taskController}.js
│   ├── src/middleware/{auth,errors}.js
│   ├── src/models/{User,Task}.js
│   ├── src/routes/{authRoutes,taskRoutes}.js
│   ├── src/{app,server}.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/components/
│   ├── src/context/AuthContext.jsx
│   ├── src/pages/{AuthPage,Dashboard}.jsx
│   ├── src/services/api.js
│   ├── src/{main,styles}.jsx/css
│   ├── .env.example
│   └── package.json
└── docs/
```

## Requirements
- Node.js 20 or later (18.18+ should also work)
- MongoDB Community Server running locally, or a MongoDB Atlas database
- npm

## Database and environment setup

1. Start MongoDB locally, or create an Atlas cluster and database user. For local MongoDB, the default URI is `mongodb://127.0.0.1:27017/task_manager`.
2. Open a terminal in `backend/` and run `npm install`.
3. Copy `.env.example` to `.env` and configure `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, and `CLIENT_ORIGIN`.
4. Generate a strong JWT secret, for example with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. Never publish the resulting secret or `.env` file.
5. Run `npm run dev`. The terminal should show a MongoDB connection confirmation and the API URL.
6. In a second terminal, open `frontend/`, run `npm install`, copy `.env.example` to `.env`, and set `VITE_API_URL=http://localhost:5000/api`.
7. Run `npm run dev` and open the Vite URL, normally `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | Create account and return JWT |
| POST | `/api/auth/login` | Public | Verify credentials and return JWT |
| GET | `/api/auth/me` | Bearer JWT | Return current user |
| GET | `/api/tasks` | Bearer JWT | List only the current user's tasks |
| GET | `/api/tasks?completed=true` | Bearer JWT | Filter completed tasks |
| POST | `/api/tasks` | Bearer JWT | Create task (201) |
| GET | `/api/tasks/:id` | Bearer JWT | Retrieve one owned task |
| PUT/PATCH | `/api/tasks/:id` | Bearer JWT | Update task fields |
| DELETE | `/api/tasks/:id` | Bearer JWT | Delete task (200) |

Example task JSON:

```json
{
  "title": "Finish project report",
  "description": "Add test results and references",
  "isCompleted": false,
  "dueDate": "2027-01-10"
}
```

## Authentication and security notes

The API hashes passwords with bcrypt and signs JWTs using a secret held only in the backend environment. The frontend keeps the access token in JavaScript memory and Axios attaches `Authorization: Bearer <token>` to protected API requests. This avoids persistent browser storage, but a page refresh clears the token and requires signing in again. The API also accepts a token cookie as a backend-compatible option, but this starter frontend uses memory-state bearer authentication. HTTPS is required in production. Configure a strong secret, restrictive CORS origin, rate limits, and a managed database; consider short-lived access tokens plus a refresh-token design before public deployment.

All task queries are scoped to the authenticated user's ID, preventing one account from reading or modifying another account's tasks. The UI removes a task from local state only after the DELETE request succeeds.

## Validation and testing checklist

- [ ] Sign up with valid details; confirm 201 and redirect to dashboard.
- [ ] Sign in with correct credentials; verify incorrect credentials return 401.
- [ ] Open `/` while signed out; confirm redirect to `/login`.
- [ ] Create a task; verify it appears after a successful 201 response.
- [ ] Refresh after sign-in; confirm memory-only token is cleared and login is required.
- [ ] Edit title/description; toggle completion; confirm updates persist after re-fetch.
- [ ] Delete a task; verify it disappears only after server success.
- [ ] Try invalid title, malformed ID, and invalid `completed` query; verify 400 responses.
- [ ] Sign in as a second user and confirm the first user's tasks are not visible.
- [ ] Stop the API and verify the frontend shows a descriptive connection error.

## GitHub publishing

Create a **public** repository on your own GitHub account (for example `task-management-fullstack`). From this project root:

```bash
git init
git add .
git commit -m "Build full-stack JWT task manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-management-fullstack.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Check the repository visibility is Public. Do not commit either `.env` file, database credentials, JWT secrets, `node_modules/`, or build output. Add a `.gitignore` before pushing.

## Screenshot evidence

Capture genuine screenshots from your own running application. Suggested evidence: (1) VS Code project tree, (2) User and Task Mongoose models, (3) terminal showing MongoDB connected and API listening, (4) signup/login page, (5) populated task dashboard, (6) create/edit/complete/delete behavior, and (7) Postman responses for 201, 200, 400, and 401. Hide all credentials and tokens.

## Known implementation boundary

This is a coursework-ready starter implementation, not a security-audited production service. Add automated tests, HTTPS, monitoring, deployment secrets, refresh-token rotation, CSRF protections if cookie authentication is enabled, and operational backups before handling real users.
