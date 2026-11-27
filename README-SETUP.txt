SAFEROUTE — NODE.JS + EXPRESS + MYSQL

Requirements: Node.js 18+ and MySQL Server.

1. Extract this ZIP and open the project root in VS Code.
2. Copy backend/.env.example to backend/.env and set DB_PASSWORD to your MySQL root password. Set a private JWT_SECRET (at least 32 characters). Set your admin password.
3. Create the database by running backend/database/schema.sql in MySQL Workbench (the API also initializes its tables at startup).
4. From this project root, run: npm install
5. Then run: npm run install:all
6. Start both API and frontend: npm run dev
The frontend opens at http://127.0.0.1:5173/app; API health is http://127.0.0.1:5000/api/health.

ROUTING: The API geocodes place names with OpenStreetMap Nominatim and requests road geometry/alternatives from Valhalla. Internet access is required. OpenStreetMap public services are best-effort and have usage limits.

SAFETY LIMITATION: This project does not include an authoritative accident or crime dataset. Route safety is deliberately returned as UNKNOWN, not fabricated. It does not currently calculate a verified safest/unsafe route. Admin hazard reports are not yet geolocated in the database schema, so they cannot be matched to a route. Do not use estimates as emergency guidance.
