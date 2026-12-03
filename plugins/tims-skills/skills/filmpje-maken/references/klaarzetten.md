# Klaarzetten: programma's installeren

De gebruiker werkt in de Claude-desktop-app (het tabblad Code) op Windows of Mac. Elk shellcommando
levert een toestemmingsvraag op. Bundel daarom: één controle, één installatie, en kondig elke
toestemmingsvraag vooraf aan.

## Wat elke motor nodig heeft

| Motor | Nodig |
|---|---|
| HyperFrames (kennisclip) | Node.js 22 of nieuwer, ffmpeg; HyperFrames zelf komt per filmpje mee via npm |
| Handgetekend en strakke reel (Remotion) | Node.js 20 of nieuwer, internet tijdens het opbouwen; ffmpeg handig om na te kijken |
| Interactief | Node.js; Playwright om schermafdrukken te maken |

## 1. Kijken wat er is

Eén commando. Zeg vooraf: "Ik kijk even na welke programma's er al op je computer staan. Klik op
Allow."

- Windows (PowerShell): `node --version; ffmpeg -version | Select-Object -First 1; winget --version`
- Mac: `node --version; ffmpeg -version | head -1; brew --version`

## 2. Installeren wat ontbreekt

Kondig aan met wat, waarom, hoe lang en wat de gebruiker moet doen. Voorbeeld:

> Om het filmpje te maken heb ik twee gratis programma's nodig: **Node.js** (waarmee de animatie
> gebouwd wordt) en **ffmpeg** (dat er een video van maakt). Ik installeer ze nu, dat duurt een paar
> minuten. Je krijgt een vraag om dat toe te staan in Claude (klik **Allow**), en op Windows
> misschien nog een venster van Windows zelf (klik **Ja**).

### Windows

```powershell
winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
```

Daarna kent de lopende sessie de nieuwe programma's nog niet. Vernieuw het pad in hetzelfde commando
waarin je ze gebruikt:

```powershell
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User"); node --version
```

Lukt dat niet, vraag de gebruiker dan om de Claude-app af te sluiten en opnieuw te openen, en ga verder
waar je was.

### Mac

Is Homebrew er niet, kondig dan aan dat de installatie om het wachtwoord van de Mac vraagt en dat er
tijdens het typen niets op het scherm verschijnt. Installeer Homebrew volgens brew.sh, dan:

```bash
brew install node ffmpeg
```

### Geen beheerdersrechten

Weigert de installatie (geen adminrechten, een beheerde laptop van het werk):

1. Probeer de installatie voor enkel deze gebruiker: Windows `winget install ... --scope user`; Mac
   Homebrew in de eigen thuismap kan niet zonder admin, ga dan naar stap 2.
2. Zonder installatie: download de zip van Node.js (nodejs.org, "Standalone Binary") en van ffmpeg
   naar `Documenten/Filmpjes/_programmas/`, pak uit en gebruik de volledige paden. Zeg wat je doet:
   "Ik zet de programma's in een mapje bij je filmpjes, zonder ze te installeren."
3. Lukt ook dat niet, zeg dan eerlijk dat de computer het niet toelaat, en stel voor de IT-dienst te
   vragen om Node.js en ffmpeg te installeren. Geef de twee namen letterlijk mee.

## 3. Per filmpje

`npm install` in de map van het filmpje haalt de rest binnen. Kondig het één keer aan: "Ik haal nu de
bouwstenen voor dit filmpje binnen, dat duurt een minuutje." Playwright voor de interactieve clip:
`npx playwright install chromium`, ook aangekondigd ("een browser die enkel ik gebruik om het
resultaat na te kijken").
