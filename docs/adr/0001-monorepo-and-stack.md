# 1. Monorepo with Next.js frontend and ASP.NET Core backend

- Status: accepted
- Date: 2026-12-01

## Context
One small team builds the public site, admin and API, which change together. The site is
mostly read by mobile visitors, so speed and SEO matter; the platform must later grow into
online booking, accounts and payments.

## Decision
- One repository: `/frontend`, `/backend`, `/docs`, one `docker-compose.yml`.
- Frontend: Next.js 16 App Router, TypeScript strict, Tailwind 4. Public pages are prerendered.
- Backend: ASP.NET Core on .NET 10 (LTS until Nov 2028), EF Core + PostgreSQL.
  We chose .NET 10 over the newer .NET 11 because 11 is a short-term (STS) release and
  10 has longer support and a fully settled library ecosystem. Upgrade to .NET 12 LTS when it ships.
- Package versions are pinned to exact versions (the newest Npgsql/EF Core majors target .NET 11).

## Consequences
- One pull request can change API and UI together; CI checks both.
- Two runtimes (Node and .NET) to install and host.
