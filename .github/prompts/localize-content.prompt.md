---
description: Turn prospectus content into synchronized EN/BN mock data for a page or section
agent: agent
---
# Localize content for: ${input:target:Page or section, e.g. "Home / About" or "Programs"}

Use the **content-localizer** role.

1. Read `docs/prospectus.md` and `docs/content-map.md`.
2. Update the relevant file(s) in `frontend/src/data/` with real content from the prospectus, `en` and `bn` side by side, matching the section's interface in `frontend/src/types/content.ts`.
3. Condense to web-friendly lengths. Natural, formal Bengali. Do not translate `IRO`, names, emails or URLs.
4. Never invent facts. Use obvious placeholders and list them under "Missing content". List Bangla passages that need native review.
