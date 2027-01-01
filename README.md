# FixRight: booking and field visit system for QuickMend

Release 1.0 of a booking and field-visit system for QuickMend Home Services Pvt. Ltd., Hyderabad.
Stack: React 18, Node.js 22, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Socket.io, Docker, GitHub Actions, Render.

## Requirements
- Node.js 22 (`node -v` must print `v22.x`; `nvm use 22` works with `.nvmrc`)
- Docker Desktop
- Git

## Run it locally
```powershell
git clone <repo-url>
cd fixright

# 1. Secrets (never commit these files)
copy .env.example .env            # then set POSTGRES_PASSWORD
copy api\.env.example api\.env    # use the same password in DATABASE_URL

# 2. Start PostgreSQL and Redis
docker compose up -d postgres redis
docker compose ps                 # both should show "healthy"

# 3. Start the API
cd api
npm install
npx prisma generate
npm run dev                       # http://localhost:3000/api/v1/health
```

## Tests
```powershell
cd api
npm test
```

## Team workflow
- Never commit to `main`. Branch per task, for example `task/login-page`.
- Open a pull request and get one teammate's review before merging.
- Small commits from your own account. No passwords, keys or client files in Git.
- Every number, date or decision from the client goes in `docs/decision-log.md`.

## Folders
```
api/        Node 22 + TypeScript API, Prisma schema, workers, tests
docker-compose.yml   PostgreSQL 16 and Redis 7
.github/workflows/   CI: typecheck and tests on every push
docs/       decision log and design document
```
