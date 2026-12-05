---
description: Next.js App Router, TypeScript, Tailwind v4, shadcn/ui and next-intl rules for the IRO frontend
applyTo: "frontend/**"
---

# Frontend rules

## Structure
- Routes: `src/app/(site)/[locale]/...` (public, bilingual) and `src/app/(admin)/admin/...` (dashboard, English UI, no locale prefix). Each group has its own root layout.
- `src/components/{ui,brand,layout,sections,cards,forms,admin,icons}`; `src/services` (data access), `src/data` (mock data), `src/types`, `src/lib`, `src/i18n`.
- `@/` maps to `src/`.

## TypeScript
- Strict mode. No `any`. Prefer `type`/`interface` from `@/types/content`. Export prop types for non-trivial components.

## Server vs client
- Server by default. Await `params`: `const { locale } = await params`.
- Client components receive **plain serializable props** (already-localized strings, not `LocalizedText`), so they stay small and never import the services.

## next-intl
- Server: `const t = await getTranslations({ locale, namespace: "Common" })`.
- Client: `const t = useTranslations("Common")`.
- Navigation: import `Link`, `usePathname`, `useRouter` from `@/i18n/navigation`, never from `next/link` or `next/navigation` for public pages.
- Localized CMS text: `tx(text, locale)` from `@/lib/localize`; dates: `formatDate(iso, locale)`.

## Tailwind v4 + shadcn
- Tokens are CSS variables in `src/app/globals.css`, exposed via `@theme inline`. Use semantic classes only.
- Dark sections get the `on-dark` class so focus rings switch to gold. Hero and page headers are dark emerald.
- Headings use `font-display` automatically. Do not add `tracking-*` to headings (it breaks Bangla conjuncts). Use `display-caps` for the English-only uppercase hero headline.
- Variants through `cva`; merge classes with `cn()`.
- Buttons: `variant="gold"` is the primary call to action on dark backgrounds, `default` (emerald) on light ones.

## Images and assets
- `next/image` with real `alt` text from data. Local placeholders live in `public/images/`.
- Social/brand icons are inline SVG in `components/icons`.

## Data fetching
- Pages call services (`getPage`, `listPosts`, ...). The site layout is `force-dynamic` while data is mock/in-memory so admin edits show immediately. Replace with tagged revalidation when the backend arrives.

## SEO
- Every page exports `generateMetadata` using the page's `seo` data and the site settings; include `alternates.languages` for `en`/`bn`.
