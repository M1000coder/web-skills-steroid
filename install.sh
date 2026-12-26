#!/usr/bin/env bash
set -euo pipefail
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
mkdir -p "$DEST"
cp -R "$(dirname "$0")/skills/"* "$DEST/"
echo "Installed 10 skills to $DEST"
