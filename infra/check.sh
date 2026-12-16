#!/usr/bin/env bash
# Compare live AWS configuration with infra/config. Exits 1 if anything drifted.
set -euo pipefail
cd "$(dirname "$0")"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
./snapshot.sh "$TMP/live" >/dev/null
if diff -ru config "$TMP/live"; then
  echo "No drift: live AWS matches infra/config"
else
  echo; echo "DRIFT: live AWS differs from git (lines with + are live)."
  echo "Either run ./apply.sh to push git to AWS, or ./snapshot.sh and commit to record the live change."
  exit 1
fi
