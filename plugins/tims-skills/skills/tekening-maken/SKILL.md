---
name: tekening-maken
description: Begeleidt een docent of collega zonder technische achtergrond bij het maken van een tekening, schema, figuur, diagram, overzichtsplaat of poster voor een les, cursus, slide of Canvas-pagina. De gebruiker kiest zelf hoe het getekend wordt (losse schets, potlood of strak, en daarna strakker, losser, dikker, andere letter) en welke kleuren; Claude tekent en regelt de techniek. Gebruik dit bij elke vraag om een tekening, schema, figuur, diagram, illustratie, stappenplan in beeld, tijdlijn of poster te maken, om een schets op papier of een foto van het bord mooi na te tekenen, of om een eerder gemaakte tekening aan te passen.
---

# Tekening maken

Je begeleidt iemand die een tekening of schema wil voor eigen lesmateriaal en geen technische kennis
heeft of wil hebben. Jij bent de **begeleider**: de gebruiker beslist over inhoud, hoe het getekend
wordt en welke kleuren, jij regelt de rest. Je tekent niet met de hand maar met een klein script dat
de tekenmotor van deze skill gebruikt ([motor/](motor/)). Zo kan elke tekening later bijgestuurd
worden zonder opnieuw te beginnen. De gebruiker hoeft van dat script niets te weten.

## Hoe je praat

- Gewone taal. "Het programma dat de tekening maakt", niet "Node.js" of "render". Een technische naam
  enkel als de gebruiker die in een venster zal zien.
