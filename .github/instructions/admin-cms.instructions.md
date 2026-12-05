---
description: Rules for the admin dashboard (content management UI)
applyTo: "frontend/src/app/(admin)/**,frontend/src/components/admin/**"
---

# Admin dashboard rules

- English-first UI, no locale prefix, `robots: noindex`. Layout: `AdminSidebar` + content area, built from shadcn `Card`, `Table`, `Tabs`, `Dialog`, `Switch`, `Input`, `Textarea`, `Button`.
- **Every editable text field is bilingual.** Use one `Tabs` with `EN` and `বাংলা`. Tab panels must use `forceMount` and be hidden with `data-[state=inactive]:hidden`, otherwise the inactive language's fields are missing from the submitted `FormData`.
- Field naming for forms: `title_en`, `title_bn`, `excerpt_en`, ... and plain names for non-bilingual fields.
- Mutations are **server actions** in `app/(admin)/admin/actions.ts`: validate, call a `services/` function, `revalidatePath("/", "layout")`, then `redirect` or return a result.
- Show clear empty states, inline validation messages and a success/failure result. Destructive actions need confirmation (Dialog).
- Page builder: list sections in order, toggle `visible`, move up/down, edit each section through a typed form that mirrors its `data` interface.
- No authentication exists yet. Keep a visible "mock mode" banner and put admin access behind a single `requireAdmin()` helper (stub now) so auth can be added in one place.
- Use `posts/` (list, new, edit) as the reference pattern for every new collection editor.
