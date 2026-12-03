# Te doen

Ideeën voor nieuwe skills, voor collega's zonder IT-achtergrond.

## Algemeen

- De skills worden ook gebruikt door **leerkrachten uit het secundair**. Die werken met Smartschool,
  Teams of Classroom (geen Canvas), hebben vaak minder rechten op hun schoollaptop, en hun
  leerlingen zijn minderjarig. Noem in skills dus nooit één leerplatform, en verwerk dit eventueel
  in CLAUDE.md.
- **tekst-nalezen** eens uitproberen op een echte tekst (bv. een mail aan studenten) en het rapport
  bijsturen.

## Een cursuswebsite maken

De vraag die het vaakst komt: "Hoe heb je ziescherp.be gemaakt? Kan ik dat ook?" Het advies: alles
in markdown, van daaruit kan je naar eender waar; meestal Quarto met GitHub Pages.

**De belofte: van je cursusmateriaal naar een website.** "Van Word naar website" is de hoofdvraag,
maar ook ander materiaal moet werken. De skill heeft één kern (markdown naar site en pdf) en
verschillende ingangen. Welke opties de collega krijgt, hangt af van wat er binnenkomt:

| Bron | Opties |
|---|---|
| Word | Bijwerken in Word, Claude zet telkens opnieuw om (aanrader om te starten). Of één keer omzetten en daarna via Claude. |
| PowerPoint | De slides zoals ze zijn, elke slide een stukje van de pagina. Of Claude schrijft er lopende tekst bij; dat is nieuwe inhoud, dus de collega leest na (tekst-nalezen kan aansluiten). |
| Pdf | Eerst vragen naar het origineel (Word, PowerPoint) en dan die rij. Anders één keer omzetten, daarna via Claude. |
| Een map met van alles, of losse notities | Één keer omzetten tot één geheel, daarna via Claude. Hier is de skill het meest waard. |

- **Bijwerken: de keuze met voor- en nadelen.** De skill vraagt het als meerkeuze: in Word blijven
  (niets nieuws leren, maar een slordig document geeft een slordige site), via Claude (netter, er
  kan meer, maar je laat Word los), of nog niet weten (start in Word, later overstappen kan altijd).
  Omgekeerd kan niet: na aanpassingen via Claude klopt het Word-bestand niet meer. Dat zegt de skill
  op het moment van de overstap.
- **Met Word als bron** onthoudt Claude de rechtzettingen in een klein bestand naast de site ("deze
  vette regel is een titel"), zodat ze bij de volgende omzetting niet opnieuw moeten.
- **Een map met van alles: Claude ordent, de collega beslist.** Geen lijst tips die het werk
  teruglegt. Claude leest alles en toont een plan in gewone taal (hoofdstukken, volgorde, wat
  waarbij hoort, wat dubbel is). Daarbij de vragen die enkel de collega kan beantwoorden: welke van
  twee versies, mag dit verouderde stuk weg, vul je dit hoofdstuk zelf aan of schrijft Claude
  tekst die jij naleest, voor wie is de site. Pas na akkoord wordt er omgezet.
- **Tips vooraf gaan over aanleveren:** alles in één map, ook wat half af is; het origineel in
  plaats van een pdf; oude versies weg of duidelijk benoemd; links naar filmpjes in een tekstbestand.
- De eerste sessie is in alle gevallen dezelfde: één omzetting naar een website plus een pdf. Het
  verschil zit pas in de tweede sessie, dus een eerste versie van de skill kan klein blijven.

**Opbouw**

- De **bron** is een map met tekstbestanden (markdown) in Documenten. Dat is wat blijft.
- De **website** wordt daaruit gemaakt met Quarto. Er is één motor, ook voor een site van één pagina.
- Een **pdf** van dezelfde bron krijg je erbij (Quarto met Typst, zonder extra installatie).
- Een aanpassing later is een nieuwe vraag aan Claude: "pas hoofdstuk 3 aan", of met Word als bron
  "zet de nieuwe versie online". De skill heeft dus van in het begin een tweede modus nodig: een
  bestaande site bijwerken.

**Het interview beslist de vorm**

- een cursus met hoofdstukken: navigatie, zoeken, oefeningen met een oplossing die je openklikt,
  ingesloten video's (kennisclips passen daar mooi in);
- één pagina, voor een workshop, project of infoavond (zoals de webpagina van deze repo);
- en soms is het eerlijke antwoord "een mooie pdf".

**Online zetten: GitHub Pages, zonder git**

1. Eén keer, de gebruiker: een GitHub-account maken in de browser.
2. Eén keer, Claude: **GitHub Desktop** installeren (aangekondigd) en het project klaarzetten in
   `Documenten/<cursusnaam>`, met de site in `docs/`.
3. Eén keer, de gebruiker: in GitHub Desktop **Publish repository** (vinkje "privé" uit), en in de
   browser Settings → Pages → main /docs. Met schermafbeeldingen, zoals op de installatiepagina.
4. Bij elke aanpassing: Claude past aan en maakt de site opnieuw, de gebruiker klikt in GitHub Desktop
   op **Commit** en **Push**. Zo publiceert de gebruiker zelf (regel 8).

Geen GitHub Actions, geen aparte branch: dezelfde opbouw als deze repo.

**Wat niet**

- **Netlify**: valt weg, Tim kent het niet en kan het dus niet ondersteunen.
- **Canvas of een ander leerplatform als plaats voor de site**: bestaat niet in het secundair, toont
  een map met webpagina's slecht, en wie "zoals ziescherp.be" vraagt, wil een publieke site. Het
  leerplatform krijgt enkel een kleine rol: de skill legt uit hoe je de link en de pdf in Smartschool,
  Canvas of Teams zet.

**Wat de skill moet bewaken**

- Publiek is publiek: vooraf zeggen, en vragen naar figuren uit handboeken en ander materiaal zonder
  rechten, en naar namen en foto's van leerlingen.
- Toegankelijkheid: alt-teksten en contrast. Daar kan tekst-nalezen aansluiten.
- Bestaand materiaal omzetten uit Word, PowerPoint of pdf, met de figuren erbij: het meeste werk en
  de grootste winst.
- Een eigen domeinnaam (zoals ziescherp.be): kan, maar kost geld en vraagt instellingen bij de
  registrar. Voor later, nu enkel vermelden dat het kan.

**Nog te beslissen**

1. GitHub Desktop (de gebruiker klikt zelf op Push, de aanrader), of Claude laten publiceren na een
   expliciete ja (eenvoudiger, maar breekt regel 8)?
2. Opmaak: één nette vaste stijl, of kiezen uit een paar thema's met eigen kleuren, zoals bij
   tekening-maken?
3. Naam: `cursus-online`, `website-maken`, of iets anders?
4. Inspiratie: de handboekpdf-werkwijze van Zie Scherp Scherper (Quarto naar Typst-pdf, met
   checklist).

## Een cursus opzetten met AI

De werkwijze uit de workshop "Jij houdt het touw vast" als skill: een contextmap voor je vak, je
eigen regels vastleggen, en nalezen wat Claude maakt. Daarna een verbeterlijst bijhouden en er
eventueel een eigen skill van maken. Eerst beslissen hoe dit zich verhoudt tot de workshop zelf.
