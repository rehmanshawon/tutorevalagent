# TutorEval Agent

TutorEval Agent is a portfolio-grade, self-improving evaluation platform for AI-generated educational content. It will generate learning content, evaluate it with rubrics, diagnose failures, propose prompt improvements, rerun regression tests, and promote better versions only when quality improves.

This repository is currently at **Sprint 0: Repository Setup and Engineering Standards**.

## Stack

- Monorepo: npm workspaces
- Frontend: Next.js, React, Tailwind CSS
- Backend: NestJS
- Database: PostgreSQL
- ORM: Prisma
- Testing: Jest, React Testing Library, Supertest
- Language: strict TypeScript

## Local Setup

Install dependencies:

```bash
npm install
```

Copy environment variables:

```bash
cp .env.example .env
```

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Validate Prisma:

```bash
npm run prisma:validate
```

Run the backend:

```bash
npm run dev:api
```

Run the frontend:

```bash
npm run dev:web
```

## Verification

Run all tests:

```bash
npm test
```

Run type-checking:

```bash
npm run type-check
```

Run linting:

```bash
npm run lint
```

Build all workspaces:

```bash
npm run build
```

## Current Endpoints

- `GET http://localhost:4000/health`

## Sprint Log

- Sprint 0: monorepo foundation, backend health endpoint, frontend smoke page, PostgreSQL Docker Compose, Prisma scaffold, lint/type/test/build scripts.
