---
name: interactieve-kennisclip
description: Maak een interactieve kennisclip in eender welk project - een uitlegclip die de student zelf bedient in de browser in plaats van een video, zonder stem. Speel en pauze, stap voor stap vooruit en terug, korte tekstblokken met een pijl naast de code, code die zich typt en doorgroeit (methoden inklappen), uitvoer en fouten, meerkeuzevragen waar de clip altijd stopt tot de student juist antwoordt, een kopieerknop voor de code tot dan, volledig scherm voor de beamer, ook op gsm. Het resultaat is een statische map (werkt zonder server en vanaf file://) en kan ook als mp4 (HyperFrames). Gebruik dit bij elke vraag om een interactieve kennisclip, laboclip, doorklikclip, opwarmer, uitwerking stap voor stap, klikbare uitleg of uitlegclip met vragen te maken of aan te passen. Voor een gewone video met stem: skill hyperframes-kennisclip.
---

# Interactieve kennisclip

Een **interactieve kennisclip** ziet eruit als een kennisclip (zelfde scènes, zelfde bewegingen), maar de student
bedient hem zelf in de browser: spelen en pauzeren, stap voor stap, zelf antwoorden, code kopiëren. Er is geen stem:
de uitleg staat in korte tekstblokken in beeld. Typisch gebruik: een opwarmer die je in de les projecteert en die de
student thuis zelf doorloopt (een *laboclip*), een uitgewerkt voorbeeld, een korte herhaling met vragen.

De skill is de draagbare versie van de interactieve kennisclips van de **Kennisclip Generator** (repo
`timdams/kennisclip-generator`: `server/speler.ts`, `server/compositie.ts`, `server/sjablonen/speler.js`). Daar is
het een clip met `vorm: "interactief"`; hier beschrijf je de clip in `clip.mjs` en bouwt `bouw.mjs` alles. De look en de
visualisaties zijn die van de skill **hyperframes-kennisclip**.

## 1. Eerst vragen

Stel in één AskUserQuestion wat je niet uit de vraag of het project kunt afleiden (kijk eerst rond: een
`thema.css`, `_brand.yml`, `custom.scss` of huisstijl in het project beantwoordt de stijlvraag vaak al):

1. **Stijl**: de huisstijl van het project (accentkleur, fonts als lokaal bestand, eventueel logo), een stijl die de
   gebruiker opgeeft, of de standaard (oranje accent, systeemfont). Lichte of donkere achtergrond?
2. **Doelgroep en doel**: wie kijkt (niveau, voorkennis) en wat moet erna blijven hangen. Wat mag er niet in
   (bv. geen oplossing van een oefening, leerstof die nog niet gezien is)?
3. **Inhoud**: welke bron (bestand, sectie, opgave), en is er code (welke taal; moet de code echt draaien)?
4. **Vragen**: hoeveel meerkeuzevragen (vuistregel: één per twee à drie minuten), en meerkeuze of open
   ("Toon het antwoord")?
5. **Publiceren**: waar komt de speler (map in een site, LMS, als bestand), en is er ook een mp4 nodig?

## 2. Werkwijze

1. **Scènelijst**: 5 tot 15 scènes, per scène het type en één zin. Kort voorleggen, pas dan bouwen.
2. **Opzetten**: kopieer [assets/startkit/](assets/startkit/) naar een eigen map, `npm install`, `npm run klaar`
   (zet `gsap.min.js` klaar). De stijl in `thema.css` (enkel variabelen overschrijven, zie hyperframes-kennisclip).
3. **Schrijven**: de clip in `clip.mjs`. Formaat, alle velden en voorbeelden in
   [references/clip-formaat.md](references/clip-formaat.md).
4. **Bouwen**: `npm run bouw`. Lees de waarschuwingen (token niet in de regel, te lange notitie, te veel regels).
5. **Code testen**: draai elke codetoestand echt (eigen project of script) en vergelijk met `uitvoer`, ook de
   letterlijke foutmelding. Niets in beeld dat de compiler of interpreter anders zou zeggen.
6. **Nakijken**: een schermafdruk van elke halte (zie [Nakijken](#nakijken)), dan de speler zelf doorlopen:
   spelen, een fout antwoord, kopiëren, gsm-breedte.
7. **Publiceren**: de map `speler/` is het eindresultaat. Mp4: `npm run check`, `npm run render` (vraagt Node 22 en
   HyperFrames, zie hyperframes-kennisclip).

## 3. Bouwstenen

| Scène | Wat de student ziet | Stappen (haltes) |
|---|---|---|
| **titel** | kicker, titel, ondertitel | 1 |
| **opsomming** | 2 tot 4 punten, het actieve in het accent | 1 per punt |
| **code** | code die zich typt; per stap licht een regel op, een token wordt omcirkeld en een **notitie** (tekstblok rechts) wijst er met een pijl naar; daarna ▶ en de uitvoer, of een **fout** (rode kronkellijn, schok, foutmelding) | 1 per notitie, + 1 voor de uitvoer |
| **vraag** | vraag met 2 tot 4 keuzes (meerkeuze) of zonder (open), met of zonder code ernaast; daarna het antwoord | 2: vraag, antwoord |
| **eigen** | vrije HTML met je eigen tweens (elke visualisatie uit hyperframes-kennisclip: geheugen, schets, weegschaal, ...) | 1 |

**De speler**: één grote knop speel/pauze (de clip loopt door zoals een video, met leestijd tussen de stappen),
vorige en volgende stap, een lijst met de scènes, de code kopiëren, volledig scherm. Toetsen: spatie, pijltjes,
A-D of 1-4 bij een vraag, F. Op gsm: tikken en vegen.

**Meerkeuzevraag**: de clip stopt **altijd** bij een vraag, ook tijdens het spelen. De keuzes staan als knoppen
boven de balk en zijn ook op het beeld aanklikbaar. Fout: de keuze wordt rood, "Nog niet. Probeer opnieuw.". Juist:
het antwoord verschijnt en de clip speelt verder. Zonder keuzes: "Toon het antwoord". In de mp4 loopt op die plek een
timer (bedenktijd), want een video kan niet wachten.

## 4. Regels voor goede inhoud

- **Eén idee per stap.** Een notitie is hoogstens vijftien woorden en zegt *waarom*, niet wat er staat
  ("Hier stopt ze en geeft ze het antwoord", niet "Dit is een return").
- **Hoogstens vier notities per codescène**, in leesvolgorde. Wat de notitie aanwijst, staat in beeld.
- **Code groeit door** (`vanVorige`): wat al stond, staat er meteen; enkel nieuwe of gewijzigde regels typen zich.
  Zo voelt het als live coderen.
- **Hoogstens een twintigtal zichtbare regels** (anders wordt de letter onleesbaar op een beamer). Klap methoden
  waar je niet aan werkt in (`inklappen`): de signatuur met `{ … }`, de regelnummers springen zoals in een editor,
  en de kopieerknop kopieert toch alles. Zes regels uitvoer plus veel code past niet: klap meer in.
- **Een fout tonen loont** (de foutmelding die ze zelf gaan zien), maar dan letterlijk zoals de compiler ze geeft.
- **Meerkeuzevraag**: de foute keuzes zijn de denkfouten die studenten echt maken; het antwoord legt kort uit
  waarom. Geen strikvragen, geen "alle bovenstaande".
- **Geen oplossing verklappen** van een oefening die de student nog moet maken; neem een eigen, gelijkaardig voorbeeld.
- Huisregels van het vak (naamgeving, stijl) zichtbaar toepassen: de clip is een voorbeeld.

## 5. Valkuilen

- **Seek-veilig**: de speler springt naar willekeurige tijden. In een `eigen` scène enkel `tl.fromTo`/`tl.set` met
  absolute tijden (vanaf `t0`), `immediateRender:false` op elke latere tween op hetzelfde element, geen inline
  `transform` op wat GSAP beweegt, geen toeval. Alles uit de gouden regels van hyperframes-kennisclip geldt.
- **`opacity` in CSS werkt niet** op iets dat GSAP animeert (GSAP zet ze inline). Kleur of rand gebruiken.
- **Geen netwerk**: fonts en prenten lokaal, en vermeld ze in `bestanden` zodat ze mee naar `speler/` gaan.
- **Tekens in code**: `bouw.mjs` kleurt eenvoudig voor talen met C-syntax. Andere taal: geef `sleutelwoorden` op.
- **Publiceren in een site** (Quarto, Hugo, ...): een statische map wordt vaak niet meegenomen of `index.html` staat
  in `.gitignore` als render-output. Zet de map als resource en maak een uitzondering in `.gitignore`.
- **Klassenamen in de speler altijd met `sp-`** (`sp-lang`, niet `lang`). Een algemene naam botst met stijlen die een
  browser of extensie in de pagina zet: in Brave stonden de labels van de knoppen zo op een hoopje links onderaan.
- **Terminal te klein**: passen code en uitvoer niet samen, dan krimpt de terminal. Zonder `overflow: hidden` op
  `.uitregels` (met `justify-content: flex-end`) schuiven de regels dan over de kopbalk "UITVOER" of "FOUT", in plaats
  van bovenaan weg te vallen. Een terminal met een fout mag niet krimpen (`.terminal.fout { flex-shrink: 0 }`, melding
  bovenaan), anders valt net het begin van de foutmelding weg. En tel bij het kiezen van de codegrootte een regel die
  afbreekt (een compilerfout van 90 tekens) als meerdere regels. Allebei gemeld door een student bij de kennisclips van
  H6; de startkit doet het nu goed. Wie een oude `motor.css` gekopieerd heeft: overnemen.

## Nakijken

Een schermafdruk per halte (Playwright, lokaal of vanaf `file://`):

```js
// haltes.mjs: node haltes.mjs file:///pad/naar/speler/index.html uitmap
import { chromium } from "playwright";
const [url, uit] = process.argv.slice(2);
const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1920, height: 1150 } });
await pg.goto(url);
const n = await pg.evaluate(() => window.__speler.stappen.length);
for (let k = 1; k <= n; k++) {
  await pg.goto(`${url}#stap${k}`); await pg.reload(); await pg.waitForTimeout(500);
  await pg.screenshot({ path: `${uit}/halte-${String(k).padStart(2, "0")}.png` });
}
await b.close();
```

Kijk na: tekst afgesneden of over elkaar, een pijl die niet op haar regel staat, de terminal die onderaan wegvalt,
de letter te klein. Doorloop daarna zelf: spelen tot de vraag, een fout antwoord, het juiste, kopiëren en de code
plakken en draaien, gsm-breedte (390 px).
