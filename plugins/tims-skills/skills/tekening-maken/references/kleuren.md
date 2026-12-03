# Kleuren

De gebruiker kiest de kleuren. Er is **geen standaardpalet**: de motor stopt als er geen kleuren
meegegeven zijn. Kies dus nooit zelf stilzwijgend een kleur, ook niet "voorlopig".

## Wat een kleur doet in de tekening

| Rol | Wat | Hoe het eruitziet |
|---|---|---|
| `inkt` | lijnen en tekst | moet donker zijn op lichte achtergrond (of licht op een donkere) |
| `accent` | het ene ding waar de tekening over gaat | de pijl die de kern toont, het vak dat het resultaat is |
| `extra` | groepen die je moet kunnen onderscheiden (hoogstens drie) | bv. drie soorten cellen, twee partijen in een gesprek |
| `papier` | de achtergrond | wit (standaard), `transparant` voor een dia met eigen achtergrond, of een eigen kleur |

De motor maakt zelf de lichte tinten voor vlakken en een donkerdere versie voor tekst in een lichte
kleur (geel wordt bijvoorbeeld okerbruin als tekst). Zeg dat tegen de gebruiker als ze een lichte kleur
kiezen, dan schrikken ze niet.

## De vraag

Eén vraag in ronde 2, met vier keuzes:

1. en 2. **Twee voorstellen** uit de lijst hieronder die bij het onderwerp en het doel passen (de
   aanrader eerst). Zet de kleurcodes en een korte omschrijving in de `preview`.
3. **Eigen kleuren kiezen op coolors.co**, met de uitleg hieronder.
4. **De kleuren van mijn eigen slides of document**.

Vermeld coolors.co ook als de gebruiker een voorstel kiest: "Wil je later andere kleuren, dan kan je
op coolors.co rustig rondkijken."

### Voorstellen

| Naam | inkt | accent | extra | Past bij |
|---|---|---|---|---|
| Grafiet en oranje | `#2f333a` | `#d9730d` | | cursus, rustig, warm accent |
| Nachtblauw en koraal | `#1d3557` | `#e63946` | `#457b9d` | slides, sterk contrast |
| Zee | `#264653` | `#e76f51` | `#2a9d8f`, `#e9c46a` | schema's met groepen, vrolijk maar rustig |
| Bos en mosterd | `#283618` | `#bc6c25` | `#606c38`, `#dda15e` | natuur, biologie, aards |
| Inkt en paars | `#2d2a4a` | `#7b4fd6` | `#3aa58a` | technisch, modern |
| Zwart-wit | `#555555` | `#111111` | | afdrukken zonder kleur (het accent valt op door dikker en donkerder) |
| Krijtbord | `#f1f1e6` | `#f2c14e` | `#8ecae6` | `papier: '#22312b'`: lichte lijnen op een donkergroen bord |

### Eigen kleuren via coolors.co

Zeg het zo (pas aan waar nodig):

> Op **https://coolors.co** kan je gratis een kleurenpalet samenstellen. Klik op **Start the
> generator** en druk op de **spatiebalk**: je krijgt telkens vijf nieuwe kleuren die goed samengaan.
> Vind je een kleur mooi, klik dan op het **slotje** erop, dan blijft die staan. Ben je tevreden,
> kopieer dan het adres bovenaan in je browser en plak het hier. Een kant-en-klaar palet kiezen kan
> ook: kijk bij **Explore** (coolors.co/palettes/trending).

Het adres ziet er zo uit: `https://coolors.co/264653-2a9d8f-e9c46a-f4a261-e76f51`. De vijf stukjes
zijn kleurcodes (zet er een `#` voor). Plakt de gebruiker kleurcodes los, of een adres van een palet
(`coolors.co/palette/...`), dan lees je ze op dezelfde manier.

**Rollen verdelen** uit vijf kleuren:

- De donkerste wordt `inkt`. Is die niet donker genoeg voor tekst (de motor meldt `SLECHT LEESBAAR`),
  maak ze dan donkerder in dezelfde tint.
- De meest uitgesproken kleur wordt `accent`.
- Twee of drie andere worden `extra`, enkel als de tekening groepen heeft. Anders blijven ze ongebruikt.
- De lichtste wordt **niet** vanzelf de achtergrond. Vraag het enkel als de gebruiker een gekleurde
  achtergrond wil.

Zeg in één zin welke kleur wat doet ("het donkerblauw wordt de lijnen en de tekst, het oranje
markeert de kern"). Bekijk het resultaat: een kleurcombinatie die op coolors mooi was, kan in een
schema tegenvallen. Stel dan een andere verdeling voor.

### De kleuren van eigen slides of een document

- **PowerPoint of Word-bestand**: de themakleuren staan erin. Kopieer het bestand naar de kladmap met
  `.zip` erachter, pak het uit en lees `ppt/theme/theme1.xml` (Word: `word/theme/theme1.xml`). De
  kleuren staan bij `<a:dk1>`, `<a:dk2>` en `<a:accent1>` tot `<a:accent6>`. Windows:
  `Expand-Archive`; Mac: `unzip`.
- **Een schermafdruk of foto**: bekijk ze met Read en schat de kleuren. Zeg dat het een schatting is,
  en geef de kleurcodes zodat de gebruiker ze kan nakijken.
- Noemt de gebruiker de huisstijl van de hogeschool of organisatie: zie SKILL.md (communicatiedienst).

## Leesbaarheid

- Rood en groen als enige verschil is lastig voor wie kleurenblind is. Zet er dan ook een woord, een
  vorm of een lijnsoort bij.
- Een tekening voor de beamer verdraagt geen lichte inkt op wit. Twijfel je, maak de inkt donkerder.
- De motor controleert het contrast van alle tekst (`SLECHT LEESBAAR`). Die melding los je altijd op.
