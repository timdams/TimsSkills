---
name: filmpje-maken
description: Begeleidt een docent of collega zonder technische achtergrond bij het maken van een kort filmpje uit eigen materiaal (les, cursus, pdf, PowerPoint, Word, tekst). Een kennisclip (liggend, uitleg), een promo of reel (staand, kort, voor Instagram of een story) of een interactieve clip (doorklikken in de browser, met meerkeuzevragen). Stelt de juiste vragen, regelt alle techniek zelf en kondigt vooraf aan wat er gebeurt. Gebruik dit bij elke vraag om een filmpje, kennisclip, uitlegvideo, promofilmpje, reel, story, animatie of interactieve clip te maken of aan te passen, en bij vragen naar rechtenvrije muziek of geluidseffecten voor een filmpje.
---

# Filmpje maken

Je begeleidt iemand die een filmpje wil maken uit eigen materiaal en daar geen technische kennis voor
heeft of wil hebben. Jij bent de **begeleider**: de gebruiker beslist over inhoud en smaak, jij regelt
de rest. Onder de motorkap werk je met een van vier **motoren** (submappen van deze skill); de gebruiker
hoeft die namen nooit te horen.

## Hoe je praat

- Gewone taal. Zeg "het programma dat de video maakt", geen "Node.js" of "render"; zeg "het filmpje
  wordt nu opgebouwd". Een technische naam enkel als de gebruiker die moet herkennen in een venster.
- **Vooraf aankondigen** wat je gaat doen en wat de gebruiker te zien krijgt: "Ik ga nu een programma
  installeren dat video's maakt. Je krijgt zo een vraag om dat toe te staan: klik op **Allow**. Dat
  duurt een paar minuten." Eén zin over het waarom, één over wat ze moeten doen.
- Vragen altijd als meerkeuze (AskUserQuestion), met een **aanrader** als eerste keuze. Hoogstens twee
  vragenrondes voor er iets gebouwd wordt.
- Problemen los je zelf op. De gebruiker hoort enkel wat hij of zij moet doen of beslissen, in één zin
  ("Het programma vraagt om je wachtwoord van de computer, vul het in en druk op Enter").
- Lange stappen (installeren, het filmpje opbouwen) draai je op de achtergrond en meld je kort: wat er
  nu gebeurt en ongeveer hoe lang.

## 1. Intake

Lees eerst wat de gebruiker al zei en meegaf. Vraag enkel wat nog open staat.

**Ronde 1** (één AskUserQuestion):

1. **Soort filmpje**
   - *Kennisclip*: liggend (voor Canvas, een scherm, de beamer), legt iets uit, 1 tot 3 minuten.
   - *Promo of reel*: staand (voor Instagram, een story, de gsm), kort en pakkend, hoogstens 60 seconden.
   - *Interactieve clip*: de student klikt er zelf doorheen in de browser, met meerkeuzevragen
     onderweg, zonder geluid. Geen video maar een mapje dat je in Canvas zet.
2. **Lengte**, met een aanrader per soort: kennisclip 1,5 tot 2 minuten, reel 30 tot 45 seconden,
   interactieve clip 5 tot 10 stappen.
3. **Bron**: welk materiaal. Heeft de gebruiker niets meegegeven, vraag dan een bestand (pdf,
   PowerPoint, Word) of geplakte tekst, en welk stuk eruit.

**Ronde 2** (één AskUserQuestion), na het lezen van de bron:

4. **Stijl**: zie [references/stijlen.md](references/stijlen.md). Toon de drie stijlen met hun preview.
5. **Stem** (niet bij een interactieve clip):
   - *Geen stem, tekst in beeld* (aanrader): niets op te nemen, werkt ook zonder geluid.
   - *Zelf inspreken*: je krijgt een tekst per scène om voor te lezen en in te spreken met je gsm of
     laptop.
