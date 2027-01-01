#!/usr/bin/env bash
# Installs Blood 0.0.26 if it is missing, builds the card program, gathers the card's settings and draws it.
# All the drawing is the Blood code in src/; this only gets it running on a GitHub runner or your own machine.
set -euo pipefail
cd "$(dirname "$0")/.."

# Settings written right in the workflow, under `settings: |`, take the place of a config file.
if [ -n "${CARD_SETTINGS:-}" ]; then
    CARD_CONFIG="$(mktemp -d)/gothic-card.conf"
    printf '%s\n' "$CARD_SETTINGS" > "$CARD_CONFIG"
    export CARD_CONFIG
fi

ver=0.0.26
blood="$HOME/.blood/bin/blood"
if ! "$blood" --version 2>/dev/null | grep -q "blood $ver"; then
    echo "Installing Blood $ver"
    case "$(uname -sm)" in
        "Linux x86_64") host=linux-x86_64 ;;
        "Linux aarch64") host=linux-arm64 ;;
        "Darwin arm64") host=macos-arm64 ;;
        *) echo "No Blood $ver for $(uname -sm)" >&2; exit 1 ;;
    esac
    tmp=$(mktemp -d)
    base="https://github.com/anomalyco/blood/releases/download/v$ver"
    curl -fsSL "$base/blood-$ver-$host.tar.gz" -o "$tmp/blood.tar.gz"
    curl -fsSL "$base/SHA256SUMS.txt" -o "$tmp/SHA256SUMS.txt"
    want=$(grep "  blood-$ver-$host.tar.gz\$" "$tmp/SHA256SUMS.txt" | cut -d' ' -f1)
    got=$( (sha256sum "$tmp/blood.tar.gz" 2>/dev/null || shasum -a 256 "$tmp/blood.tar.gz") | cut -d' ' -f1)
    [ -n "$want" ] && [ "$want" = "$got" ] || { echo "Blood download does not match its checksum" >&2; exit 1; }
    mkdir -p "$HOME/.blood/toolchains/v$ver" "$HOME/.blood/bin"
    tar -xzf "$tmp/blood.tar.gz" -C "$HOME/.blood/toolchains/v$ver"
    ln -sf "$HOME/.blood/toolchains/v$ver/blood" "$blood"
    rm -rf "$tmp"
fi

if [ ! -x .tools/card ]; then
    echo "Building the card program"
    mkdir -p .tools
    "$blood" build city.card.main -o .tools/card 2>&1 | grep -v "not a recognized feature" || true
    [ -x .tools/card ] || { echo "The card program did not build" >&2; exit 1; }
fi

