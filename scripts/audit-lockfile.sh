#!/usr/bin/env bash
# Audit package-lock.json to ensure no antd ecosystem packages resolve from public npm.
# Exit 0 if clean, exit 1 if violations found.
set -euo pipefail

LOCKFILE="${1:-package-lock.json}"

if [ ! -f "$LOCKFILE" ]; then
  echo "ERROR: $LOCKFILE not found"
  exit 1
fi

# Extract packages whose resolved URL points to registry.npmjs.org
# and whose name matches antd ecosystem patterns
violations=$(jq -r '
  .packages // {} | to_entries[] |
  select(.value.resolved // "" | test("https://registry\\.npmjs\\.org")) |
  select(.key | test("node_modules/(antd|@ant-design/|rc-[^/]|@rc-component/)")) |
  "\(.key) -> \(.value.resolved)"
' "$LOCKFILE")

if [ -z "$violations" ]; then
  echo "OK: No antd ecosystem packages resolving from public npm."
  exit 0
fi

echo "FAIL: The following antd ecosystem packages resolve from public npm:"
echo "$violations"
exit 1
