# IRO Project Analysis

**Analyzed:** December 5, 2026

## Executive Summary

The workspace contains an IRO bilingual public website and an initial CMS-style admin interface. The frontend is the implemented, runnable portion. It uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, shadcn-style UI primitives, and `next-intl` for English and Bangla routes.

The backend is only a Phase 2 folder skeleton. Content is currently stored in a process-global in-memory store and resets whenever the server restarts. Most organizational facts and media are placeholders, and the admin has no authentication.

## Repository Structure

- `frontend/`: Working Next.js application.
- `backend/`: Express + TypeScript placeholder; no implementation is present.
- `docs/`: Prospectus, content mapping, design reference, prompts, screenshots, and assets.
- `DESIGN.md`: IRO visual-system source of truth.
- `frontend/messages/`: Shared fixed UI strings for `en` and `bn`.
- `frontend/src/data/`: Seed pages and collections.
- `frontend/src/services/contentService.ts`: In-memory data and mutation layer.
- `frontend/src/types/content.ts`: Shared frontend CMS and section contracts.
- `frontend/src/components/sections/`: Typed page-section renderer and implementations.
- `frontend/src/app/(site)/[locale]/`: Public localized routes.
- `frontend/src/app/(admin)/admin/`: Admin dashboard routes.

## Technology Stack

### Frontend

- Next.js `^16.0.0`
- React `^19.0.0`
- TypeScript `^5.6.0`
- Tailwind CSS `^4.0.0`
- `next-intl` `^4.0.0`
- Radix UI components
- Lucide React icons
- Playwright for capture/testing support

### Backend

- Planned Node.js and Express
- Planned TypeScript modular architecture
- Documented modules: auth, blog, news, siteContent
- No package manifest or executable implementation was found in the current backend folder.

## Implemented Features

### Public Website

- English and Bangla locale routing.
- Shared public layout with header, skip link, main landmark, CTA band, and footer.
- Locale-aware metadata and SEO defaults.
- Typed `Section[]` page composition.
- Implemented section types:
  - Hero
  - About
  - Stats
  - Card grid
  - Prayer times
  - Collection feed
  - Rich text
  - Contact
- Public collection pages and detail views for blog and news.
- Events, scholars, and programs public views.
- Dynamic generic localized slug pages.
- 404 handling.
- Mobile navigation and language switching.

### Admin Interface

- Dashboard route at `/admin`.
- Blog and news post listing.
- Create, edit, and delete post flows.
- English/Bangla post form tabs.
- Page listing and section editing model.
- Site settings route.
- Mock-mode warning in the admin layout.

## Architecture and Data Flow

The public and admin UI are designed around a service boundary:

1. UI components receive localized or typed props.
2. Pages and server components call functions in `frontend/src/services/contentService.ts`.
3. The service currently reads seed modules from `frontend/src/data/` and mutates a global in-memory store.
4. `frontend/src/types/content.ts` defines the content contract intended to be shared with Express later.

This is a useful migration boundary: UI components should not need to change substantially when the service is replaced by API calls. The planned backend is expected to expose that contract through `/api/v1`.

## Bilingual and Internationalization Model

Bilingual data uses `LocalizedText { en, bn }`. Fixed interface strings are expected to live in `frontend/messages/en.json` and `frontend/messages/bn.json`.

The locale layout:

- Validates supported locales.
- Sets `<html lang={locale}>`.
- Loads Next Intl translations.
- Localizes settings and page content.
- Builds locale-aware routes.

Bangla is intentionally treated as a first-class language, with separate font variables and longer-line-height guidance. Native Bangla review is still needed.

## Design System

The design direction is a warm, dignified institutional look based on the Muezzin theme but with IRO-specific content and original brand assets.

Key characteristics:

- Deep emerald, gold, ivory, and near-black forest surfaces.
- Cinzel Decorative / Noto Serif Bengali display fonts.
- Epilogue / Hind Siliguri body fonts.
- Gold CTAs use dark emerald text for contrast.
- Original `LogoBadge`, `ArchFrame`, `MosqueSkyline`, and `GeometricPattern` components.
- Semantic Tailwind tokens rather than raw component colors.
- Responsive targets for 390, 768, and 1440 px.

Several font and secondary token decisions remain marked for verification.

## Current Gaps and Risks

### Critical

1. **No admin authentication:** `requireAdmin()` is an empty stub. `/admin` and all mutation routes are not protected.
2. **No persistence:** Changes exist only in a process-global store and disappear on restart or deployment replacement.
3. **No real backend:** The Express folder is a scaffold only, with no routes or database implementation.
4. **Placeholder organizational content:** Data includes placeholder blurbs, people, statistics, locations, contact details, and asset names. The public site must not launch with these as real IRO content.

### Important

1. **Post and collection mutations are incomplete:** Blog/news CRUD exists, but events, people, and programs currently have read-only service support.
2. **Contact form is not connected:** It is a demo-only form until a real API or mail service is implemented.
3. **Bangla review is not complete:** Generated or placeholder translations need native-language proofreading.
4. **Real media is missing:** Placeholder SVG assets are used instead of verified IRO photos and logo assets.
5. **SEO and deployment configuration need review:** `NEXT_PUBLIC_SITE_URL` and final metadata, structured data, sitemap, and robots policy need validation.
6. **Visual verification is incomplete:** Theme comparison and browser testing at 390, 768, and 1440 px have not been fully confirmed.
7. **No automated test suite is evident:** The repository includes Playwright tooling for captures, but no comprehensive functional or accessibility test suite is documented in the frontend scripts.

### Suggested

1. Add integration tests around bilingual routing and content-service mutations.
2. Add accessibility tests for focus, landmarks, dialog behavior, and contrast.
3. Replace force-dynamic rendering with cached or revalidated backend reads once persistence exists.
4. Add sitemap and canonical URL handling.
5. Add pagination or filtering for large blog, news, event, and program collections.
6. Add audit logs and role-based permissions to the future CMS.

## Launch Readiness

The project is suitable as a frontend prototype and CMS development base. It is not ready for production launch.

Before launch:

- Replace placeholder data using `docs/prospectus.md`.
- Native-review English and Bangla copy.
- Replace placeholder SVG and missing IRO media.
- Implement authentication and authorization.
- Implement an Express API and database persistence.
- Connect contact submissions to a real endpoint.
- Add CRUD for all CMS collections described by the content model.
- Run typecheck, lint, build, browser testing, responsive testing, and accessibility validation.
- Confirm real typography and design tokens.
- Remove or exclude licensed Muezzin theme assets and screenshots from any public repository.

## Verification Status

The repository README reports earlier successful frontend `tsc --noEmit`, ESLint, Next.js build, and route HTTP checks. It also explicitly notes that visual comparison, real-font rendering, and browser-based admin save/delete flows were not verified.

A fresh verification attempt on December 5, 2026 could not run `npm run typecheck` or `npm run lint` because `frontend/node_modules` is absent, so `tsc` and `eslint` were not available. A `frontend/package-lock.json` is present.

The workspace root is not a Git repository in the current environment, so Git status and Git history could not be checked for this analysis.

## Recommended Next Phase

Implement authentication and the Express backend before further CMS feature expansion. The first backend slice should cover auth, site settings, and post CRUD, then replace `contentService.ts` one function group at a time through `@/lib/apiClient`. Keep the existing typed data contract and bilingual UI as the integration contract.
