# 3-Tier Web Application on AWS with Docker and GitHub Actions

A user registration and login application split into three tiers (frontend, backend, database), containerized with Docker and deployed to AWS EC2 by a GitHub Actions workflow.

## Architecture

```
Browser ──> Frontend (React build served by Nginx, host port 3000)
Browser ──> Backend API (Node.js + Express, port 5000) ──> MongoDB 6 (port 27017)
```

The React app runs in the browser and calls the backend API directly. The backend reaches MongoDB over the private network address set in `MONGO_URI`.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Nginx (alpine) |
| Backend | Node.js 22, Express 5, Mongoose, bcryptjs, CORS |
| Database | MongoDB 6 |
| Containers | Docker (multi-stage build), Docker Compose |
| CI/CD | GitHub Actions (SSH deployment) |
| Cloud | AWS EC2 |

## Project Structure

```
.
├── .github/workflows/deploy.yml
├── frontend/   # React app, Dockerfile, docker-compose.frontend.yml
├── backend/    # Express API, Dockerfile, docker-compose.backend.yml, mongo.conf
├── database/   # docker-compose.db.yml (MongoDB)
└── nginx/      # default.conf (reference reverse-proxy config)
```

## API Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/test` | Backend check |
| POST | `/api/users` | Register (name, email, password). Password is hashed with bcrypt |
| POST | `/api/login` | Login (email, password) |

## Setup

1. Launch Ubuntu EC2 instance(s) and install Git, Docker and Docker Compose.
2. Security group: allow 22 (SSH), 3000 (frontend) and 5000 (API). Allow 27017 only from the backend.
3. Create the shared Docker network on each Docker host:
   ```bash
   docker network create app-network
   ```
4. Clone the repository:
   ```bash
   git clone https://github.com/Kavin-Ait/3tier-application.git
   cd 3tier-application
   ```
5. Set your own values: MongoDB username and password, `MONGO_URI` in the compose files, and `API_URL` in `frontend/src/App.jsx`.
6. Start the tiers:
   ```bash
   docker compose -f database/docker-compose.db.yml up -d
   docker compose -f backend/docker-compose.backend.yml up -d --build
   docker compose -f frontend/docker-compose.frontend.yml up -d --build
   ```
7. Open `http://<server-ip>:3000`.

## CI/CD Flow

A push to `main` runs `deploy.yml`:

1. Set up the SSH key on the runner.
2. `git pull --ff-only` on the app server.
3. Build the frontend image.
4. Build the backend image.
5. Restart the frontend container.
6. Restart the backend container.
7. Verify with `docker ps` and the backend logs.

### Required GitHub configuration

| Type | Name |
|---|---|
| Secret | `SERVER_SSH_KEY`, `SERVER_HOST`, `SERVER_USER`, `SERVER_PORT` |
| Variable | `BASE_DIR`, `FETCH_DIR` |

## Troubleshooting

```bash
docker ps -a
docker logs backend
docker logs frontend
docker network inspect app-network
```

## Future Improvements

- Move database credentials to an `.env` file or a secrets manager.
- Read the API URL from a build-time variable, or proxy `/api` through Nginx.
- Add HTTPS and a health check before marking a deployment successful.
