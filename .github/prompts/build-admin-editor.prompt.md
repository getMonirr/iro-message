---
description: Create the admin editor (bilingual form, table, server actions) for a section type or collection
agent: agent
---
# Build admin editor for: ${input:target:Section type or collection, e.g. "hero section" or "events"}

Use the **admin-builder** role. Follow `.github/instructions/admin-cms.instructions.md` and the `cms-content-model` skill.

1. Read the matching interface in `frontend/src/types/content.ts`, the service functions, and the reference implementation in `frontend/src/app/(admin)/admin/posts/` and `frontend/src/components/admin/PostForm.tsx`.
2. Build the form with EN / বাংলা tabs (`forceMount`), validation and clear empty/error/success states.
3. Add server actions that call the service layer and revalidate.
4. For collections add list, new and edit routes and a sidebar link. For sections wire the editor into the pages editor.
5. Verify: edit content, save, and confirm `/en` and `/bn` update.
6. Run typecheck and lint. Report files changed and anything unverified.
