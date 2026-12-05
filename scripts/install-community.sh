#!/usr/bin/env bash
# Installs the verified community instructions, agents and skills into .github/.
# Run from the workspace root:  bash scripts/install-community.sh
# Review every file you download before committing it.
set -euo pipefail

BASE=https://raw.githubusercontent.com/github/awesome-copilot/main
mkdir -p .github/instructions .github/agents

echo "==> Instructions (awesome-copilot)"
for f in nextjs typescript-5-es2022 a11y playwright-typescript nodejs-javascript-vitest; do
  curl -fsSL "$BASE/instructions/$f.instructions.md" -o ".github/instructions/$f.instructions.md" \
    && echo "   ok  $f" || echo "   FAILED  $f (install it from the Awesome Copilot VS Code extension)"
done

echo "==> Agents (awesome-copilot)"
for f in plan accessibility repo-architect; do
  curl -fsSL "$BASE/agents/$f.agent.md" -o ".github/agents/$f.agent.md" \
    && echo "   ok  $f" || echo "   FAILED  $f (install it from the Awesome Copilot VS Code extension)"
done

echo "==> Skills (skills CLI). shadcn runs inside frontend/ so it can read components.json"
( cd frontend && npx --yes skills add shadcn/ui ) || echo "   FAILED shadcn skill"
npx --yes skills add vercel-labs/agent-skills || echo "   FAILED vercel-labs/agent-skills"
npx --yes skills add github/awesome-copilot --skill web-design-reviewer || echo "   FAILED web-design-reviewer"
npx --yes skills add anthropics/skills --skill frontend-design || echo "   FAILED frontend-design"
npx --yes skills add anthropics/skills --skill webapp-testing || echo "   FAILED webapp-testing"

cat <<'MSG'

Done. Next:
  1. The skills CLI may place skills in .claude/skills or .agents/skills. Copilot reads those
     folders too, but move them into .github/skills if you want everything in one place.
  2. Read each SKILL.md. The shadcn skill runs `npx shadcn@latest info` to read your project.
  3. Commit the result.
MSG
