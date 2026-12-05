---
name: section-replication
description: Procedure for turning an attached template screenshot plus a section name into a data-driven, bilingual, responsive Next.js section component with its types, mock data, renderer registration and admin editor. Use whenever the user supplies a screenshot and a section or page name to build.
---

# Section replication procedure

**Inputs:** a screenshot (attached) and a section name (for example "Home / About"). If the screenshot is missing, ask for it before writing code.

## 1. Analyze (write this down briefly before coding)
- Layout: columns, alignment, max width, vertical rhythm, overlaps, background layers.
- Typography: which role (display / body), size, weight, color, case.
- Elements: eyebrow, heading, text, buttons, cards, icons, images, decorations.
- Behavior: hover, slider, counter, modal, tabs, sticky.
- Map every color/size to an existing token. List tokens you must add.
- Which parts are editable (these become fields) and which are fixed UI strings (these become message keys).

## 2. Contract
- Add or extend the `Section` data interface in `frontend/src/types/content.ts` (`LocalizedText` for all text, string paths for images).
- Add realistic placeholder data to the right file in `frontend/src/data/`. No invented facts; use `docs/prospectus.md` or obvious placeholders.
- Add message keys to `en.json` and `bn.json`.

## 3. Component
- Create `frontend/src/components/sections/<Name>.tsx` (or `layout/`, `cards/`). Server component unless interaction requires client.
- Receive resolved plain props. Use `Container`, `SectionHeading`, `ui/*`, tokens only.
- Mobile-first; verify at 390, 768, 1440. Accessible markup.

## 4. Register
- Add the section `type` to the union, to `SectionRenderer`, and to the page data in `src/data/pages.ts`.

## 5. Admin
- Add or update the editor form for this section type (see `cms-content-model` and the `admin-builder` agent). If deferred, add a clearly marked TODO in `docs/design-reference.md`.

## 6. Verify
- `npm run typecheck && npm run lint` in `frontend/`.
- `npm run dev`, open `/en` and `/bn`, compare with the screenshot at 1440 and 390 (`npm run capture -- /en home`).
- Report: files changed, tokens/keys added, placeholders, differences from the screenshot.
