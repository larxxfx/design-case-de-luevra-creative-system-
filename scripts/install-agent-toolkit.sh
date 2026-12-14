#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="${1:-$ROOT}"
[[ -d "$TARGET" ]] || { echo "Target project directory does not exist: $TARGET" >&2; exit 1; }
TARGET="$(cd "$TARGET" && pwd)"
cd "$TARGET"

command -v git >/dev/null 2>&1 || { echo "Git is required." >&2; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Node.js/npm (npx) is required." >&2; exit 1; }

install_skill() {
  local repo="$1"
  local skill="$2"
  echo "Installing $skill from $repo for Claude Code..."
  npx --yes skills add "$repo" --skill "$skill" -a claude-code -y
  echo "Installing $skill from $repo for Codex..."
  npx --yes skills add "$repo" --skill "$skill" -a codex -y
}

install_skill "zanwei/design-dna" "design-dna"
install_skill "Leonxlnx/taste-skill" "design-taste-frontend"
install_skill "anthropics/skills" "frontend-design"
install_skill "anthropics/skills" "webapp-testing"
install_skill "anthropics/skills" "skill-creator"

# Impeccable installs its project-scoped skill and supported native design hook.
npx --yes impeccable install --providers=claude,codex --scope=project

# Official GSAP and Three.js skill collections.
install_all_skills() {
  local repo="$1"
  echo "Installing all skills from $repo for Claude Code..."
  npx --yes skills add "$repo" -a claude-code -y
  echo "Installing all skills from $repo for Codex..."
  npx --yes skills add "$repo" -a codex -y
}

install_all_skills "https://github.com/greensock/gsap-skills"
install_all_skills "https://github.com/CloudAI-X/threejs-skills"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT
git clone --depth 1 https://github.com/nateherkai/scroll-craft.git "$TMP_DIR/scroll-craft"
SCROLL_SKILL="$TMP_DIR/scroll-craft/plugins/nateherk-design/skills/scroll-craft"
test -f "$SCROLL_SKILL/SKILL.md" || { echo "Scroll Craft skill source not found." >&2; exit 1; }

# Preserve existing skills and local customizations; never remove directories.
for destination in ".claude/skills/scroll-craft" ".agents/skills/scroll-craft"; do
  if [[ -e "$destination" ]]; then
    echo "Existing $destination found; preserving it."
  else
    mkdir -p "$(dirname "$destination")"
    cp -R "$SCROLL_SKILL" "$destination"
  fi
done

for destination in ".claude/skills/design-intelligence/SKILL.md" ".agents/skills/design-intelligence/SKILL.md"; do
  if [[ -e "$destination" ]]; then
    echo "Existing $destination found; preserving it."
  else
    mkdir -p "$(dirname "$destination")"
    cp "$ROOT/skills/design-intelligence/SKILL.md" "$destination"
  fi
done

RULES_TEXT=$(cat <<'EOF'
<!-- BEGIN SHARED AGENT TOOLKIT RULES -->
## Shared Agent Toolkit — automatic routing

For every relevant task, automatically inspect and use the installed specialist skills without asking the user which one to invoke:
- Design DNA for approved reference analysis, design-token extraction and project-specific visual profiles.
- Taste Skill for art direction, layout, typography, imagery and frontend polish.
- Scroll Craft only when scroll-led storytelling or scroll-driven motion materially serves the brief.
- Anthropic frontend-design for frontend design; webapp-testing for browser verification; skill-creator only for authoring/refining skills.
- Design Intelligence for project discovery, audits and evidence-backed quality reports.

Read AI_TOOLKIT.md, the project's own instructions, and .design-intelligence/project.yml when present. The active project's approved identity and constraints always outrank generic defaults. If a skill is missing or unavailable, state that accurately; never claim it ran. Do not ask permission to select or invoke a relevant installed skill.

This permission covers selecting and using specialist skills for analysis, design, coding assistance and testing. It does not authorize destructive changes, paid API usage, purchases, production data changes, merging, deployment, DNS/domain changes or publishing. Preserve existing files and local customizations.
<!-- END SHARED AGENT TOOLKIT RULES -->
EOF
)

# Make the eighth system available in this repository checkout as well.
for destination in ".claude/skills/design-intelligence" ".agents/skills/design-intelligence"; do
  if [[ -e "$destination/SKILL.md" ]]; then
    echo "Existing $destination/SKILL.md found; preserving it."
  else
    mkdir -p "$destination"
    cp "$ROOT/skills/design-intelligence/SKILL.md" "$destination/SKILL.md"
  fi
done

for instruction_file in "CLAUDE.md" "AGENTS.md"; do
  if [[ -f "$instruction_file" ]]; then
    if ! grep -Fq "BEGIN SHARED AGENT TOOLKIT RULES" "$instruction_file"; then
      printf '\n%s\n' "$RULES_TEXT" >> "$instruction_file"
    fi
  else
    printf '%s\n' "$RULES_TEXT" > "$instruction_file"
  fi
done

echo "Design and agent toolkit installed in: $TARGET"
echo "Restart Claude Code/Codex sessions and verify actual skill discovery/invocation."
