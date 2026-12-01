# 4. Typed API client generated from OpenAPI

- Status: accepted
- Date: 2026-12-01

## Decision
- The backend uses ASP.NET Core's built-in OpenAPI support and writes the document at build time
  (`Microsoft.Extensions.ApiDescription.Server`) to `backend/openapi/salon-api.json`.
- The frontend generates TypeScript types with `openapi-typescript` and calls the API through
  `openapi-fetch`, a very small fetch wrapper. No generated runtime client code.
- Both generated files are committed; CI fails when they drift from the code.
- To make build-time generation work without a database, infrastructure reads its connection
  string lazily, on first use.

## Consequences
Changing an endpoint's shape shows up as a TypeScript error in the frontend instead of a runtime bug.
