# Stage 12: AI Journal

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/rmo5fjYcHECK>

## Key Prompts
### 1. Packaging the entire application (MariaDB + backend + frontend) using Docker Compose
- Asked: An explanation of key concepts and concrete steps for containerizing the entire application and launching it with a single command (`docker compose up --build`).
- Received: An overview of core concepts—the distinction between the internal Docker network (where the backend uses `db` to reach MariaDB) and the user's browser (where `VITE_API_URL` remains `http://localhost:3001`, not `http://backend:3001`); the use of multi-stage builds for the frontend (utilizing `node:22-alpine` and `nginx:1.27-alpine`); the `try_files $uri $uri/ /index.html` directive in `nginx.conf` to support React routing; and the necessary preparations for `backend/src/server.js` (implementing database connection retries and validating the `JWT_SECRET`). It also covered configuring `docker-compose.yml` (using `service_healthy`, setting `CORS_ORIGIN`, and removing the exposed `3306` port) as well as the process for testing from scratch.
- Changed or rejected: I adjusted the service and database names (`piese_auto`, `piese-db`, `piese-backend`, `piese-frontend`) and included a valid, 32-character-minimum `JWT_SECRET` in `.env.example` to ensure the application can start up automatically on a fresh clone—with the intention of using a separately generated secret in my local `.env` file. ## What I learned / what didn't work
I gained a clear understanding of why React code running in the browser cannot call `http://backend:3001` (since the name `backend` only resolves within the internal Docker network, and `VITE_API_URL` is injected at build time), why `try_files` is required in Nginx when reloading routes in React Router, and why the `package-lock.json` files from both folders (`backend/` and `frontend/`) must be committed to the repository for `npm ci` to work during the build process.