# IRO Design System

Direction: a warm, dignified institutional look taken from the Muezzin Islamic Center theme: deep emerald surfaces, gold accents, ivory sections, mosque-skyline silhouettes and a gold-framed star-shaped photo. Built for a research and outreach organization, so it stays calm and readable. Bilingual (English, Bangla).

**How these values were obtained.** `measured` = sampled from the supplied Muezzin home screenshot. `derived` = chosen by us to complete the system. `verify` = not yet confirmed against the live theme (check in DevTools and update here). Source basis: the screenshot and the analyzed Muezzin pages. UXKIN real-site comparison was not used.

## Color

| Token               | Value     | Role                                                                            | Source          |
| ------------------- | --------- | ------------------------------------------------------------------------------- | --------------- |
| `primary`           | `#08513e` | Emerald. Hero/page-header/stats backgrounds, primary buttons, headings on light | measured        |
| `emerald-deep`      | `#004936` | Skyline silhouettes, deeper panels                                              | measured        |
| `forest`            | `#063f31` | Footer, mobile menu, CTA band                                                   | derived         |
| `accent`            | `#db9e31` | Gold. Fills, borders, frame, active dots, gold button                           | measured        |
| `gold-deep`         | `#8f6212` | Gold button edge and eyebrow text on light (5.4:1)                              | derived         |
| `accent-foreground` | `#042a20` | Text on gold fills (6.2:1)                                                      | derived         |
| `on-emerald`        | `#edfdf9` | Text on emerald                                                                 | measured        |
| `background`        | `#ffffff` | Default section                                                                 | derived         |
| `secondary`         | `#f6f2e8` | Ivory alternate section, soft cards                                             | derived, verify |
| `foreground`        | `#1f2a27` | Body text on light (13:1)                                                       | derived         |
| `muted-foreground`  | `#5b6b66` | Secondary text on light (5.5:1)                                                 | derived         |
| `border` / `input`  | `#e4dccb` | Hairlines, inputs                                                               | derived         |
| `destructive`       | `#c0392b` | Errors, delete                                                                  | derived         |

Rules: gold is never body text on white (2.4:1). Bright `accent` fills pair with `accent-foreground` (6.2:1). The current hero and donation CTAs use the requested white foreground on `accent`; this combination is about 2.4:1 and does not meet WCAG AA for normal-size text. Use `gold-deep` or `accent-foreground` if AA contrast is required. Only one accent (gold). Public site has no dark mode; a `.dark` token set exists for the admin only.

## Typography

| Role            | English               | Bangla                 | Source                                                   |
| --------------- | --------------------- | ---------------------- | -------------------------------------------------------- |
| Display (h1–h4) | Cinzel Decorative 700 | Noto Serif Bengali 700 | verify (hero swash capitals look like Cinzel Decorative) |
| Body / UI       | Epilogue 400–700      | Hind Siliguri 400–700  | verify                                                   |

Scale (px / line-height): 14/22, 16/26, 18/30, 22/30, 28/36, 36/44, 48/56 (hero up to 56/64). Body 16px minimum, lines 60–75 characters. Bangla body line-height 1.8. English hero headline is uppercase (`display-caps`); never uppercase or letter-spaced Bangla. Fonts are loaded in `frontend/src/lib/fonts.ts` and switch per locale in `globals.css`.

## Spacing and layout

4px base scale (Tailwind default). Section padding `py-16` (mobile) / `py-24` (md+), via `.section-y`. Content width `max-w-site` = 1370px with `px-5 lg:px-8` (measured from the header). Header: logo badge + two rows (utility row about 80px, nav row about 80px). Hero top padding clears the transparent header (`pt-36` / `lg:pt-52`).

## Shape and depth

Radius base 0.75rem (`--radius`), cards `rounded-2xl`, buttons and badges `rounded-full` for the gold CTA and `rounded-md` for standard buttons. Shadows: one soft card shadow (`shadow-sm` → `shadow-lg` on hover for cards only), and the gold button's solid 3D edge (`0 5px 0 gold-deep`). No glass effects, no gradients on text.

## Signature elements (original SVG, do not use theme files)

- `LogoBadge`: gold tab hanging from the top-left with a scalloped point.
- `ArchFrame`: star-shaped photo frame with a gold gradient border (`ArchFrame.tsx`, `SHAPE` constants are easy to refine).
- `MosqueSkyline`: dark silhouettes of domes and minarets behind dark sections.
- `GeometricPattern`: faint 8-point star lattice for page headers and the footer.
- Slide indicators: short horizontal dashes, active in gold.

## Components

- **Button**: `default` (emerald), `gold` (pill, 3D edge, primary CTA on dark), `outline`, `outline-light`, `secondary`, `ghost`, `link`, `destructive`. Hover, `focus-visible` ring and disabled states on all.
- **Links**: emerald on light, `on-emerald` on dark, underline on hover.
- **Inputs**: 40px high, `border-input`, ring in `primary` (gold on dark via `on-dark`).
- **Cards**: white, `border`, `rounded-2xl`, image on top, hover lift.
- **Navigation**: transparent over emerald, dropdowns white with `rounded-xl`, mobile full-screen `forest` drawer.
- **Page header**: emerald, skyline + pattern, centered display `h1`, breadcrumb with gold separators.
- **Footer**: `forest`, three columns, copyright bar.

## Imagery and icons

Real IRO photos and logo only (`frontend/public/images/`). Placeholders are SVG. Icons: `lucide-react` for UI; inline SVG for social/brand marks. No emoji as icons. Photos are warm, natural-light, people-centered; the hero photo sits inside `ArchFrame`.
