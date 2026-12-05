# Prompt guide

Two layers work together:

1. **Always-on instructions** (`.github/copilot-instructions.md` and `.github/instructions/*`). Copilot loads these automatically. You do not paste them.
2. **Prompts you send.** Use the slash commands in `.github/prompts/` (type `/` in Copilot Chat) or paste the templates below.

Tip: start every new chat with **Prompt 1** once, then use **Prompt 2** for each section.

---

## Prompt 1 · Project primer (paste once at the start of a chat or session)

```text
You are the lead developer of the Islamic Research Organization (IRO) website.

Context
- Bilingual public site (English "en", Bangla "bn"). Admin dashboard controls almost all content.
- Design replicates the Muezzin Islamic Center theme with IRO's own content, logo and photos.
- Stack: Next.js (App Router) + TypeScript strict + Tailwind CSS v4 + shadcn/ui + next-intl in /frontend. Express backend in /backend comes later.

Before any task, read: DESIGN.md, docs/design-reference.md, docs/content-map.md, docs/prospectus.md, frontend/src/types/content.ts, and the skills in .github/skills.

Always
- No visible text in .tsx. Use message keys (frontend/messages/en.json and bn.json) or LocalizedText data. Update en and bn together.
- Data-driven: pages are Section[]; UI calls only frontend/src/services; components never import data files.
- Semantic Tailwind tokens only (bg-primary, bg-accent, text-on-emerald, ...). Add missing tokens to globals.css and DESIGN.md.
- Server components by default; small client leaves only when needed.
- Accessible, responsive at 390/768/1440, checked with Bangla text.
- Never invent organizational facts. Use obvious placeholders and list them.
- After changes run `npm run typecheck && npm run lint` in /frontend and fix what you broke.

Confirm you understand, then wait for my task.
```

---

## Prompt 2 · Build a section from a screenshot (the one you will use most)

Attach the screenshot to the chat, then send (or run `/build-section`):

```text
Build this section from the attached screenshot.

Page: Home
Section: About (image with video modal on the left, text with Vision and Mission cards on the right)
Section type name: about

Behavior notes: video opens in a modal; image uses an arch top.
Content source: docs/prospectus.md → "Organization overview", "Mission", "Vision".
Differences from the template: none, except use our own photo placeholder.

Follow the section-replication, design-system, bilingual-ui and cms-content-model skills:
1. Analyze the screenshot (layout, typography, elements, behavior, tokens to reuse or add).
2. Extend frontend/src/types/content.ts, add mock data in frontend/src/data, add en/bn message keys.
3. Build the component in frontend/src/components/sections with semantic tokens only.
4. Register it in SectionRenderer and in the page data.
5. Add or update the admin editor (or leave a marked TODO).
6. Run typecheck and lint.
Finish with: files changed, tokens/keys added, placeholders, differences from the screenshot, unverified items.
```

Fill in only the four lines at the top. The rest stays the same.

---

## Prompt 3 · Build a whole inner page

```text
Build the inner page "Events" from the attached screenshots (list view, then detail view).
Reuse PageHeader, Container, SectionHeading and existing cards. Add new components only if the screenshot needs them.
Follow the same 6 steps as Prompt 2. Add the route under frontend/src/app/(site)/[locale]/, the page entry in data/pages.ts, and the collection CRUD in the admin.
```

## Prompt 4 · Fix differences after you compare

```text
Compare the built "Home / Hero" with the attached template screenshot. Capture ours with `npm run capture -- /en home` (from /frontend) or use my screenshot.
List every difference by visual impact, fix them with tokens (add tokens to globals.css and DESIGN.md if truly needed), and tell me what still differs on purpose.
```

## Prompt 5 · Put real content in

```text
Use the content-localizer role. Read docs/prospectus.md. Replace the placeholder content in frontend/src/data (settings.ts, pages.ts, programs.ts, people.ts, events.ts, posts.ts) with real content, English and Bangla side by side. Never invent facts: list "Missing content" and which Bangla passages need native review.
```

## Prompt 6 · Admin editor for a section or collection

```text
Build the admin editor for the "hero" section type, following the admin-cms instructions and using frontend/src/components/admin/PostForm.tsx and app/(admin)/admin/posts as the reference pattern. Bilingual tabs with forceMount, server actions through the service layer, empty/error/success states. Verify that editing in /admin changes /en and /bn.
```

## Prompt 7 · Review before you commit

```text
Use the reviewer role. Review the changes since the last commit: hardcoded text, missing bn keys, raw colors, gold used as text on white, components importing data files, accessibility, responsive and Bangla overflow, type/data/admin drift. Run typecheck and lint. Output a table: severity, file, issue, fix.
```

## Prompt 8 · Backend phase (only when the frontend is stable)

```text
Use the backend-integrator role. Build backend/ as a modular Express + TypeScript API matching frontend/src/types/content.ts. Start with the auth and blog modules (interface, validation, model, service, controller, route), mounted under /api/v1. Add .env.example and seed scripts from the current mock data. Then replace the matching functions in frontend/src/services/contentService.ts with calls through lib/apiClient.ts without changing any component.
```

---

## Suggested build order

1. Run the app, check `/en`, `/bn`, `/admin`.
2. Replace `DESIGN.md` values that say `verify` after measuring in DevTools (heading font, ivory, spacing).
3. Section by section: screenshot → Prompt 2 → compare (Prompt 4) → admin editor (Prompt 6) → commit.
4. Inner pages with Prompt 3.
5. Real content with Prompt 5.
6. Review with Prompt 7, then the backend with Prompt 8.
