# Stage 11: AI Journal

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/9LfCpHJ1J464>

## Key Prompts
### 1. Authentication concepts (JWT) and key security considerations for Stage 11
- Asked: An explanation of key concepts and important considerations for implementing authentication and user-based data isolation in Stage 11.
- Received: An overview of fundamental concepts—storing passwords as hashes using `bcrypt` with a salt (cost 10) (no decryption possible); the structure of a JWT token (`header.payload.signature`) signed with a `JWT_SECRET`; route protection via the `requireAuth` middleware (`Authorization: Bearer <token>`); enforcing ownership via `req.user.id`; session management in React (`AuthContext`, `ProtectedRoute`, `api.js`); and critical pitfalls—such as ensuring the `JWT_SECRET` is at least 32 characters long (validated at startup), returning identical `401` responses for login failures, using `404` instead of `403` when accessing another user's resources, completely removing `DEMO_USER_ID`, weighing the trade-offs between `localStorage` and `httpOnly` cookies, and resetting the MariaDB volume using `docker compose down -v`.
- Changed or rejected: I adapted the generic examples from the guide (`/tasks` and `tasks.js`) to fit the auto parts store theme (using a protected `/piese` route in `backend/src/routes/piese.js`), generated a custom `JWT_SECRET` in `backend/.env`, and kept the `/auth/register` and `/auth/login` routes exactly as specified, including the `data-testid` attributes required for automated testing. ## What I learned / what didn't work
I realized that application security resides on the server, not in the React interface, and that the user's identity (`req.user.id`) must be extracted exclusively from the verified JWT—never from data sent by the client in `req.body` or `req.query`. I also learned the difference between the base64url encoding of a JWT payload and its cryptographic signature, why a `404` status code is returned instead of a `403` when accessing other users' resources, and why it is necessary to reset the Docker volume (`docker compose down -v`) in order to reload the demo users—along with their hashed passwords—from `schema.sql`.