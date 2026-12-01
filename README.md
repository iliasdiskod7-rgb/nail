# Λιλά Nails: website & booking platform

> The salon name, city, address, phone and email are **placeholders** until the real details are provided.

Monorepo for the salon's public website (Greek first, English second), its admin area, and later online booking.

| Folder | What |
|---|---|
| [`frontend/`](frontend/) | Next.js 16 (App Router, TypeScript strict, Tailwind 4). Public site + admin. |
| [`backend/`](backend/) | ASP.NET Core on .NET 10 LTS, Clean Architecture (`Domain`, `Application`, `Infrastructure`, `Api`), EF Core + PostgreSQL. |
| [`docs/`](docs/) | Architecture decisions ([`docs/adr`](docs/adr/)) and the deployment note. |

## Prerequisites

- Docker Desktop
- .NET 10 SDK (only to run the backend outside Docker)
- Node.js 24+ (only to run the frontend outside Docker)

## Run everything with Docker

```bash
cp .env.example .env        # first time only
docker compose up --build
```

| URL | Service |
|---|---|
| http://localhost:3000 | Website (Greek at `/`, English at `/en`) |
| http://localhost:5080/health | API health check |
| http://localhost:5080/openapi/v1.json | OpenAPI document |
| http://localhost:8026 | Mailpit: every email the app sends, caught locally |

If a port is taken by another project, change it in `.env` (`WEB_PORT`, `API_PORT`, `DB_PORT`, `MAILPIT_UI_PORT`, `MAILPIT_SMTP_PORT`).

## Develop outside Docker (faster reloads)

```bash
docker compose up -d db mailpit           # database + mail catcher only

cd backend
dotnet run --project src/Salon.Api        # http://localhost:5080
dotnet test                               # needs Docker for the integration tests

cd frontend
npm install
npm run dev                               # http://localhost:3000
```

## The typed API client

The frontend never hand-writes request/response types:

1. Building the backend writes `backend/openapi/salon-api.json`.
2. `npm run gen:api` in `frontend/` turns it into `src/lib/api/schema.d.ts`.
3. `src/lib/api/client.ts` exposes a typed `api` client built on `openapi-fetch`.

Commit both generated files. CI fails if either is stale.

## Checks (same as CI)

```bash
cd backend && dotnet build && dotnet test
cd frontend && npm run lint && npm run typecheck && npm run build
```

## Configuration

All configuration is through environment variables; see [`.env.example`](.env.example). No secrets are committed. ASP.NET Core reads nested settings with `__`, e.g. `ConnectionStrings__Database`.

## Roadmap

- **Phase 1 (in progress):** public site, booking-request & contact forms, admin for content.
- **Phase 2:** real-time online booking, technician schedules, reminders.
- **Phase 3:** customer accounts, loyalty, gift cards, online payments, reports.

Key decisions are recorded in [`docs/adr`](docs/adr/).
