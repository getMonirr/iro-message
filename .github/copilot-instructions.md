# Islamic Research Organization (IRO) – Workspace Instructions

You are helping build the official website of the **Islamic Research Organization (IRO)**, a center that spreads authentic Islamic knowledge and runs social activities. The public site is **bilingual (English `en` and Bangla `bn`)** and replicates the *design* of the Muezzin Islamic Center theme with IRO's own content, logo and photos. Most of the site's content is edited by staff in an admin dashboard.

## Repository layout

```
.github/        Copilot instructions, skills, agents, prompts
docs/           prospectus.md (content truth), design-reference.md, content-map.md, template-screenshots/
DESIGN.md       The design system (tokens, components). Single source of truth for visuals.
frontend/       Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui + next-intl
backend/        Node + Express + TypeScript (Phase 2; folder skeleton only until requested)
```

## Sources of truth (read before working)

1. `DESIGN.md` and `docs/design-reference.md` – visual decisions and per-section specs.
2. `docs/prospectus.md` – every organizational fact (mission, programs, people, contacts). **Never invent facts, names, numbers, dates or contact details.** If something is missing, use an obvious placeholder and list it in your reply.
3. `frontend/src/types/content.ts` – the data contract. The future backend must match it.
4. `docs/content-map.md` – how Muezzin sections map to IRO content.

## Golden rules

1. **No visible text inside `.tsx` files.** Fixed UI strings (buttons, labels, form fields) live in `frontend/messages/{en,bn}.json`. Editable content lives in the data layer as `LocalizedText { en, bn }`. Always update `en` and `bn` together.
2. **Everything editable is data-driven.** Pages are ordered `Section[]`; repeatable content is a collection. Adding a section type means updating, together: the type, the renderer, the admin editor, the mock data and the messages (see the `cms-content-model` skill).
3. **UI components never touch data files directly.** They receive props. Pages and server components call functions in `frontend/src/services/` only. Later the services switch from mock data to the Express REST API with no component changes.
4. **Design tokens only.** Use semantic Tailwind classes (`bg-primary`, `text-accent`, `bg-secondary`, `text-muted-foreground`, `border-border`, `font-display`). No raw hex values, no arbitrary colors in components. If a token is missing, add it to `globals.css` **and** `DESIGN.md`.
5. **Server Components by default.** Add `"use client"` only for state, effects, browser APIs or event handlers, and keep client components small and leaf-level.
6. **Bangla is a first-class language.** Check every layout with Bangla text (longer lines, taller glyphs). See the `bilingual-ui` skill.
7. **Accessible by default.** Semantic landmarks, one `h1` per page, visible focus, 4.5:1 text contrast, alt text from data, reduced motion respected, keyboard-operable menus and sliders.
8. **Responsive at 390, 768 and 1440 px.** Build mobile-first.
9. **Use shadcn/ui primitives** from `frontend/src/components/ui/` before writing custom controls. Add new ones with `npx shadcn@latest add <name>` from `frontend/`.
10. **Do not copy the theme's assets.** Redraw patterns and icons as original SVG. Photos and logos come from IRO (`frontend/public/images/`).

## Working style

- Plan briefly, change only what the task needs, then run `npm run typecheck` and `npm run lint` in `frontend/` and fix what you broke.
- Prefer small focused components in the folder that matches their role: `components/layout`, `components/sections`, `components/cards`, `components/brand`, `components/admin`, `components/ui`.
- Next.js 16 conventions: `params` and `searchParams` are Promises; `proxy.ts` replaces `middleware.ts`.
- When unsure about a design value, read `docs/design-reference.md`; if it is not there, say so and propose a value instead of guessing silently.
- End every task with: files changed, new tokens or message keys added, placeholders that still need real content, and anything left unverified.

## Definition of done for any UI work

- [ ] Matches the screenshot or spec at 1440 and 390 px
- [ ] All text comes from props or message keys, `en` and `bn` present
- [ ] Only semantic tokens used
- [ ] Section registered in `SectionRenderer` and editable in the admin (or a task noted)
- [ ] Typecheck and lint pass
- [ ] No console errors in `npm run dev`
