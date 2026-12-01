# Deployment note

**Hosting is not decided yet.** Requirements:

- **EU data residency (GDPR).** The database, file storage, email provider and logs must all be in the EU.
- **Two containers:** `api` (port 8080) and `frontend` (port 3000), both built from the Dockerfiles in this repo.
- **Managed PostgreSQL 17** with daily backups and point-in-time recovery.
- **S3-compatible object storage** in the EU for gallery images. This is added in step 4 of phase 1.
- **A reverse proxy with HTTPS** that routes `/` to the frontend.
  The frontend forwards `/api` to the API, so the browser sees one origin.

## Production environment variables

| Variable | Service | Notes |
|---|---|---|
| `ConnectionStrings__Database` | api | from the managed DB; never committed |
| `ASPNETCORE_ENVIRONMENT=Production` | api | |
| `API_INTERNAL_URL` | frontend | internal URL of the API, e.g. `http://api:8080` |

The list will grow as features land: SMTP, storage and revalidation secret.
