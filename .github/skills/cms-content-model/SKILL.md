---
name: cms-content-model
description: Rules for the CMS-style content model: pages made of typed sections, collections with CRUD, the service layer, and keeping types, renderer, admin forms and mock data in sync. Use when adding or changing a section type, collection, page, setting or service function.
---

# CMS content model

## Layers
1. **SiteSettings** – brand, contact, nav, social, prayer times, footer, footer CTA, SEO defaults.
2. **Page** – `{ id, slug, title, seo, sections: Section[] }`. Sections are ordered, can be hidden (`visible`), and are rendered by `SectionRenderer`.
3. **Collections** – `Post` (blog/news), `EventItem`, `Person`, `Program`, each with full CRUD.

## Adding a section type (all in one change)
1. Interface `XData` + union member in `types/content.ts`.
2. Component in `components/sections/`.
3. Case in `SectionRenderer`.
4. Admin form in `components/admin/` and wiring in the pages editor.
5. Entry in `data/pages.ts`.
6. Message keys (`en`, `bn`) for any fixed strings.

## Adding a collection
1. Interface in `types/content.ts`; mock array in `data/`.
2. `list/get/save/delete` functions in `services/contentService.ts` (mutating the in-memory store).
3. Card component + list/detail routes.
4. Admin: list table, new, edit (copy `app/(admin)/admin/posts/`), server actions.

## Rules
- Components never import from `data/`. Only `services/` does.
- Service functions are `async` and return plain JSON-serializable data so they can later call the REST API unchanged.
- IDs are strings. Slugs are lowercase-hyphen and unique per collection.
- Keep `docs/design-reference.md` "Editable fields" in sync with the interfaces.
