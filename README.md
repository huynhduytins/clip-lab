# Clip Lab

A video clip platform built as a pnpm + Turborepo monorepo.

## Tech stack

| Area           | Tools                                                    |
| -------------- | -------------------------------------------------------- |
| Web (`apps/web`) | React 19, Vite, Tailwind CSS v4, shadcn/ui, Biome      |
| API (`apps/api`) | NestJS 10, Passport (local + JWT), Jest                |
| Infrastructure | PostgreSQL 16, Redis 7, MinIO AIStor (S3-compatible storage) |
| Tooling        | pnpm workspaces, Turborepo, Docker Compose               |

## Project structure

```text
clip-lab/
├── apps/
│   ├── api/              # NestJS backend
│   └── web/              # React + Vite frontend
├── docker-compose.yml    # Postgres, Redis, MinIO, bucket init
├── .env.example          # Environment variable template
├── turbo.json            # Turborepo task pipeline
└── pnpm-workspace.yaml
```

## Prerequisites

- [Node.js](https://nodejs.org/) 22+
- [pnpm](https://pnpm.io/) 10 (`corepack enable` picks up the pinned version)
- [Docker](https://www.docker.com/) with Docker Compose
- A MinIO AIStor license file (see step 3 below)

## Getting started

### 1. Clone the repository

```bash
git clone git@github.com:huynhduytins/clip-lab.git
cd clip-lab
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Then edit `.env` and replace every `change_me` value. Keep `DATABASE_URL` in sync with `DB_USER`, `DB_PASSWORD` and `DB_NAME`.

### 3. Add the MinIO license

The MinIO container expects a license file at the repository root:

```bash
cp /path/to/your/minio.license ./minio.license
```

This file is git-ignored and must never be committed.

### 4. Start the infrastructure

```bash
docker compose up -d
docker compose ps   # verify the containers are running
```

The `minio-init` container creates the `S3_BUCKET` bucket and then exits; this is expected.

### 5. Install dependencies and run the apps

```bash
pnpm install

# Web app (Vite dev server)
pnpm dev

# API (in a separate terminal)
pnpm --filter api start:dev
```

## Services

| Service       | URL                                            |
| ------------- | ---------------------------------------------- |
| Web app       | <http://localhost:5173>                        |
| API           | <http://localhost:3000> (override with `PORT`) |
| PostgreSQL    | `localhost:5432`                               |
| Redis         | `localhost:6379`                               |
| MinIO API     | <http://localhost:9000>                        |
| MinIO Console | <http://localhost:9001>                        |

Log in to the MinIO Console with `S3_ACCESS_KEY` / `S3_SECRET_KEY` from your `.env`.

## Scripts

Run from the repository root:

| Command        | Description                        |
| -------------- | ---------------------------------- |
| `pnpm dev`     | Start dev servers via Turborepo    |
| `pnpm build`   | Build all apps                     |
| `pnpm lint`    | Lint all apps                      |
| `pnpm check`   | Run Biome checks                   |
| `pnpm format`  | Format code                        |

API tests:

```bash
pnpm --filter api test       # unit tests
pnpm --filter api test:e2e   # end-to-end tests
```

## Environment variables

| Variable                                   | Purpose                                   |
| ------------------------------------------ | ----------------------------------------- |
| `DB_USER`, `DB_PASSWORD`, `DB_NAME`        | PostgreSQL credentials used by Docker     |
| `DATABASE_URL`                             | PostgreSQL connection string for the API  |
| `REDIS_URL`                                | Redis connection string                   |
| `S3_ENDPOINT`, `S3_REGION`                 | S3-compatible storage endpoint            |
| `S3_ACCESS_KEY`, `S3_SECRET_KEY`           | Storage credentials (also MinIO root user) |
| `S3_BUCKET`                                | Bucket for uploaded videos                |
| `S3_FORCE_PATH_STYLE`                      | Must be `true` for MinIO                  |
| `TMP_DIR`                                  | Scratch directory for video processing    |
| `WORKER_CONCURRENCY`                       | Number of parallel processing jobs        |
| `OPENAI_API_KEY`                           | API key for AI features                   |

## Stopping

```bash
docker compose down      # stop containers, keep data
docker compose down -v   # stop containers and delete all volumes
```
