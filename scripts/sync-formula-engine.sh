#!/usr/bin/env bash
# Copies the formula engine and its test workbooks from the sibling neutrino checkout
# (specs/sheet-formulas), where the only editable copies live. Never edit these copies.
#
#   scripts/sync-formula-engine.sh          copy
#   scripts/sync-formula-engine.sh --check  fail if the copies differ
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
source="${NEUTRINO_DIR:-$here/../neutrino}/specs/sheet-formulas"
engine="$here/NeutrinoSheets/Resources/formula-engine.js"
corpus="$here/NeutrinoSheetsTests/Fixtures/sheet-formulas"

[ -f "$source/engine.js" ] || { echo "no engine at $source (set NEUTRINO_DIR)" >&2; exit 1; }

if [ "${1:-}" = "--check" ]; then
  if cmp -s "$source/engine.js" "$engine" && diff -r "$source/corpus" "$corpus" >/dev/null; then
    echo "the formula engine matches $source"
    exit 0
  fi
  echo "the formula engine differs from $source: run scripts/sync-formula-engine.sh" >&2
  exit 1
fi

mkdir -p "$(dirname "$engine")" "$corpus"
cp "$source/engine.js" "$engine"
rm -f "${corpus:?}"/*.json
cp "$source"/corpus/*.json "$corpus/"
echo "copied the formula engine from $source"
