# 3. Internationalised routing without a library

- Status: accepted
- Date: 2026-12-01

## Decision
- All public pages live under `app/[lang]`, with locales `el` (default) and `en`.
- `src/proxy.ts` (Next 16's replacement for middleware) **rewrites** unprefixed URLs to
  `/el/...`, so Greek is served at `/`, `/services`, … and English at `/en/...`.
- `/el/...` **redirects (308)** to the unprefixed URL, so every page has one canonical address.
- UI strings are JSON dictionaries in `src/i18n/dictionaries`, loaded only on the server.
- Content from the database (services, team bios, …) will be stored as a `LocalizedText`
  value (one jsonb column, `{ "el": "...", "en": "..." }`) and fall back to Greek.
- We do not auto-redirect by `Accept-Language`. Visitors from Greek Google/Instagram links
  must always land on Greek, and crawlers must see stable URLs.

## Why no next-intl
The official Next.js pattern covers what we need with less code and no compatibility risk with
Cache Components. We can revisit this if we add plural-heavy or many-locale content.
