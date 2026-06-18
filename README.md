# docker-node-api

A Dockerized Node.js REST API — demonstrating DevOps patterns with multi-stage builds and Docker Compose.

## Features

- **Multi-stage Dockerfile** — minimal production image (no build tools)
- **Non-root user** — runs as `appuser` for security
- **Healthcheck** — automatic container health monitoring
- **Docker Compose** — one-command startup

## Usage

```bash
# Build and run
docker compose up -d

# Or manually
docker build -t docker-node-api .
docker run -d -p 3000:3000 docker-node-api

# Test it
curl http://localhost:3000/health
curl http://localhost:3000/items
curl -X POST http://localhost:3000/items \
  -H 'Content-Type: application/json' \
  -d '{"name": "test"}'
```

## Architecture

```
├── Dockerfile          — Multi-stage build
├── docker-compose.yml  — Compose config
├── server.js           — Express app
└── package.json        — Dependencies
```

## Why this exists

Moving beyond code into deployment: containerization, image optimization, Compose orchestration, and production readiness patterns.
