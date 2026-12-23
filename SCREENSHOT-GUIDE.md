# Screenshot evidence guide

Capture screenshots only after running the project. Do not use mock screenshots as proof of execution. Hide credentials, JWTs, personal email addresses, and database connection strings.

1. **Project structure:** VS Code Explorer with `backend/`, `frontend/`, `README.md`, and `docs/` visible.
2. **Database models:** `backend/src/models/Task.js` and `User.js` showing schema fields, ownership, password hash, and timestamps.
3. **Server startup:** terminal showing MongoDB connected and API listening.
4. **Authentication:** browser screenshot of the signup or login page, then dashboard after successful sign-in.
5. **Task CRUD:** dashboard with a task showing title, description, due date and completion status; another screenshot showing edit or completion state.
6. **API proof:** Postman requests for signup/login, POST `/api/tasks` (201), GET (200), PATCH (200), DELETE (200), and invalid input (400/401).

Suggested captions: Figure 1. Full-stack project structure. Figure 2. Mongoose data models. Figure 3. Backend and database startup. Figure 4. JWT sign-in interface. Figure 5. Task dashboard. Figure 6. Task CRUD response evidence.
