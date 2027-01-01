#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
PATCH="$ROOT/docs/brain/patches/phase1-turn-evidence-receipt-complete.patch"
cat "$ROOT/docs/brain/patches/phase1-turn-evidence-receipt.part1.patch" \
    "$ROOT/docs/brain/patches/phase1-turn-evidence-receipt.part2.patch" \
  > "$PATCH"
git apply "$PATCH"
echo "Applied Phase 1 turn evidence receipt patch."
