# Frontend

Next.js public site and admin. Setup and commands are in the [root README](../README.md).

- `src/app/[lang]/`: public pages (Greek at `/`, English at `/en`; see `src/proxy.ts`)
- `src/i18n/`: locales and UI dictionaries
- `src/lib/api/`: typed API client (`npm run gen:api` regenerates `schema.d.ts`)
- `src/app/globals.css`: design tokens
