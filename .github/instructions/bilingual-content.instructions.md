---
description: Rules for content, translations and mock data
applyTo: "frontend/messages/**,frontend/src/data/**,docs/prospectus.md,docs/content-map.md"
---

# Content and translation rules

- `en.json` and `bn.json` have **identical key structures**. Never add a key to one only.
- Content facts come from `docs/prospectus.md`. Do not invent mission statements, names, statistics, dates, phone numbers or addresses. Use an obvious placeholder (for example `Name Surname`, `+880 0000-000000`, `info@example.org`) and record it.
- Bangla must be natural, formal, institutional Bengali, not word-for-word machine translation. Keep Islamic terms in their common Bangla form (for example নামাজ, কুরআন, সুন্নাহ, ইসলামী). Prefer short sentences.
- Do not translate proper nouns, the organization's short name `IRO`, email addresses or URLs.
- Headlines: concise (under ~12 words in English). Card text: one or two sentences. Bangla often runs longer, so leave room.
- Numbers and dates: store ISO dates; format with `formatDate`. Store numbers as numbers.
- Mock data in `src/data/` mirrors what the backend will return. When adding a field, update `types/content.ts` first.
- Mark machine-drafted Bangla for human review in your reply; a native speaker must approve it before launch.
