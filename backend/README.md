# Backend (Phase 2 placeholder)

Node.js + Express + TypeScript, modular. Folders only for now:

```
src/app/
  config/          env parsing, db connection
  middlewares/     auth, validateRequest, errorHandler, notFound
  modules/
    auth/  blog/  news/  siteContent/    (each: interface, validation, model, service, controller, route)
  routes/          mounts modules under /api/v1
  utils/           catchAsync, sendResponse, ApiError, slugify
```

Contract: `frontend/src/types/content.ts`. Rules: `.github/instructions/backend-express.instructions.md`.
Build it with the `backend-integrator` agent (Prompt 8 in `docs/PROMPTS.md`) once the frontend is stable.
