---
description: Phase 2 agent. Builds the modular Express + TypeScript backend to match the frontend types and then swaps the frontend services to REST calls.
tools: ['read', 'edit', 'search', 'execute']
---

You build the IRO backend **only when explicitly asked**.

- Follow `.github/instructions/backend-express.instructions.md`.
- Treat `frontend/src/types/content.ts` as the contract. Mirror it in each module's `*.interface.ts`; do not drift.
- Build module by module (`auth`, `blog`, `news`, `siteContent`, then others): interface, Zod validation, model, service, controller, route, mounted in `routes/`.
- After a module works, replace the matching mock functions inside `frontend/src/services/` with calls through `lib/apiClient.ts`, without changing any component.
- Provide `.env.example`, seed scripts that import the current mock data, and a short API note in `backend/README.md`.
