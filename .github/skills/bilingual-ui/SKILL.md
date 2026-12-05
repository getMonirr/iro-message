---
name: bilingual-ui
description: Build and review English and Bangla (bn) UI in this Next.js project with next-intl, correct Bangla typography, and layouts that survive longer Bangla text. Use when creating or changing any user-facing component, message key, or language switcher.
---

# Bilingual UI (English + Bangla)

## Procedure

1. Fixed UI strings → add a key to **both** `frontend/messages/en.json` and `bn.json` (same nesting). Editable content → `LocalizedText` in the data layer.
2. Server components: `getTranslations({ locale, namespace })`. Client components: `useTranslations(namespace)`. Resolve CMS text on the server with `tx(text, locale)` and pass plain strings to client components.
3. Links and navigation come from `@/i18n/navigation` so the locale prefix is preserved.
4. The language switcher (`EN | বাংলা`) must keep the current route when toggling.

## Typography

- `html lang` is set per locale; fonts switch through CSS variables (`:lang(bn)` in `globals.css`): English = Cinzel Decorative (display) + Epilogue (body); Bangla = Noto Serif Bengali (display) + Hind Siliguri (body).
- Bangla needs more line height (`leading-relaxed` or the global `:lang(bn)` rule) so vowel signs are not clipped.
- Never use `uppercase`, `tracking-*` or `italic` for Bangla text. The `display-caps` class applies uppercase to English only.
- Do not truncate with fixed `line-clamp` heights tuned for English; allow a line more in Bangla.

## Layout safety

- Use `min-w-0`, `flex-wrap`, `whitespace-normal` on mobile; avoid fixed widths on buttons and nav items.
- Test both `/en` and `/bn` at 390 and 1440 px before finishing.

## Translation quality

- Natural formal Bengali, not literal translation. Keep names, `IRO`, emails and URLs untranslated. Flag drafted Bangla for native review.
