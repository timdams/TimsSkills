# TimsSkills

Skills voor Claude die ik deel met collega's. Ze zijn gemaakt voor wie geen IT-achtergrond heeft: jij
zegt wat je wil maken, Claude stelt een paar vragen en regelt de rest. Moet er iets geïnstalleerd
worden, dan zegt Claude vooraf wat er gebeurt en waar je moet klikken.

*Tim Dams, lector AP Hogeschool Antwerpen*

**Liever een overzichtelijke pagina?** Kijk op [timdams.github.io/TimsSkills](https://timdams.github.io/TimsSkills/).

## Wat zit erin

### Filmpje maken

Maak van je eigen lesmateriaal een kort filmpje. Een hoofdstuk uit je cursus, een paar slides, een pdf
of gewoon een stuk tekst volstaat.

- **Kennisclip**: liggend, 1 tot 3 minuten, legt één onderwerp uit. Voor Canvas of de beamer.
- **Promo of reel**: staand, hoogstens een minuut, voor Instagram of een story.
- **Interactieve clip**: je studenten klikken er zelf doorheen in de browser, met meerkeuzevragen
  onderweg. Zonder geluid, en je zet hem gewoon in Canvas.

Je kiest een stijl (strak, handgetekend of in je eigen kleuren), en of je de tekst zelf inspreekt of
hem in beeld zet. Claude toont eerst een storyboard en een paar beelden voor het hele filmpje gemaakt
wordt. Wil je muziek of geluidseffecten, dan krijg je bronnen waar dat rechtenvrij kan.

Zo begin je, bijvoorbeeld:

> Maak een kennisclip van twee minuten over hoofdstuk 3 uit deze cursus. *(en sleep de pdf erbij)*

> Ik wil een reel voor Instagram over onze opendeurdag, met deze drie weetjes: ...

## Installeren

Je hebt nodig:

- de **Claude-desktop-app** (Windows of Mac) met een betalend abonnement;
- een beetje geduld de eerste keer: Claude installeert dan een paar gratis programma's om filmpjes te
  maken. Dat gebeurt één keer.

Stappen:

1. Open de Claude-app en klik bovenaan op het icoontje **Code** (met je muis erop verschijnt het woord
   "Code"):

   ![Het icoontje Code](docs/img/knop-code.png)
2. Kies een map om in te werken, bijvoorbeeld je map Documenten.
3. Typ in het chatvenster en druk op Enter:

   ```
   /plugin marketplace add timdams/TimsSkills
   ```

4. Daarna:

   ```
   /plugin install tims-skills@timsskills
   ```

5. Sluit de Claude-app af en open ze opnieuw.

Klaar. Vraag nu gewoon "maak een filmpje van ..." en Claude neemt het over.

**Updates** binnenhalen: typ `/plugin marketplace update timsskills`, en open de app daarna opnieuw.

## Goed om te weten

- Je filmpjes komen in de map **Documenten/Filmpjes**, elk in een eigen mapje.
- Claude vraagt af en toe toestemming om iets op je computer te doen. Dat is normaal: lees de korte
  uitleg die Claude erbij geeft en klik op **Allow**.
- Werk je op een laptop van je werk waarop je niets mag installeren, dan probeert Claude het zonder
  installatie. Lukt dat niet, dan krijg je de namen van de programma's om aan je IT-dienst te vragen.
- De filmpjes zijn met AI gemaakt. Claude vraagt of er een label "Gemaakt met AI" op moet; voor alles
  wat publiek gaat, raad ik dat aan. Wil je het logo of de huisstijl van je hogeschool gebruiken,
  vraag het dan eerst aan je communicatiedienst.
- Wat Claude maakt, blijft op je eigen computer. Online zetten doe je zelf.

## Vragen of ideeën

Loopt er iets mis, of heb je een idee voor een nieuwe skill? Laat het me weten, of open een
[issue](https://github.com/timdams/TimsSkills/issues).

## Licentie

MIT, zie [LICENSE](LICENSE).
