# Design reference (section specs)

Source: Muezzin demo (`https://naudummy.com/muezzin/`) analyzed page by page, plus the measured screenshot `template-screenshots/home-01-hero-header.png`. Values are `measured`, `derived` or `verify` as in `DESIGN.md`. Add a screenshot per section and refine entries with the **design-analyst** agent.

## Measured from the supplied screenshot (1920 px wide)

| Item                            | Value                                                                                                                |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Hero/background                 | `#08513e`                                                                                                            |
| Skyline silhouettes             | `#004936`                                                                                                            |
| Gold (logo tab, buttons, frame) | `#db9e31`                                                                                                            |
| Hero text                       | `#edfdf9`                                                                                                            |
| Header container                | about 1364 px wide, logo tab starts at x=268                                                                         |
| Logo tab                        | about 208 px wide, 215 px tall, gold, pointed scalloped bottom, hangs from the top edge                              |
| Utility row                     | phone, location (left); social icons separated by thin vertical lines (right); centered about 41 px below header top |
| Nav row                         | bold sans, white, chevrons on items with children; centered about 106 px below header top                            |
| Namaz pill                      | gold pill with circular clock icon, label, chevron; offset 3D edge                                                   |
| Hero H1                         | display caps with swash capitals, white, about 56/64, three lines in a 600 px column                                 |
| Hero text                       | two lines, centered under the headline in the demo, 20 px                                                            |
| Hero CTA                        | gold pill, white circle with play icon on the left, label, 3D edge                                                   |
| Slide indicators                | three 48 px dashes, first gold, others white                                                                         |
| Hero image                      | gold-bordered star-shaped frame about 643 × 645 px on the right                                                      |
| Background                      | large dark mosque skyline silhouette across the whole hero                                                           |

## Global shell

### Header (all pages)

Layout: absolute over the first dark block. Logo tab left, two rows right. Row 1: phone, address, social icons, language switcher. Row 2: nav with dropdowns, then the Namaz Timings pill.
Elements: `LogoBadge`, `TopBar`, `MainNav`, `PrayerDropdown`, `LanguageSwitcher`.
Behavior: dropdowns on hover and focus; mobile: logo + menu button opening a full-screen `forest` drawer.
Editable fields: `SiteSettings.nav`, `contact`, `social`, `prayerTimes`, `logo`.
Fixed strings: `Header.*`.

### Page header (inner pages)

Layout: emerald, `pt-40 pb-16 lg:pt-52 lg:pb-24`, skyline and pattern, centered `h1`, breadcrumbs with gold separator.
Editable fields: `Page.title`.

### Pre-footer CTA band

Layout: `forest` band, eyebrow, title, gold button. Editable: `SiteSettings.footerCta`.

### Footer

Layout: three columns (logo and blurb with socials, quick links, contact) and a copyright bar. Editable: `SiteSettings.footer`, `contact`, `social`.

## Home

### Section starter

Layout: centered ornament, 20px Cinzel eyebrow and 55px desktop / 32px mobile display heading on white. Used before the related section body.
Editable fields: `SectionStarterData { icon, eyebrow, title }`.
Screenshot reference: `Home page desktop view.png` and `Home page mobile view.png`.

### Hero

Screenshot: `home-01-hero-header.png`. Layout: two columns (`1.05fr / 0.95fr`), text left aligned, `ArchFrame` image right, slides crossfade, pause button plus dashes.
Behavior: autoplay 6 s, pause on hover/focus, pausable, respects reduced motion.
Editable fields: `HeroData.backgroundImage`, `HeroData.bottomDecoration`, `HeroData.slides[] { image, imageAlt, title, subtitle, cta {label, href} }`.
Admin editor: TODO — add bilingual slide repeaters plus image, alt text, CTA, background and decoration fields. The current page editor only reorders and hides sections.

### About

Layout: image (with optional video modal) beside text. Eyebrow with star icon, H2, paragraph, two icon cards (Vision, Mission), link. Alternating `bg-background`.
Editable fields: `AboutData { eyebrow, title, description, image, videoUrl?, points[], cta }`.
Screenshot: `template-screenshots/Home page desktop view.png` (full-page reference capture; no dedicated About crop is available).

### Prayer times (+ optional fundraising card)

Layout: six prayer cards (name, begins, iqamah) on ivory. The original pairs this with a donation card; IRO keeps it only if collecting funds.
Editable fields: `PrayerTimesData { eyebrow, title, intro }` and `SiteSettings.prayerTimes.items[]`.
Screenshot: TODO `home-03-prayer-times.png`.

### Programs (Services)

Layout: heading, 4 cards (image, title, text, link), then a stats strip.
Editable fields: `CardGridData`, `StatsData`.
Screenshot: TODO `home-04-programs.png`.

### Foundations (Pillars of Islam)

Layout: heading, 5 image cards. Optional for IRO; content strictly from the prospectus.
Screenshot: TODO.

### Latest articles

Layout: 3 post cards (date badge, image, title, category, excerpt) and a "view all" button.
Editable fields: `CollectionFeedData { collection: 'blog' | 'news', limit }`.
Screenshot: TODO `home-05-articles.png`.

### Dropped from the template

Hajj/Umrah packages and the Instagram feed (replace later with a photo gallery if needed).

## Inner pages

- **About**: About block, scholars grid (photo, role, name, socials), stats strip.
- **Programs** and social activities: card grid; campaign-style progress bar only if IRO collects donations.
- **Events**: list with date badge, location, time; countdown optional (TODO component).
- **Scholars**: 4-column grid, each card optionally linking to a profile.
- **Blog / News**: 8/4 grid, post cards, sidebar with recent posts and categories.
- **Post detail**: cover image, meta, body, sidebar.
- **Contact**: contact details card and form.
- **Courses, lectures, publications** (new for IRO): reuse card grid and an audio/PDF list. Add after the core pages.
