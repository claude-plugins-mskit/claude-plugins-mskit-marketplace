#!/usr/bin/env bash
# Validate the marketplace manifest, every plugin kept in this repository,
# and the consistency between the catalog and the plugin directories.
# Usage: scripts/validate.sh
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STATUS=0

if ! command -v claude >/dev/null 2>&1; then
  echo "✘ claude CLI not found. Install it with: npm install -g @anthropic-ai/claude-code" >&2
  exit 1
fi
if ! command -v node >/dev/null 2>&1; then
  echo "✘ node not found. scripts/check-catalog.mjs requires it" >&2
  exit 1
fi

check() {
  local label="$1"
  shift
  echo
  echo "==> $label"
  if "$@"; then
    return 0
  fi
  STATUS=1
}

check "marketplace manifest" claude plugin validate --strict "$ROOT"

shopt -s nullglob
for manifest in "$ROOT"/plugins/*/.claude-plugin/plugin.json; do
  dir="$(dirname "$(dirname "$manifest")")"
  check "plugin $(basename "$dir")" claude plugin validate --strict "$dir"
done

check "catalog consistency" node "$ROOT/scripts/check-catalog.mjs" "$ROOT"

echo
if [ "$STATUS" -eq 0 ]; then
  echo "✔ All checks passed"
else
  echo "✘ Some checks failed" >&2
fi
exit "$STATUS"
