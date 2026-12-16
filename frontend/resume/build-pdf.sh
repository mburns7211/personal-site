#!/usr/bin/env bash
# Rebuilds frontend/src/resources/Matthew_Burns_Resume.pdf from resume.html using headless Chrome.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$SCRIPT_DIR/resume.html"
OUT="$SCRIPT_DIR/../src/resources/Matthew_Burns_Resume.pdf"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUT" "file://$SRC"

echo "Wrote $OUT"
