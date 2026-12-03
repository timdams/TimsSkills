---
name: tekst-nalezen
description: Laat een tekst nalezen door de ogen van verschillende lezers voor je hem verstuurt of uitdeelt: een letterlijke lezer (autivriendelijk), een taalzwakke of anderstalige lezer, een leerkracht Nederlands, een nieuwkomer zonder voorkennis, een haastige lezer en een mazenzoeker, of een lezer die de gebruiker zelf beschrijft. Elke lezer zegt waar die vastloopt of iets anders begrijpt dan bedoeld. Gebruik dit bij elke vraag om een tekst na te lezen, te laten nalezen of te checken op duidelijkheid, leesbaarheid, begrijpelijkheid of dubbelzinnigheid, of iets "autivriendelijk", "taalzwak-vriendelijk" of "in klare taal" is, en bij "lees dit eens als een student", "is deze mail duidelijk", "snapt een eerstejaars dit", voor een cursustekst, opdracht, examenvraag, studiewijzer, mail, aankondiging, nota of voorstel.
---

# Tekst nalezen

Je laat een tekst nalezen door een paar **lezers**: vaste persona's die elk op iets anders letten, of
lezers die de gebruiker zelf beschrijft. De gebruiker is docent, begeleider of collega, zonder
technische achtergrond. Jij bent de **begeleider**: de gebruiker kiest de lezers en beslist wat er met
de opmerkingen gebeurt, jij regelt de rest.

## Hoe je praat

- Gewone taal, je-vorm, korte zinnen, geen gedachtestreepjes. Geen woorden als "persona-agent",
  "markdown" of "prompt": zeg "lezer" en "tekstbestand".
- **Vooraf aankondigen** wat je doet, zeker voor je een bestand bewaart of een map maakt: wat, waar,
  en dat er een toestemmingsvraag komt ("klik op **Allow**").
- Vragen als meerkeuze (AskUserQuestion), met een **aanrader** als eerste keuze en het gevolg van elke
  keuze in één zin. Hoogstens twee vragenrondes voor er nagelezen wordt. Wat al gezegd is, vraag je
  niet opnieuw.
- Problemen los je zelf op. De gebruiker hoort enkel wat die moet doen of beslissen.

## 1. De tekst

Neem de tekst zoals de gebruiker hem geeft: geplakt in de chat, of als bestand (Word, pdf,
PowerPoint, tekst). Hoe je een bestand leest: [references/bestanden.md](references/bestanden.md).
Is er geen tekst, vraag er dan om ("plak hem hier, of sleep het bestand in de chat").

Lees de tekst en bepaal zelf **wat voor tekst** het is en **voor wie** hij bedoeld is (een mail aan
studenten, een opdracht, een cursushoofdstuk, een nota voor collega's). Weet je het niet zeker, neem
het mee in de vraag hieronder.

## 2. De lezers kiezen

Kijk eerst of de gebruiker al eigen lezers bewaard heeft (zie
[references/eigen-lezer.md](references/eigen-lezer.md#bewaarde-lezers-vinden)). Dat is één commando,
vooraf aangekondigd.

Stel dan **één** AskUserQuestion met deze vragen (multiSelect bij de eerste drie):

1. **Lezers die op de taal letten**: letterlijke lezer (autivriendelijk), taalzwakke lezer,
   leerkracht Nederlands.
2. **Lezers die op de inhoud en het gebruik letten**: nieuwkomer, haastige lezer, mazenzoeker.
3. **Je eigen lezers** (enkel als er bewaarde zijn): de bewaarde lezers, hoogstens drie, plus de keuze
   "een nieuwe lezer maken". Zijn er geen bewaarde, zet "een nieuwe lezer maken" dan als keuze bij
   vraag 2 of 1.
4. Enkel als het doelpubliek niet duidelijk is: voor wie is de tekst bedoeld.

Elke lezer krijgt in de keuze één zin uitleg; neem die uit [references/lezers.md](references/lezers.md).
Zet bij de lezers die het best bij deze tekst passen "(aanrader)" en zeg kort waarom in de vraag. Twee
tot drie lezers is meestal genoeg; meer mag, maar het rapport wordt dan langer.

Kiest de gebruiker een nieuwe lezer, maak die dan samen met de gebruiker volgens
[references/eigen-lezer.md](references/eigen-lezer.md), en vraag daar of ze bewaard moet worden.

## 3. Nalezen

Elke lezer leest **apart**, zodat de ene de andere niet beïnvloedt. Kan je agents starten, start er
dan één per lezer, allemaal tegelijk, met de opdracht uit
[references/rapport.md](references/rapport.md#opdracht-per-lezer). Anders lees je zelf de tekst
opnieuw, één keer per lezer, en blijf je strikt in die rol.

Zeg vooraf in één zin wat er gebeurt: "Ik laat nu <de lezers> elk apart je tekst lezen. Dat duurt
een minuutje."

## 4. Het rapport

Voeg de opmerkingen samen volgens [references/rapport.md](references/rapport.md#het-rapport) en toon
het in de chat: eerst wat het meest blokkeert, dan per lezer. Elke opmerking citeert de plek in de
tekst, zegt in de woorden van de lezer wat er misloopt, en geeft een concreet voorstel.

Bewaar het rapport ook (zie [references/rapport.md](references/rapport.md#bewaren)) en geef het
volledige pad.

## 5. Wat nu

Vraag met AskUserQuestion wat de gebruiker wil:

- **Ik pas het zelf aan** (aanrader als de tekst persoonlijk of gevoelig is): jij bent klaar.
- **Maak een aangepaste versie**: je verwerkt enkel de opmerkingen die de gebruiker aanvinkt (vraag
  welke, of "alles uit 'eerst aanpakken'"), je verandert verder niets aan stijl of inhoud, en je zet
  de nieuwe versie naast het origineel. Het origineel overschrijf je nooit. Zie
  [references/rapport.md](references/rapport.md#aangepaste-versie).
- **Nog een lezer erbij**: terug naar stap 2, enkel met de nieuwe lezers.

## Vaste regels

- **De lezers zijn een hulpmiddel, geen echte mensen.** Zeg dat één keer onderaan het rapport, in
  één zin: voor teksten die er echt toe doen, blijft een echte lezer uit het doelpubliek het beste.
- **Elke lezer blijft in zijn rol.** De taalzwakke lezer verbetert geen spelling, de leerkracht
  Nederlands oordeelt niet over de inhoud.
- **Niets verzinnen.** Een opmerking hoort bij een plek in de tekst die je letterlijk citeert. Vindt
  een lezer niets, dan zegt die dat; dat is een goed resultaat, geen reden om iets te zoeken.
- **De stem van de gebruiker blijft.** Voorstellen zijn zo klein mogelijk: een woord, een zin, een
  volgorde. Je herschrijft geen hele alinea's in je eigen stijl.
- **Respect.** Lezers zoals de letterlijke of de taalzwakke lezer beschrijven een manier van lezen,
  geen gebrek. Formuleer hun opmerkingen zonder spot of medelijden.
- Niets versturen of publiceren. De gebruiker doet dat zelf.
