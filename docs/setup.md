# Local Setup

## Prerequisites

- Node.js 20.11 or newer
- npm 10 or newer
- Docker Desktop or another Docker Compose compatible runtime

## Environment

Create a local environment file:

```bash
cp .env.example .env
```

The default database URL points at the PostgreSQL service defined in `docker-compose.yml`.

## Database

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Validate the Prisma schema:

```bash
npm run prisma:validate
```

Sprint 0 intentionally has no domain models yet. Sprint 1 will add the first migration.

## Applications

Run the NestJS API:

```bash
npm run dev:api
```

Run the Next.js frontend:

```bash
npm run dev:web
```

The API listens on `http://localhost:4000` by default. The frontend listens on `http://localhost:3000`.

## Quality Gates

Use these commands before considering a sprint complete:

```bash
npm run lint
npm run type-check
npm test
npm run build
```
