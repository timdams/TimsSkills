#!/usr/bin/env bash
# Zet de motoren van filmpje-maken opnieuw gelijk met de originele skills in de privérepo myskills.
# Gebruik: bash scripts/sync-motoren.sh [pad naar myskills]   (standaard ../myskills)
# De motoren zijn letterlijke kopieën: pas ze aan in myskills en draai dan dit script.
# De vertaalregels in filmpje-maken/SKILL.md vangen de verschillen op.
set -euo pipefail

hier="$(cd "$(dirname "$0")/.." && pwd)"
bron="${1:-$hier/../myskills}/plugins/timdams-skills/skills"
doel="$hier/plugins/tims-skills/skills/filmpje-maken"

[ -d "$bron" ] || { echo "Niet gevonden: $bron" >&2; exit 1; }

kopieer() { # $1 = skill in myskills, $2 = map onder motoren/
  rm -rf "$doel/motoren/$2"
  cp -r "$bron/$1" "$doel/motoren/$2"
  mv "$doel/motoren/$2/SKILL.md" "$doel/motoren/$2/MOTOR.md"
  echo "motoren/$2 <- $1"
}

kopieer hyperframes-kennisclip hyperframes
kopieer excalidraw-videoclip handgetekend
kopieer motion-reel strakke-reel
kopieer interactieve-kennisclip interactief
cp "$bron/ai-label/assets/ai-label.svg" "$doel/stijl/ai-label.svg"
echo "stijl/ai-label.svg <- ai-label"

echo
echo "Nakijken voor je commit:"
echo "  git diff --stat"
echo "  zoek naar nieuwe verwijzingen die enkel in myskills bestaan (skillnamen, interne documenten)"
echo "  en vul de vertaalregels in SKILL.md aan; verhoog daarna de versie in plugin.json."
