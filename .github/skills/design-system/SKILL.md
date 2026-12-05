---
name: design-system
description: Apply the IRO design system (emerald, gold, ivory; Cinzel Decorative and Epilogue) with Tailwind v4 tokens and shadcn/ui. Use before creating or modifying any visual component, page header, button, card, section or layout.
---

# IRO design system

1. Read `DESIGN.md` first, then `docs/design-reference.md` for the section you are building.
2. Use semantic tokens only: `bg-primary` (emerald), `bg-accent` (gold), `bg-secondary` (ivory), `bg-emerald-deep`, `bg-forest`, `text-on-emerald`, `text-muted-foreground`, `border-border`, `font-display`. Never write raw hex values in components.
3. Gold is for fills, borders and decorative accents. **Do not use gold as text on white** (contrast ~2.4:1). On gold fills, text is `text-accent-foreground` (very dark emerald).
4. Dark sections (hero, page header, stats, footer) use `bg-primary` / `bg-emerald-deep` / `bg-forest`, include the `on-dark` class, and use `text-on-emerald`.
5. Alternate light sections between `bg-background` (white) and `bg-secondary` (ivory).
6. Signature elements, reuse them, do not reinvent: `LogoBadge` (gold tab hanging from the top), `ArchFrame` (gold-bordered star-shaped photo frame), `MosqueSkyline` (dark silhouette behind dark sections), `GeometricPattern` (subtle 8-point star overlay), the gold pill `Button variant="gold"` with a 3D bottom shadow.
7. Inner pages start with `<PageHeader />`. Blog/news pages use a 12-column grid: `lg:col-span-8` content + `lg:col-span-4` sidebar.
8. Section rhythm: `.section-y` (py-16, md:py-24). Content width: `max-w-site` via `Container`.
9. Buttons/cards: reuse `components/ui` variants. New variants go into the `cva` definition, not ad-hoc classes.
10. Avoid generic template tells: identical card rows everywhere, centered everything, gradient text, emoji icons. Vary layout between sections as in `docs/design-reference.md`.
11. If a needed token or component is missing, add it to `globals.css` and `DESIGN.md`, then use it.
