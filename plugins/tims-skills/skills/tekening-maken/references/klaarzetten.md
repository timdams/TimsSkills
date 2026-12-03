# Klaarzetten

De gebruiker werkt in de Claude-desktop-app (het tabblad Code) op Windows of Mac. Elk commando geeft
een toestemmingsvraag. Bundel daarom en kondig elke vraag vooraf aan.

Nodig: **Node.js** (20 of nieuwer) en, één keer, de tekenmotor in `Documenten/Tekeningen/_motor`.
Heeft de gebruiker al eens een filmpje of tekening gemaakt, dan staat Node.js er wellicht al.

## 1. De documentenmap

Op Windows staat de documentenmap soms in OneDrive. Vraag het pad op in plaats van het te raden:

- Windows (PowerShell): `[Environment]::GetFolderPath('MyDocuments')`
- Mac: `~/Documents`

De tekeningen komen in `<documenten>/Tekeningen/`, de motor in `<documenten>/Tekeningen/_motor/`.

## 2. Kijken wat er is

Eén commando. Zeg vooraf: "Ik kijk even na of het programma dat de tekening maakt al op je computer
staat. Klik op **Allow**."

- Windows: `node --version; Test-Path "<documenten>\Tekeningen\_motor\node_modules"`
- Mac: `node --version; ls ~/Documents/Tekeningen/_motor/node_modules >/dev/null && echo klaar`

## 3. Node.js installeren als het ontbreekt

Kondig aan:

> Om de tekening te maken heb ik een gratis programma nodig, **Node.js**. Ik installeer het nu, dat
> duurt een paar minuten. Je krijgt een vraag in Claude (klik **Allow**) en op Windows misschien nog
> een venster van Windows zelf (klik **Ja**).

- Windows: `winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements`.
  De lopende sessie kent het daarna nog niet; vernieuw het pad in hetzelfde commando waarin je het
  gebruikt: `$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User"); node --version`.
  Lukt dat niet, vraag dan de Claude-app af te sluiten en opnieuw te openen.
- Mac: `brew install node`. Is Homebrew er niet, kondig dan aan dat de installatie om het wachtwoord
  van de Mac vraagt en dat er tijdens het typen niets op het scherm verschijnt; installeer Homebrew
  volgens brew.sh.

**Geen beheerdersrechten** (laptop van het werk):

1. Windows: `winget install ... --scope user`.
2. Zonder installatie: download de zip van Node.js (nodejs.org, "Standalone Binary") naar
   `<documenten>/Tekeningen/_programmas/`, pak uit en gebruik het volledige pad naar `node` en `npm`.
   Zeg: "Ik zet het programma in een mapje bij je tekeningen, zonder het te installeren."
3. Lukt ook dat niet, zeg dan eerlijk dat de computer het niet toelaat, en stel voor de IT-dienst te
   vragen om **Node.js (LTS)** te installeren.

## 4. De tekenmotor klaarzetten

Kopieer de map `motor/` van deze skill (de map waarin deze SKILL.md staat) naar `_motor`, en haal de
bouwstenen binnen. Kondig aan: "Ik zet nu de tekenmotor klaar in je map Tekeningen en haal de
bouwstenen binnen. Dat gebeurt één keer en duurt een minuutje."

- Windows: `New-Item -ItemType Directory -Force "<documenten>\Tekeningen\_motor" | Out-Null; Copy-Item -Recurse -Force "<skill>\motor\*" "<documenten>\Tekeningen\_motor\"`
- Mac: `mkdir -p ~/Documents/Tekeningen/_motor && cp -R "<skill>/motor/." ~/Documents/Tekeningen/_motor/`

Dan: `npm --prefix "<documenten>/Tekeningen/_motor" install`.

## 5. Bijwerken

Staat `_motor` er al, vergelijk dan `const VERSIE` bovenaan `motor/teken.js` van de skill met die in
`_motor/teken.js`. Is de skill nieuwer, kopieer dan opnieuw zoals in stap 4 (de map `node_modules`
blijft staan) en draai `npm install` nog eens. Zeg kort: "Ik werk de tekenmotor even bij."
