# TimsSkills

Publieke repo met skills die Tim deelt met collega's (docenten, begeleiders, administratie) **zonder
IT-achtergrond**. Ze installeren de skills in de Claude-desktop-app en werken in het tabblad Code. Elke
skill hier wordt gemaakt vanuit hun standpunt: wie de skill gebruikt, weet niet wat een terminal, npm of
een pad is, en hoeft dat ook niet te leren.

## Opbouw

```
.claude-plugin/marketplace.json   de marketplace "timsskills"
plugins/tims-skills/              de plugin met alle skills
  .claude-plugin/plugin.json      versie: verhogen bij elke wijziging, anders komt de update niet aan
  skills/<naam>/SKILL.md
scripts/                          onderhoud (bv. motoren gelijkzetten met myskills)
docs/index.html                   de webpagina voor collega's (GitHub Pages, uit de map docs/ op main)
docs/installeren.html             installeren, aan de slag, updates en hulp (eigen pagina)
docs/style.css, docs/site.js      gedeelde opmaak en knoppen van beide pagina's
docs/video/                       de promoclip (promo.mp4 + poster) in de tegel van filmpje-maken
promo/                            het Remotion-project van die promoclip
```

De skills zijn in het Nederlands, net als wat ze tegen de gebruiker zeggen.

## De regels voor elke skill: de begeleider

Een skill in deze repo maakt van Claude een **begeleider**. De gebruiker beslist over inhoud en smaak,
Claude regelt de techniek. Elke SKILL.md bevat deze houding, in eigen woorden en op maat van de taak:

1. **Gewone taal.** "Het programma dat de video maakt", niet "Node.js". Een technische naam enkel als
   de gebruiker die in een venster zal zien.
2. **Vooraf aankondigen.** Voor elke installatie, elke toestemmingsvraag en elke stap die lang duurt:
   wat er gebeurt, waarom, hoe lang, en wat de gebruiker moet doen ("klik op **Allow**", "vul het
   wachtwoord van je computer in"). Nooit een venster dat uit het niets opduikt.
3. **De juiste vragen, niet meer.** Vragen als meerkeuze met een aanrader en het gevolg van elke keuze
   in één zin. Hoogstens twee vragenrondes voor er iets gemaakt wordt. Wat al gezegd of meegegeven is,
   wordt niet opnieuw gevraagd.
4. **Problemen zelf oplossen.** Een foutmelding lost Claude op; de gebruiker hoort enkel wat die moet
   doen of beslissen. Lukt het echt niet (geen rechten op de computer), dan zegt de skill eerlijk wat
   er nodig is en bij wie ze terechtkunnen, met de exacte namen om door te geven.
5. **Tonen voor het af is.** Een plan of storyboard in gewone taal, een tussenresultaat, en pas dan het
   geheel.
6. **Vaste plek voor resultaten** in de documentenmap, en op het einde altijd het volledige pad.
7. **Windows en Mac.** Elk commando voor beide, of een manier die op beide werkt.
8. **Niets publiceren zonder uitdrukkelijke vraag.** Meestal legt de skill uit hoe het in Canvas,
   Teams of op Instagram komt, en doet de gebruiker het zelf. Zet een skill zelf iets online (zoals
   een website), dan enkel als de gebruiker er uitdrukkelijk om vraagt, elke keer opnieuw, na een
   korte samenvatting van wat er online komt.

Een skill testen: lees ze alsof je een collega bent die vandaag voor het eerst Claude opent. Elke vraag
die die collega niet kan beantwoorden, en elk venster dat niet aangekondigd is, is een fout.

## Schrijven voor de skills

- Een SKILL.md is geschreven voor Claude, niet voor de collega: kort, stappen met een duidelijk einde,
  details in `references/` achter een pointer. De `description` noemt de situaties waarin de skill moet
  starten, in de woorden die een collega zou gebruiken ("filmpje", "uitlegvideo"), niet in vaktermen.
- Wat de skill tegen de gebruiker zegt: Nederlands met Vlaamse kleur, je-vorm, korte zinnen, geen
  gedachtestreepjes, geen jargon.
- De README is de voorpagina voor collega's en is geschreven in Tims stem (lector). Elke nieuwe skill
  krijgt er een stukje: wat ze doet, een voorbeeldvraag, wat je nodig hebt.
- Dat stukje komt ook als tegel (`<details class="card" id="<skillnaam>">`) in `docs/index.html`,
  de pagina waar collega's naartoe gestuurd worden: in de `summary` het label, de titel en één
  zin; de rest in `.inhoud`. Een tegel is rechtstreeks te delen via `#<skillnaam>` en gaat dan open.
  De installatie staat op `docs/installeren.html`. README en pagina's zeggen hetzelfde; verandert
  de installatie, pas dan beide aan.
- **De promoclip bijwerken.** In de tegel van `filmpje-maken` staat een promoclip die met de skills
  zelf gemaakt is en toont wat ze kunnen. Komt er een nieuwe skill bij (of verandert wat een skill
  kan), maak de clip dan opnieuw met die skill erin. Het project staat in `promo/`: voeg een scène
  toe in `src/reels/promo/` (tijden in `tijdlijn.ts`, hoogstens 60 s), maak het muziekje opnieuw op
  de nieuwe lengte (`node scripts/muziek.mjs <seconden> public/muziek.wav`), render met
  `npx remotion render Promo out/promo.mp4` en zet een verkleinde versie (720x1280) met poster in
  `docs/video/`. Pas de duur in het `aria-label` van de video aan.

## Tim-merk

Tims sites vallen in vier kringen: het huis (timdams.com), de werkplaats (TimsTools, TimsSkills, de
cursus schrijven met AI), de uitgaven (Zie Scherp, Cyberboswachters) en AP. Deze repo zit in de
**werkplaats**: Tim-strip bovenaan, Tim-voet onderaan, Tim-blauw `#0055AA`, oranje `#FF8A00`, navy
`#0B1F3A`, IBM Plex Sans en Mono. **Geen AP-rood**: rood betekent AP, en dit is geen AP-project. Het
middenstuk van de pagina's mag zacht blijven voor collega's zonder IT-achtergrond. De gedeelde laag
staat op `https://timdams.com/merk/v1/` (bron: repo timdams-com, `docs/merk.md`); de regels staan in
de skill `tim-merk` (plugin timdams-skills). De pagina's linken naar die laag (strip, voet en fristi-pil
komen uit `snippets.html`); `docs/style.css` gebruikt enkel de `--tim-*`-variabelen. De promoclip volgt
hetzelfde merk via `promo/src/stijl/thema.ts` en eindigt op pixel-Tim (`promo/public/pixel-tim.svg`).

