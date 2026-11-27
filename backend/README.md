# SafeRoute / LakshmanRekha API (Node.js + MySQL)

Backend starter for the uploaded React frontend. It provides persistent registration/login, anonymous hazard reports and admin review, plus trip/check-in/SOS event endpoints. The uploaded frontend currently has preview-only handlers; it must call these API endpoints to use persistent data. This package does not change frontend CSS or UI.

## Requirements
- Node.js 18+
- MySQL 8+

## Windows setup
1. Extract this folder beside your frontend, e.g. `SafeRoute/api`.
2. Copy `.env.example` to `.env` and set your MySQL password and a private JWT secret. Never share `.env`.
3. Open CMD in this `api` folder and run `npm install`.
4. Run `npm run dev`. The server creates `saferoute_db` and its tables automatically, then seeds an admin account if it does not exist.
5. Backend health check: `http://localhost:5000/api/health`.

Default seeded admin: `admin@example.com` / value of `ADMIN_PASSWORD` in `.env`. Change the sample password before use.

## API
- `POST /api/auth/register` JSON: `{name,email,password,contactName?,contactPhone?}`
- `POST /api/auth/login` JSON: `{email,password}` -> `{token,user}`
- `GET /api/auth/me` Bearer token
- `POST /api/reports` JSON: `{category,severity}`; categories `dark|harassment|isolated|dogs`, severity `low|medium|high`
- `GET /api/reports` admin Bearer token
- `PATCH /api/reports/:id/review` admin Bearer token JSON `{action:"approve"|"reject"}`; review is one-way
- `POST /api/trips` Bearer token JSON `{origin,destination,travelMode?}`
- `POST /api/trips/:id/check-in` Bearer token
- `POST /api/trips/:id/sos` Bearer token (records event only; does not call emergency services)
- `GET /api/trips/shared/:token`

## Frontend integration
Set API base URL to `http://localhost:5000/api`. On successful login/register, store the returned token securely for the session and send `Authorization: Bearer <token>` for protected endpoints. This backend cannot make the frontend's current preview notices persistent until its form handlers are wired to these routes.
