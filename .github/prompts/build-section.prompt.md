---
description: Build one section or shell component from an attached template screenshot (data-driven, bilingual, responsive)
agent: agent
---
# Build section: ${input:section:Section name, e.g. "Home / About"}

**Screenshot:** the image attached to this chat. If no image is attached, stop and ask for it.
**Section:** ${input:section}
**Notes:** ${input:notes:Optional notes: behavior, content source, differences from the template}

Use the **ui-architect** role and follow the `section-replication`, `design-system`, `bilingual-ui` and `cms-content-model` skills.

Read first: `DESIGN.md`, `docs/design-reference.md` (section entry if it exists), `docs/content-map.md`, `frontend/src/types/content.ts`, `frontend/src/components/sections/SectionRenderer.tsx`.

Do, in order:
1. Briefly analyze the screenshot (layout, typography, elements, behavior, tokens to reuse or add).
2. Extend types, add mock data (from `docs/prospectus.md` or obvious placeholders) and `en`/`bn` message keys.
3. Build the component with semantic tokens only, mobile-first, accessible.
4. Register it in `SectionRenderer` and in the page data.
5. Add or update the admin editor, or leave a marked TODO.
6. Run `npm run typecheck` and `npm run lint` in `frontend/`.

Finish with: files changed, tokens/keys added, placeholders, differences from the screenshot, unverified items.