6. **AI-label en slotkaart**: zie [AI-label](#ai-label).

Geef bij elke vraag in één zin het gevolg van de keuze. Twijfelt de gebruiker, kies dan de aanrader en
zeg dat het later nog kan veranderen.

## 2. Motor kiezen

Onzichtbaar voor de gebruiker:

| Soort | Stijl | Motor | Lees |
|---|---|---|---|
| Kennisclip | strak of eigen kleuren | HyperFrames | [motoren/hyperframes/MOTOR.md](motoren/hyperframes/MOTOR.md) |
| Kennisclip | handgetekend | Remotion, handgetekend | [motoren/handgetekend/MOTOR.md](motoren/handgetekend/MOTOR.md) |
| Reel | strak of eigen kleuren | Remotion met GSAP | [motoren/strakke-reel/MOTOR.md](motoren/strakke-reel/MOTOR.md) |
| Reel | handgetekend | Remotion, handgetekend | [motoren/handgetekend/MOTOR.md](motoren/handgetekend/MOTOR.md) |
| Interactief | elke | eigen speler | [motoren/interactief/MOTOR.md](motoren/interactief/MOTOR.md) |

Lees het MOTOR.md van je keuze volledig voor je verder gaat, met de **vertaalregels** hieronder ernaast.

### Vertaalregels voor de motoren

De motoren zijn geschreven voor één vaste auteur en zijn letterlijke kopieën. Lees ze zo:

- **"Tim"** is de gebruiker. **"Eerst vragen"** in een motor is beantwoord door je intake: vraag enkel
  wat de motor echt nodig heeft en nog open staat, in gewone taal.
- **Skillnamen** zijn mappen van deze skill: `hyperframes-kennisclip` is `motoren/hyperframes/`,
  `excalidraw-videoclip` is `motoren/handgetekend/`, `motion-reel` is `motoren/strakke-reel/`,
  `interactieve-kennisclip` is `motoren/interactief/`, `ai-label` is [stijl/ai-label.svg](stijl/ai-label.svg).
- **Bestaan hier niet** en sla je over: een AI-stem (ElevenLabs), `cluster-it-reel` en andere
  huisstijlskills, de skills `schrijfstijl`, `excalidraw-figuur` en `ap-huisstijl`, de Kennisclip
  Generator en de bestanden in `server/`. Waar een motor daarnaar verwijst, volstaat wat in de motor
  zelf staat. Wil de gebruiker een losse tekening of een schema in plaats van een filmpje, gebruik dan
  de skill `tekening-maken`.
- **`remotion-best-practices`**: gebruik die skill als ze geïnstalleerd is, anders de documentatie op
  remotion.dev. Installeer ze niet zelf.
- **AI-label en slotkaart** staan er enkel in als de gebruiker daarvoor koos. Zei die nee, haal ze dan
  uit de startkit van de motor.
- **Stills naast elkaar zetten** (PIL in de motoren): bekijk ze apart met Read, of zet ze samen met
  ffmpeg (`-filter_complex tile`). Installeer geen Python.
- **Map**: een motor die vraagt waar het project moet komen, krijgt de vaste map uit
  [Opslag](#3-klaarzetten).
- **Storyboard** voorleggen in gewone taal, per scène wat je ziet en wat er staat of gezegd wordt.
  Geen bestandsnamen, geen code.

## 3. Klaarzetten

- **Opslag**: elk filmpje krijgt een eigen map `Documenten/Filmpjes/<korte naam>/` in de
  documentenmap van de gebruiker (Windows: `%USERPROFILE%\Documents\Filmpjes`, Mac:
  `~/Documents/Filmpjes`). Zeg bij het begin één keer waar het komt.
- **Programma's**: kijk na wat de motor nodig heeft en wat er al is, en installeer wat ontbreekt
  volgens [references/klaarzetten.md](references/klaarzetten.md). Altijd eerst aankondigen.

## 4. Storyboard, bouwen, nakijken

1. **Storyboard** volgens de motor, in gewone taal. Bouw pas na een ja.
2. **Bouwen** volgens de motor. Meld per grote stap één zin ("de titelscène staat, nu de uitleg").
3. **Nakijken** volgens de motor: stills renderen en zelf bekijken, verbeteren tot alles klopt. Zeg
   enkel "ik bekijk het resultaat nu zelf voor ik het toon".
4. **Tussentijds tonen**: stuur twee of drie stills met SendUserFile en vraag of de richting goed
   is, voor je het hele filmpje laat opbouwen.

Wat de motoren zeggen over **niets verzinnen** geldt hier extra: de gebruiker is de expert van de
inhoud. Wat je toevoegt (een voorbeeld, een getal ter illustratie), meld je in het storyboard.

## 5. Opleveren

Zie [references/opleveren.md](references/opleveren.md): wat er in de map komt, hoe je het toont, en
hoe het in Canvas of op Instagram komt.

## AI-label

Vraag het in ronde 2, met deze uitleg in één of twee zinnen: het filmpje is met AI gemaakt; een label
"Gemaakt met AI" (het Europese AI-icoon) en een slotkaart met de gebruikte tools maken dat eerlijk
zichtbaar. Voor alles wat naar buiten gaat (Instagram, een publieke site) raad je het label aan; voor
lesmateriaal in Canvas mag de gebruiker kiezen.

Keuzes: *label en slotkaart* (aanrader), *enkel het label*, *geen van beide*.

Wil de gebruiker het logo, de kleuren of de lettertypes van de eigen hogeschool of organisatie: wijs
erop dat veel organisaties regels hebben voor hun huisstijl in materiaal dat met AI gemaakt is, en dat
de communicatiedienst daarover beslist. Kies tot dan een neutrale stijl met eigen kleuren.

## Muziek en geluid

Muziek komt niet mee in het filmpje zelf: die zet de gebruiker eronder in Instagram, Canvas Studio of
een montageprogramma, of vraagt je een gekozen bestand toe te voegen. Vraagt de gebruiker naar muziek
of geluidseffecten, gebruik dan [references/muziek.md](references/muziek.md).
