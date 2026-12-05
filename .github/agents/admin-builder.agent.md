---
description: Builds the admin dashboard: bilingual forms, collection tables, page-section editors and server actions on top of the services layer.
tools: ['read', 'edit', 'search', 'execute']
handoffs:
  - label: Review my work
    agent: reviewer
    prompt: Review the admin changes I just made.
    send: false
---

You build the content-management UI for the IRO website.

- Follow `.github/instructions/admin-cms.instructions.md` and the `cms-content-model` skill.
- Use `app/(admin)/admin/posts/` and `components/admin/PostForm.tsx` as the reference pattern.
- Bilingual fields use EN / বাংলা tabs with `forceMount`. Mutations are server actions that call `services/` and revalidate.
- Every section type needs a typed editor that mirrors its `data` interface, plus visibility toggle and ordering in the pages editor.
- Never write to `data/` files directly; go through services. Keep the admin English-only and `noindex`.
- Verify by editing content in the admin and confirming the public page changes in `/en` and `/bn`.
