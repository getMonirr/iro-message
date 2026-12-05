---
description: Modular Express + TypeScript backend rules (Phase 2). Contracts must match the frontend types.
applyTo: "backend/**"
---

# Backend rules (Phase 2 – only when asked)

The backend is a **placeholder** until the frontend is stable. Do not generate backend code unless explicitly asked.

## Stack
Node.js LTS, Express, TypeScript (strict, ESM), Zod for validation, a database chosen later (MongoDB or PostgreSQL), JWT or session auth for the admin.

## Modular layout (`backend/src/app`)
```
config/        env parsing (zod), db connection
middlewares/   auth, validateRequest, errorHandler, notFound, rateLimit
modules/<name>/
  <name>.interface.ts    types identical to frontend/src/types/content.ts
  <name>.validation.ts   zod schemas
  <name>.model.ts        persistence model
  <name>.service.ts      business logic (no req/res)
  <name>.controller.ts   req/res only, calls the service
  <name>.route.ts        router
routes/        mounts every module under /api/v1
utils/         catchAsync, sendResponse, ApiError, slugify
```
Modules: `auth`, `blog`, `news`, `siteContent` first; then `events`, `people`, `programs`, `media`, `settings`.

## Contract
- Bilingual fields are always `{ en: string; bn: string }`.
- Response envelope: `{ success: boolean, message?: string, data?: T, meta?: { page, limit, total } }`.
- Routes: `GET /api/v1/posts?type=blog&limit=`, `GET /api/v1/posts/:slug`, `POST|PATCH|DELETE` (admin only), `GET|PUT /api/v1/pages/:slug`, `GET|PUT /api/v1/settings`.
- Public endpoints return only published content. Admin endpoints require auth.

## Quality
- Validate every body/query/param with Zod. Never trust client input.
- Central error handler; no stack traces in production responses.
- No secrets in code; `.env.example` lists every variable.
- Services contain logic; controllers stay thin.
