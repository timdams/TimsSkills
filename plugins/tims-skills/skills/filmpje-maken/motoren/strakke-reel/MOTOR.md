---
name: motion-reel
description: Motor voor strakke Instagram-reels (staand 1080x1920, hoogstens 60 s) met Remotion, GSAP (SplitText, DrawSVG, MotionPath, MorphSVG), Lottie en Three.js, zonder eigen huisstijl. Werkwijze, startkit, het verplichte AI-label en de slotkaart met tools. Gebruik dit bij elke vraag om een strakke of moderne reel te maken of aan te passen, om GSAP, Lottie of Three.js in Remotion te gebruiken, of als een huisstijlskill (zoals cluster-it-reel) ernaar verwijst. Voor de hand-drawn stijl: excalidraw-videoclip.
---

# Motion-reel (motor)

Een reel wordt geprogrammeerd, niet gemonteerd: elke scène is React-code die Remotion frame per frame
rendert, met een GSAP-tijdlijn die per frame op de juiste tijd gezet wordt. Deze skill is de motor en
de werkwijze. De look komt uit `src/stijl/`: neutraal in de startkit, of die van een huisstijlskill.

**Huisstijlskills** bouwen hierop. Hoort de reel bij cluster IT (de IT-opleidingen van Tim), volg dan
ook `cluster-it-reel`: die vervangt `src/stijl/` en geeft de regels voor de look. De stappen hieronder
blijven gelden.

## Altijd

- **AI-label** `<AiLabel />` (uit `motor/slot.tsx`) als laatste element van de reel: van frame 0 tot het
  einde in beeld, zonder animatie, links net boven de zone van Instagram. Tekst "Gemaakt met AI".
- **Slotkaart** als laatste scène: "Gemaakt met" en `TOOLS` uit `tijdlijn.ts`. Enkel wat echt gebruikt is:
  het AI-model van deze sessie met zijn naam (bv. "Claude Code (Claude Opus 5.5)"), een AI-stem of
  beeldmodel als die erin zitten, en de bibliotheken die in beeld iets doen. Hoogstens 6 regels.
- **Hoogstens 60 s**, de slotkaart inbegrepen: een story knipt daar.
- **Niets verzinnen.** Zinnen in beeld komen uit de bron, hoogstens ingekort of verdeeld. Wat je toevoegt
  (een getal ter illustratie, een vergelijking) staat als "ter illustratie" in beeld en krijgt een comment
  `// Toegevoegd, niet uit de bron: ...`; noem het in je eindbericht.

## 1. Eerst vragen

In één AskUserQuestion, bij elke nieuwe reel:

1. **Bron**: welk bestand, welke tekst of welk weetje.
2. **Stem**: geen (de zinnen in beeld dragen alles), zelf ingesproken, of een AI-stem (ElevenLabs,
   betaald: vraag toestemming; sleutel enkel in `ELEVENLABS_API_KEY`).
3. **Bijschrift**: geen, of een tekst voor de Instagram-post in `bijschrift.md`.

Laat weg wat al gezegd is. Geen onderwerp? Stel er twee of drie voor met een aanrader.

Wat je met de antwoorden doet (script om in te spreken, ElevenLabs, timing uit de audio, ondertitels,
bijschrift), staat in de sectie "Stem, ondertitels en bijschrift" van `excalidraw-videoclip`: dat geldt
hier net zo. Lees `FASE` daar als de `FASE` van `tijdlijn.ts`, en schrijf het bijschrift volgens de skill
`schrijfstijl`.

## 2. Het project

- Zoek een bestaand project: een `remotion.config.ts` met `src/motor/` ernaast. Gebruik dat en kijk in
  `src/reels/` wat er al is.
- Geen project: zet er een op volgens [references/opzet.md](references/opzet.md). Vraag eerst waar.

## 3. Storyboard

Kort in de chat, en bouw pas na een ja (tenzij Tim al "bouw maar" zei):

- per scène de tijd, wat er te zien is, welke zin uit de bron erbij hoort, en welk beeld het draagt;
- wat toegevoegd is;
- de slotkaart met de tools.

Opbouw: een **haak** die op frame 0 al alles zegt (ook het coverbeeld), dan de uitleg in scènes van één
zin en één beeld, dan de slotkaart. Kies per scène het beeld dat het verhaal draagt: een lijntekening die
zich tekent, iets dat langs een pad reist, een vorm die in een andere overgaat, een groot getal, een
Lottie-icoon, een 3D-scène. Lees [references/timing.md](references/timing.md) voor de leestijden.

## 4. Bouwen

- Kopieer `src/reels/voorbeeld/` naar `src/reels/<naam>/`. `tijdlijn.ts` houdt `FASE` (begin van elke
  scène in seconden), de zinnen en `TOOLS`. Registreer de compositie in `src/Root.tsx`.
- Eén component per scène in een `<Sequence>`, elk met een eigen `useGsap`-tijdlijn. Tijden in die
  tijdlijn tellen vanaf het begin van de scène.
- Lees de referentie van wat je gebruikt:
  - GSAP in Remotion, met de plugins: [references/gsap.md](references/gsap.md)
  - Lottie: [references/lottie.md](references/lottie.md)
  - Three.js: [references/three.md](references/three.md)
- Lees [references/valkuilen.md](references/valkuilen.md) voor je de eerste scène schrijft.
- Kleuren, fonts en easings enkel uit `src/stijl/thema.ts`. Komt iets in een tweede reel terug, verhuis
  het naar `src/stijl/` (look) of `src/motor/` (techniek).
- Voor de Remotion-API zelf (Sequence, audio, captions): skill `remotion-best-practices`.

## 5. Nakijken

Remotion geeft geen foutmelding bij een lelijk beeld; kijken is de enige controle.

1. `npx tsc --noEmit`.
2. Stills op schaal 0.4: frame 0, het midden van elke scène, elk moment waarop iets binnenkomt of
   omslaat, en de slotkaart:
   `npx remotion still <id> out/<naam>-<f>.png --frame=<f> --scale=0.4 --log=error`.
   Zet ze naast elkaar in één beeld (PIL) en bekijk dat met de Read tool.
3. Loop [references/checklist.md](references/checklist.md) af tot alles afgevinkt is; verbeter en
   render die frames opnieuw.
4. Dan de hele reel, op de achtergrond: `npx remotion render <id> out/<naam>.mp4 --log=error`. Duur
   nakijken met `npx remotion ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1 out/<naam>.mp4`.

## 6. Opleveren

- Coverbeeld: `npx remotion still <id> out/<naam>-cover.png --frame=0`.
- In je eindbericht: pad, duur, de scènes als genummerde lijst, wat uit de bron komt en wat toegevoegd
  is, de tools op de slotkaart, en de tekst van het bijschrift om te kopiëren.
- Waar de reel terechtkomt, beslist Tim. `out/` en `node_modules/` in `.gitignore`; commit enkel op vraag.
