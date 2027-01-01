#!/usr/bin/env bash
# Writes the cards into the README between its Gothic Git markers, and commits the README if it changed.
set -euo pipefail
python3 "$(dirname "$0")/readme.py"
cd "$(dirname "$CARD_README")"
if git diff --quiet -- "$CARD_README" && git ls-files --error-unmatch "$CARD_README" >/dev/null 2>&1; then
    echo "The README already shows the cards"
    exit 0
fi
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -- "$CARD_README"
git commit -qm "Put the Gothic Git cards in the README"
git push -q origin "HEAD:${GITHUB_REF_NAME}"
echo "Put the cards in $(basename "$CARD_README")"
