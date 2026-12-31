#!/bin/sh
# Builds what the card builder page needs: the Blood card program as WebAssembly, and the rooms drawn beforehand
# so the page can show them at once. Needs Blood 0.0.26 and wasm-ld (part of LLVM's lld).
#
#   ./builder/build.sh          then serve the builder folder with any static web server
set -eu
cd "$(dirname "$0")/.."
blood=$(command -v blood || echo "$HOME/.blood/bin/blood")
export BLOOD_WASM_LD="${BLOOD_WASM_LD:-$(command -v wasm-ld)}"
"$blood" build city.cardweb --target wasm32-unknown-unknown --emit cdylib -o docs/card.wasm
cp docs/card.wasm builder/card.wasm
mkdir -p .tools builder/layers docs/layers
[ -x .tools/card ] || "$blood" build city.card.main -o .tools/card
for scene in minster rose window chapel spire portal cathedral garden library court harbor market glasshouse opera observatory; do
    .tools/card --layer "$scene" "docs/layers/$scene.jpg" 640
    cp "docs/layers/$scene.jpg" builder/layers/
done