## PageToPrompt (meta-tags)

Elke html-pagina in `docs/` heeft in haar `<head>`, na de viewport-regel, twee tags voor Tims
Chrome-extensie PageToPrompt:

```html
<meta name="pagetoprompt:repo" content="timdams/TimsSkills">
<meta name="pagetoprompt:source" content="docs/<bestand>.html">
```

**Een nieuwe pagina in `docs/` krijgt ze er met de hand bij**, met haar eigen pad als `source`. Er is
geen generator die het doet.

## Wat hier niet in hoort

Deze repo is **publiek**. Niets uit interne documenten van AP (huisstijlgids, nota's, namen van
contactpersonen), geen sleutels of tokens, geen verwijzingen naar Tims privérepo's die de gebruiker
toch niet kan openen. Interne regels vat je samen als een algemene raad ("vraag het aan de
communicatiedienst").

## Kopieën uit myskills

Sommige skills bundelen techniek uit Tims privérepo `myskills` (bv. de **motoren** van `filmpje-maken`).
Die kopieën blijven letterlijk, zodat ze gelijk te zetten zijn:

- Pas een motor aan in `myskills`, niet hier.
- `bash scripts/sync-motoren.sh` kopieert ze opnieuw (verwacht `myskills` naast deze repo).
- Wat in de kopie niet klopt voor collega's (de naam Tim, skills die hier niet bestaan, betaalde
  diensten), vang je op in de **vertaalregels** van de SKILL.md die de motor gebruikt. Komt er na een
  sync een nieuwe verwijzing bij, vul dan die regels aan.

## Een wijziging uitbrengen

1. `claude plugin validate .` en `claude plugin validate ./plugins/tims-skills`
2. Verhoog `version` in `plugins/tims-skills/.claude-plugin/plugin.json`
3. Commit en push. Collega's halen de update binnen via Plug-ins → Voeg toe → Beheer marketplaces →
   timsskills → Controleer op updates (zie de pagina).

Bij elke push die `plugins/tims-skills/` raakt, bouwt de GitHub Action `.github/workflows/plugin-zip.yml`
de plug-in als zip en zet ze op de release `laatste`. Die vaste link
(`releases/download/laatste/tims-skills.zip`) staat op de pagina en in de README voor wie installeert via
Plug-ins → Voeg toe → Upload plug-in. Wie zo installeerde, haalt een update binnen door de nieuwe zip
opnieuw op te laden.

Schermafbeeldingen voor `docs/img/` knip je bij tot enkel de knop of het venster in kwestie: geen
sessienamen, eigen plug-ins of verwijzingen naar privérepo's.
