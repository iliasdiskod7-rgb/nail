import createClient from "openapi-fetch";
import type { paths } from "./schema";

/**
 * Typed API client. Types come from the backend's OpenAPI document (`npm run gen:api`),
 * so request/response shapes are never written by hand.
 *
 * Server-side code calls the API directly on the internal network (API_INTERNAL_URL);
 * the browser goes through the same origin (`/api/...`), which keeps auth cookies first-party.
 */
const baseUrl = typeof window === "undefined" ? (process.env.API_INTERNAL_URL ?? "http://localhost:5080") : "";

export const api = createClient<paths>({ baseUrl });
