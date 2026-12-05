---
description: Compare a built section with the template screenshot and fix the differences
agent: agent
---
# Compare and fix: ${input:section:Section or page name}

The template screenshot is attached. Capture the current result with `npm run capture -- <path> <name>` from `frontend/` (saves 1440 and 390 px images to `docs/captures/`), or ask me to attach my own screenshot.

1. List every visible difference: layout, spacing, type size/weight, color, alignment, hover/focus, responsive behavior, Bangla rendering.
2. Rank them by visual impact.
3. Fix them using tokens (add a token to `globals.css` and `DESIGN.md` if truly needed). Do not hardcode values.
4. Re-run typecheck and lint and summarize what changed and what still differs on purpose (for example, accessibility fixes or licensed assets that were redrawn).