# Facts about the repository and its owner, for `auto` settings and `{name}` slots.
data=$(mktemp)
repo="${GITHUB_REPOSITORY:-}"
if [ -n "$repo" ] && command -v gh >/dev/null && [ -n "${GH_TOKEN:-}" ]; then
    owner="${repo%%/*}"
    fact() { [ -n "$2" ] && [ "$2" != null ] && printf '%s = %s\n' "$1" "$(printf '%s' "$2" | tr '\n' ' ')" >> "$data" || true; }
    # Big numbers with commas, as GitHub writes them: 3,572 and not 3572.
    commas() { printf '%s' "$1" | sed ':a;s/\([0-9]\)\([0-9]\{3\}\)\($\|,\)/\1,\2\3/;ta'; }
    if info=$(gh api "repos/$repo" 2>/dev/null); then
        fact name "$(echo "$info" | jq -r .name)"
        fact description "$(echo "$info" | jq -r '.description // empty')"
        fact repo "$repo"
        fact stars "$(echo "$info" | jq -r .stargazers_count)"
        fact forks "$(echo "$info" | jq -r .forks_count)"
        fact issues "$(echo "$info" | jq -r .open_issues_count)"
        fact language "$(echo "$info" | jq -r '.language // "-"')"
        fact watchers "$(echo "$info" | jq -r .subscribers_count)"
    fi
    if langs=$(gh api "repos/$repo/languages" 2>/dev/null); then
        fact languages "$(echo "$langs" | jq -r 'to_entries | sort_by(-.value) | map("\(.key)=\(.value)") | join(";")')"
    fi
    if user=$(gh api "users/$owner" 2>/dev/null); then
        fact user "$owner"
        fact followers "$(commas "$(echo "$user" | jq -r .followers)")"
        fact repos "$(commas "$(echo "$user" | jq -r .public_repos)")"
        all_repos=$(mktemp)
        for page in 1 2 3; do
            gh api "users/$owner/repos?per_page=100&page=$page" 2>/dev/null >> "$all_repos" || true
        done
        # Stars on their own repositories, as GitHub counts them on a profile; forks of others' work are left out.
        fact total_stars "$(commas "$(jq -s 'add // [] | map(select(.fork | not) | .stargazers_count) | add // 0' "$all_repos")")"
        # Languages across their own repositories, weighed by size, for a profile's languages card.
        fact user_languages "$(jq -rs 'add // [] | map(select(.fork | not) | select(.language != null)) | group_by(.language) | map({k: .[0].language, v: (map(.size + 1) | add)}) | sort_by(-.v) | map("\(.k)=\(.v)") | join(";")' "$all_repos")"
        rm -f "$all_repos"
        if [ "$(echo "$user" | jq -r .type)" = User ]; then
            days=$(gh api graphql -f login="$owner" -f query='query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { contributionCount } } } } } }' 2>/dev/null || true)
            if [ -n "$days" ]; then
                fact contributions "$(echo "$days" | jq -r '[.data.user.contributionsCollection.contributionCalendar.weeks[].contributionDays[].contributionCount] | map(tostring) | join(",")')"
                fact contributions_total "$(commas "$(echo "$days" | jq -r .data.user.contributionsCollection.contributionCalendar.totalContributions)")"
                # Streaks and the busiest day, so a card drawn in Blood can stand in for a streak service.
                counts=$(echo "$days" | jq -c '[.data.user.contributionsCollection.contributionCalendar.weeks[].contributionDays[].contributionCount]')
                fact streak "$(echo "$counts" | jq '(. | reverse) as $d | ($d | if .[0] == 0 then .[1:] else . end) | (index([0]) // length)')"
                fact longest_streak "$(echo "$counts" | jq 'reduce .[] as $c ({run: 0, best: 0}; if $c > 0 then .run += 1 | .best = ([.best, .run] | max) else .run = 0 end) | .best')"
                fact busiest_day "$(commas "$(echo "$counts" | jq 'max // 0')")"
                fact active_days "$(echo "$counts" | jq 'map(select(. > 0)) | length')"
            fi
        fi
    fi

    # Every repository a card names with `repo = owner/name`, for pinned cards.
    if [ -n "${CARD_CONFIG:-}" ] && [ -f "$CARD_CONFIG" ]; then
        for other in $(grep -E '^[[:space:]]*repo[[:space:]]*=' "$CARD_CONFIG" | cut -d= -f2- | tr -d ' ' | sort -u); do
            case "$other" in */*) ;; *) continue ;; esac
            if info=$(gh api "repos/$other" 2>/dev/null); then
                fact "$other.name" "$(echo "$info" | jq -r .name)"
                fact "$other.description" "$(echo "$info" | jq -r '.description // empty')"
                fact "$other.stars" "$(echo "$info" | jq -r .stargazers_count)"
                fact "$other.forks" "$(echo "$info" | jq -r .forks_count)"
                fact "$other.language" "$(echo "$info" | jq -r '.language // "-"')"
            fi
        done
    fi
fi

# Settings: the config file, then the action's inputs, which win.
from=()
if [ -n "${CARD_CONFIG:-}" ] && [ -f "$CARD_CONFIG" ]; then from=(--from "$CARD_CONFIG"); fi
given=()
for key in kind title text note scene scene2 side stats days glass columns width height seed frame spokes lights beat; do
    var="CARD_$(echo "$key" | tr a-z A-Z)"
    [ -n "${!var:-}" ] && given+=("$key=$(printf '%s' "${!var}" | tr '\n' ' ')")
done

# A file with `[name.png]` sections draws one card for each into a folder; otherwise one card.
stage="${CARD_STAGE:-$(mktemp -d)}"
mkdir -p "$stage"
if [ ${#from[@]} -gt 0 ] && grep -qE '^[[:space:]]*\[.+\][[:space:]]*$' "$CARD_CONFIG"; then
    .tools/card "$stage" "${from[@]}" --data "$data" ${given[@]+"${given[@]}"}
    dest="${CARD_DIR:-gothic-cards}"
    mkdir -p "$dest"
    cp "$stage"/*.png "$dest"/
else
    out="${CARD_OUT:-gothic-card.png}"
    .tools/card "$stage/$(basename "$out")" ${from[@]+"${from[@]}"} --data "$data" ${given[@]+"${given[@]}"}
    mkdir -p "$(dirname "$out")"
    cp "$stage/$(basename "$out")" "$out"
    dest="$out"
fi
# The facts and settings stay for the step that writes the cards into the README.
[ -n "${CARD_FACTS:-}" ] && cp "$data" "$CARD_FACTS"
rm -f "$data"
if [ -n "${GITHUB_OUTPUT:-}" ]; then
    echo "path=$dest" >> "$GITHUB_OUTPUT"
    echo "config=${CARD_CONFIG:-}" >> "$GITHUB_OUTPUT"
    echo "stage=$stage" >> "$GITHUB_OUTPUT"
fi
echo "Drew $(ls "$stage" | tr '\n' ' ')"