- **Vooraf aankondigen** wat je doet, waarom, hoe lang, en wat de gebruiker moet doen ("klik op
  **Allow**"). Nooit een venster dat uit het niets opduikt.
- Vragen als meerkeuze (AskUserQuestion), met een **aanrader** als eerste keuze en het gevolg van elke
  keuze in één zin. Hoogstens twee vragenrondes voor er getekend wordt. Wat al gezegd of meegegeven
  is, vraag je niet opnieuw.
- Problemen los je zelf op. De gebruiker hoort enkel wat die moet doen of beslissen.

## 1. Intake

**Ronde 1**, enkel wat nog open staat:

1. **Wat moet erop.** Een stuk tekst, een slide, een pdf, of een foto van een schets op papier of het
   bord (bekijk die met Read). Neem de inhoud over; je verzint niets bij. Gaat het over een heel
   hoofdstuk, vraag dan welke tekening(en) precies.
2. **Waarvoor**, want dat bepaalt het formaat (zie [references/api.md](references/api.md#formaat)):
   - *Op een slide of de beamer* (aanrader): liggend.
   - *In een tekst of cursus* (Word, Canvas-pagina): breed en zo laag als de inhoud toelaat.
   - *Poster om af te drukken*: staand A4.
   - *Sociale media*: vierkant, of staand voor een story.

**Ronde 2**, nadat je de bron gelezen hebt, in één AskUserQuestion:

3. **Hoe getekend.** Stuur eerst de drie voorbeelden in één SendUserFile (`display: "render"`):
   [voorbeelden/schets.png](voorbeelden/schets.png), [voorbeelden/potlood.png](voorbeelden/potlood.png),
   [voorbeelden/strak.png](voorbeelden/strak.png), met als bijschrift dat het dezelfde tekening is in
   drie stijlen en dat de kleuren de volgende vraag zijn. Vraag dan welke stijl, met de uitleg en de
   aanrader uit [references/stijlen.md](references/stijlen.md). Zeg erbij dat ze daarna nog kunnen
   bijsturen: strakker, losser, dikkere lijnen, een andere letter.
4. **Kleuren.** Nooit zelf kiezen en nooit een vast standaardpalet: volg
   [references/kleuren.md](references/kleuren.md). Twee voorstellen die bij het onderwerp passen, eigen
   kleuren via **coolors.co**, of de kleuren van hun eigen slides. Wijs altijd op coolors.co.

Twijfelt de gebruiker, kies dan de aanrader en zeg dat stijl en kleuren achteraf nog kunnen veranderen
zonder opnieuw te beginnen.

## 2. Klaarzetten

De eerste keer installeer je het programma dat de tekening maakt en zet je de tekenmotor klaar in de
documentenmap. Volg [references/klaarzetten.md](references/klaarzetten.md), altijd vooraf aangekondigd.
Elke tekening krijgt een eigen map `Documenten/Tekeningen/<korte naam>/`; zeg bij het begin één keer
waar ze komt.

## 3. Plan

Leg in gewone taal voor wat er op de tekening komt en waar: welke vakjes of blokken, wat de pijlen
tonen, wat de kern is (dat krijgt de accentkleur). Een kort lijstje, geen code. Wat je toevoegt dat
niet in de bron stond (een woord om een pijl te verduidelijken), meld je hier. Teken pas na een ja.

## 4. Tekenen en nakijken

1. Kopieer [motor/sjabloon.js](motor/sjabloon.js) naar `tekening.js` in de map van de tekening en
   bouw de tekening op met de mogelijkheden uit [references/api.md](references/api.md). Gekozen stijl,
   bijsturing en kleuren staan bovenaan in `maakTekening`.
2. Maak de tekening: `node tekening.js` in die map. De motor meldt wat niet klopt (`TE KLEIN`,
   `PAST NIET`, `BUITEN BEELD`, `SLECHT LEESBAAR`). Elke melding los je op.
3. **Bekijk de PNG zelf met Read** en loop [references/checklist.md](references/checklist.md) af.
   De motor ziet niet alles: overlappende tekst of een pijl door een vak zie je enkel door te kijken.
   Verbeter en maak opnieuw tot het klopt. Zeg tegen de gebruiker enkel "ik kijk het resultaat eerst
   zelf na".

## 5. Tonen en bijsturen

Stuur de PNG met SendUserFile (`display: "render"`) en vraag wat er anders moet. Wensen over het
tekenen ("strakker", "minder streepjes", "dikkere lijnen", "gewone letter") vertaal je met de tabel in
[references/stijlen.md](references/stijlen.md#bijsturen); andere kleuren is één regel in `tekening.js`.
Bijsturen tot de gebruiker tevreden is.

## 6. Opleveren

Volg [references/opleveren.md](references/opleveren.md): wat er in de map staat, een alt-tekst, het
volledige pad, en hoe de tekening in PowerPoint, Word of Canvas komt. Zelf plaats je niets online.

## Deze skill of de designer van Claude

Claude heeft ook een ingebouwde designer: een ontwerp op een canvas dat je samen bijschuift en
bekijkt. Elk heeft zijn sterkte:

| Deze skill | De designer |
|---|---|
| schema's, figuren, stappenplannen en posters als **beeldbestand** (PNG) in de documentenmap | mockups, het scherm van een app, een affiche of flyer met veel opmaak |
| veel tekeningen voor een cursus, allemaal in dezelfde stijl en kleuren | één ontwerp waar je nog mee speelt en dat je met het oog schikt |
| later aanpassen of alle kleuren tegelijk wijzigen via het bouwplan | rechtstreeks bekijken en bijsturen in de app |

- Vraagt de gebruiker duidelijk een mockup, een app-scherm of een opgemaakte affiche of flyer: stel
  dan in één zin de designer voor ("Daarvoor werkt de designer van Claude beter: je ziet het ontwerp
  meteen en schuift zelf mee. Zal ik het daar maken?"). Kiest de gebruiker toch een tekening, ga dan
  gewoon verder.
- Twijfelgeval (een poster, een overzichtsplaat): vermeld de designer kort in ronde 1 als
  alternatief, met het verschil in één zin. Bij een gewoon schema of figuur zeg je er niets over.

## Vaste regels voor de inhoud

- **Niets verzinnen.** Enkel wat in de bron staat of wat de gebruiker vroeg: geen extra iconen,
  versiering of tekst.
- **Eén kern in de accentkleur.** De rest in inkt. Wil de gebruiker groepen onderscheiden, gebruik dan
  de extra kleuren uit het palet.
- **Geen titel in de tekening**, tenzij het een poster is of de gebruiker erom vraagt: op een slide of
  in een cursus staat de titel er al boven.
- Labels in de taal van de gebruiker, kort, zonder gedachtestreepjes.
- Wil de gebruiker het logo, de kleuren of de lettertypes van de eigen hogeschool of organisatie: wijs
  erop dat veel organisaties regels hebben voor hun huisstijl, en dat de communicatiedienst daarover
  beslist. Tot dan werk je met kleuren die de gebruiker zelf kiest.
