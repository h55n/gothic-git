#!/usr/bin/env bash
# Commits the drawn cards, alone, to their own branch, so the main branch's history stays clean.
set -euo pipefail
stage="$CARD_STAGE"
branch="$CARD_BRANCH"
work=$(mktemp -d)
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
if git ls-remote --exit-code --heads origin "$branch" >/dev/null 2>&1; then
    git fetch -q --depth 1 origin "$branch"
    git worktree add -q "$work/tree" FETCH_HEAD
    git -C "$work/tree" checkout -q -B "$branch"
else
    git worktree add -q --detach "$work/tree"
    git -C "$work/tree" checkout -q --orphan "$branch"
    git -C "$work/tree" rm -rfq . 2>/dev/null || true
fi
cp "$stage"/*.png "$work/tree/"
git -C "$work/tree" add -- *.png 2>/dev/null || git -C "$work/tree" add -A
if git -C "$work/tree" diff --cached --quiet; then
    echo "The cards have not changed"
else
    git -C "$work/tree" commit -qm "Draw Gothic World cards"
    git -C "$work/tree" push -q origin "HEAD:$branch"
    echo "Committed $(ls "$stage" | tr '\n' ' ')to $branch"
fi
git worktree remove --force "$work/tree"
