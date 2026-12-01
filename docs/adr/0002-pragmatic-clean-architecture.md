# 2. Pragmatic Clean Architecture

- Status: accepted
- Date: 2026-12-01

## Decision
Four projects, dependencies pointing inward:
`Api → Infrastructure → Application → Domain`.

- **Domain** has no package dependencies: entities, value objects, rules, `Result`/`Error`.
- **Application** holds use cases in feature folders (`Features/Services/Create`), FluentValidation
  validators and the interfaces infrastructure implements (email, storage, clock).
- **Infrastructure** is EF Core, email, storage. Handlers use `SalonDbContext` directly:
  **no generic repository** over EF Core, which is already a unit of work and repository.
- **Api** holds minimal-API endpoints, auth, DI wiring and OpenAPI, and maps `Result` errors to ProblemDetails.
- **No MediatR**. A handler is a plain class injected into its endpoint. Cross-cutting
  concerns (validation, logging) are endpoint filters.
- Commands and queries live in separate folders; there is no further CQRS machinery.
- Expected failures return `Result`/`Error`; exceptions are for bugs and infrastructure faults.
- Ids are `Guid` v7 (time-ordered, index-friendly, safe to expose).
- Database names are snake_case (`EFCore.NamingConventions`) so raw SQL and reports stay readable.

## Consequences
Less ceremony than "textbook" Clean Architecture. If a handler ever needs to be reused
without EF Core, an interface can be introduced for that one case.
