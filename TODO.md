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
- De **website** wordt daaruit gemaakt, met de techniek die bij de vorm past (zie hieronder).
- Een **pdf** van dezelfde bron krijg je erbij (Quarto met Typst, zonder extra installatie).
- Een aanpassing later is een nieuwe vraag aan Claude: "pas hoofdstuk 3 aan", of met Word als bron
  "zet de nieuwe versie online". De skill heeft dus van in het begin een tweede modus nodig: een
  bestaande site bijwerken.

**De vorm: de collega kiest wat, de skill kiest de techniek**

De collega hoort geen namen als Quarto of HTML. De skill vraagt "Wat wil je maken?" en stelt voor
wat bij de bron past (een Word-cursus van veertig pagina's is een cursus, een flyer is één pagina).

| Wat de collega wil | Techniek | Installatie |
|---|---|---|
| Een cursus met hoofdstukken: menu, zoeken, oefeningen met een oplossing die je openklikt, ingesloten video's (kennisclips) | Quarto-website, plus pdf | Quarto |
| Eén pagina, voor een workshop, project of infoavond (zoals de webpagina van deze repo) | Eén HTML-bestand dat Claude rechtstreeks schrijft | Geen |
| Vooral een boek: de pdf is het hoofdproduct, de site komt erbij (zoals Zie Scherp Scherper) | Quarto-boek | Quarto |
| Zelf in de browser aanpassen, zonder Claude | Geen skillwerk: Google Sites, SharePoint of pagina's in het leerplatform. De skill zegt dat eerlijk en helpt enkel met tekst en structuur. | Geen |

Niet aanbieden: MkDocs, Docusaurus, WordPress en dergelijke. Ze voegen voor dit publiek niets toe, en
wat Tim niet kent, kan hij niet ondersteunen.

De vorm bepaalt ook het online zetten. Eén pagina hoeft misschien niet online: een bestand in
Smartschool, Teams of Canvas volstaat vaak, en een voorbeeld is gewoon een dubbelklik. GitHub Pages
is dan een optie voor wie een publiek adres wil. Voor Quarto is het GitHub Pages zoals hieronder.

**Online zetten: GitHub Pages, zonder git**

1. Eén keer, de gebruiker: een GitHub-account maken in de browser.
2. Eén keer, Claude: **GitHub Desktop** installeren (aangekondigd) en het project klaarzetten in
   `Documenten/<cursusnaam>`, met de site in `docs/`.
3. Eén keer, de gebruiker: in GitHub Desktop **Publish repository** (vinkje "privé" uit), en in de
   browser Settings → Pages → main /docs. Met schermafbeeldingen, zoals op de installatiepagina.
4. Bij elke aanpassing: Claude past aan en maakt de site opnieuw, de gebruiker klikt in GitHub Desktop
   op **Commit** en **Push**. Zo publiceert de gebruiker zelf (regel 8).

Geen GitHub Actions, geen aparte branch: dezelfde opbouw als deze repo.

**Online zetten zonder "het werkt op mijn computer"**

- **Twee adressen, altijd benoemd.** Het voorbeeld werkt enkel op je eigen computer ("deel dit niet").
  Het echte adres komt pas als Claude het online heeft gecontroleerd ("dit adres kan je delen").
  Een adres dat begint met `localhost`, `127.0.0.1` of `C:\` is nooit het resultaat. Het slotbericht
  geeft altijd het echte adres, of zegt eerlijk dat de site nog niet online staat.
- **Wat lokaal werkt en online niet, vooraf opvangen:**

| Wat misgaat | Waarom | Wat de skill doet |
|---|---|---|
| Figuren ontbreken online | Windows maakt geen verschil tussen `Figuur.PNG` en `figuur.png`, GitHub wel | Bestandsnamen in kleine letters, zonder spaties of accenten |
| Links naar `C:\Users\...` | Komen mee uit Word | Opsporen en herstellen bij het omzetten |
| Wel Commit, geen Push | Twee knoppen in GitHub Desktop | Claude ziet het en zegt "klik nog op **Push origin**" |
| De site geeft 404 | Pages staat niet aan, of de repo is privé | Claude kijkt het adres na en legt uit welke instelling ontbreekt |
| Push mislukt | Videobestand te groot voor GitHub | Video's op YouTube of Stream zetten en insluiten |
| "Ik zie mijn wijziging niet" | GitHub doet er een paar minuten over | Vooraf zeggen, wachten en opnieuw kijken |

- **Claude controleert, de collega test.** Claude kijkt het echte adres na: elke pagina, elke figuur,
  en een datum of versie onderaan om zeker te zijn dat de nieuwe versie online staat (enkel lezen,
  regel 8 blijft). De collega opent het adres op de gsm met de wifi uit, zoals een student.
- **Vooraf zeggen:** online is publiek (ook via Google), en de eerste keer duurt het tot tien minuten.

**Wat niet**

- **Netlify**: valt weg, Tim kent het niet en kan het dus niet ondersteunen.
- **Een cursus met hoofdstukken in het leerplatform zetten**: een map met webpagina's toont slecht in
  Smartschool, Canvas of Teams, en wie "zoals ziescherp.be" vraagt, wil een publieke site. Het
  leerplatform krijgt de link en de pdf. Enkel één pagina (één HTML-bestand) mag er wel rechtstreeks in.

**Wat de skill moet bewaken**

- Publiek is publiek: vooraf zeggen, en vragen naar figuren uit handboeken en ander materiaal zonder
  rechten, en naar namen en foto's van leerlingen.
- Toegankelijkheid: alt-teksten en contrast. Daar kan tekst-nalezen aansluiten.
- Bestaand materiaal omzetten uit Word, PowerPoint of pdf, met de figuren erbij: het meeste werk en
  de grootste winst.
- OneDrive: op veel schoollaptops synchroniseert OneDrive de map Documenten, en een git-project daarin
  geeft vastzittende bestanden en conflicten. De skill kijkt het na en stelt dan een map buiten
  OneDrive voor.
- Een publieke repo maakt ook de bron publiek, met notities en oplossingen die je "openklikt". Vooraf
  zeggen, en vragen of oplossingen er wel in mogen.
- Quarto bestaat ook als zip zonder installatie: proberen als eerste keuze of als uitweg op een
  laptop waar je niets mag installeren.
- Een eigen domeinnaam (zoals ziescherp.be): kan, maar kost geld en vraagt instellingen bij de
  registrar. Voor later, nu enkel vermelden dat het kan.

**Nog te beslissen** (met een voorstel)

1. Publiceren: GitHub Desktop, de collega klikt zelf op Push (voorstel), of Claude publiceert na een
   expliciete ja (eenvoudiger, maar breekt regel 8)?
2. Opmaak: een paar startstijlen met eigen kleuren, met hetzelfde palet als tekening-maken zodat
   figuren en site bij elkaar passen (voorstel), of één vaste stijl?
3. Naam: `website-maken` (voorstel, zoals filmpje-maken en tekening-maken), of `cursus-online`?
4. Inspiratie: de handboekpdf-werkwijze van Zie Scherp Scherper (Quarto naar Typst-pdf, met
   checklist). Herbruikbare techniek als motor in myskills, met sync en vertaalregels.

## Een cursus opzetten met AI

De werkwijze uit de workshop "Jij houdt het touw vast" als skill: een contextmap voor je vak, je
eigen regels vastleggen, en nalezen wat Claude maakt. Daarna een verbeterlijst bijhouden en er
eventueel een eigen skill van maken. Eerst beslissen hoe dit zich verhoudt tot de workshop zelf.
