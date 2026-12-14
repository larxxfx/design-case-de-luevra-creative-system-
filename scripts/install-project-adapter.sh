#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="${1:-}"
PROFILE="${2:-}"
FORCE=0
for arg in "${@:3}"; do
  [[ "$arg" == "--force" ]] && FORCE=1
done

usage() {
  echo "Usage: $0 /path/to/project <profile-key> [--force]" >&2
  exit 2
}
[[ -n "$TARGET" && -n "$PROFILE" ]] || usage
[[ -d "$TARGET" ]] || { echo "Target directory does not exist: $TARGET" >&2; exit 1; }
if ! awk -v key="$PROFILE" '$0 == key ":" { found=1 } END { exit !found }' "$ROOT/profiles/projects.yml"; then
  echo "Unknown profile '$PROFILE'. Available profiles:" >&2
  awk '/^[^[:space:]#][^:]*:$/ { sub(/:$/, ""); print "  - " $0 }' "$ROOT/profiles/projects.yml" >&2
  exit 2
fi

TARGET="$(cd "$TARGET" && pwd)"
PROFILE_FILE="$TARGET/.design-intelligence/project.yml"
SKILL_SOURCE="$ROOT/skills/design-intelligence/SKILL.md"

if [[ -e "$PROFILE_FILE" && "$FORCE" -ne 1 ]]; then
  echo "Refusing to overwrite $PROFILE_FILE. Review it or rerun with --force." >&2
  exit 1
fi
for dest in "$TARGET/.claude/skills/design-intelligence/SKILL.md" "$TARGET/.agents/skills/design-intelligence/SKILL.md"; do
  if [[ -e "$dest" && "$FORCE" -ne 1 ]]; then
    echo "Refusing to overwrite $dest. Review it or rerun with --force." >&2
    exit 1
  fi
done

mkdir -p "$TARGET/.design-intelligence" "$TARGET/.claude/skills/design-intelligence" "$TARGET/.agents/skills/design-intelligence"
if [[ ! -f "$TARGET/.design-intelligence/.gitignore" ]]; then
  printf 'reports/\n' > "$TARGET/.design-intelligence/.gitignore"
fi
{
  printf 'active_profile: %s\n' "$PROFILE"
  printf 'profile:\n'
  awk -v key="$PROFILE" '
    $0 == key ":" { found=1; next }
    found && /^[^[:space:]#][^:]*:/ { exit }
    found { print }
  ' "$ROOT/profiles/projects.yml"
} > "$PROFILE_FILE"

cp "$SKILL_SOURCE" "$TARGET/.claude/skills/design-intelligence/SKILL.md"
cp "$SKILL_SOURCE" "$TARGET/.agents/skills/design-intelligence/SKILL.md"

# Install the four upstream specialist skills plus the shared audit skill in the target checkout.
bash "$ROOT/scripts/install-agent-toolkit.sh" "$TARGET"

cat > "$TARGET/.design-intelligence/README.md" <<'EOF'
# Design Intelligence project adapter

This folder contains the active project profile and audit outputs.

Ask Claude Code or Codex: "Run a Design Intelligence audit. Read .design-intelligence/project.yml first. Keep the audit read-only."

Reports are saved to `.design-intelligence/reports/<audit-id>/` with report.md, report.json and screenshots/.
EOF

echo "Installed Design Intelligence profile '$PROFILE' into: $TARGET"
echo "Audit mode is read-only. Review .design-intelligence/project.yml before the first audit."
