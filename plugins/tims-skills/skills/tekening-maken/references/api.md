# De tekenmotor: mogelijkheden

Elke tekening is een script `tekening.js` in haar eigen map, dat de motor laadt uit de gedeelde map
`_motor` ernaast:

```js
const { maakTekening } = require('../_motor/teken');
const t = maakTekening({ breedte, hoogte, stijl, kleuren, /* bijsturing */ });
// ... tekenen ...
t.bewaar('fotosynthese');   // -> fotosynthese.png en fotosynthese.svg naast het script
```

## maakTekening

| Optie | Verplicht | Waarden |
|---|---|---|
| `breedte`, `hoogte` | ja | in pixels, zie Formaat |
| `stijl` | ja | `'schets'`, `'potlood'`, `'strak'` |
| `kleuren` | ja | `{ inkt, accent, extra: [...], papier }`, zie kleuren.md. Zonder stopt de motor. |
| `wiebel`, `bocht`, `dikte`, `vulling`, `letter`, `korrel`, `hoek` | nee | bijsturing, zie stijlen.md |

`papier` is `'#rrggbb'`, `'transparant'` of weglaten (wit).

## Formaat

| Waarvoor | breedte x hoogte | Opmerking |
|---|---|---|
| Slide of beamer | 1920 x 1080 | laat rond de rand 80 px vrij |
| In een tekst of cursus | 1600 x zo laag als kan | geen lege strook onderaan |
| Poster A4 staand | 2480 x 3508 | 300 dpi, scherp genoeg om af te drukken |
| Sociale media vierkant | 1080 x 1080 | |
| Story of staand op de gsm | 1080 x 1920 | bovenste en onderste 250 px vrij laten (daar staat de app) |

Coordinaten zijn absoluut, (0, 0) is linksboven. Reken posities uit in plaats van te gokken. De
motor zet een minimum voor de tekstgrootte (`t.MIN`, ongeveer de kortste zijde gedeeld door 40) en
kiest zelf een goede standaardgrootte; geef enkel `grootte` mee als je groter wil.

## Kleuren in het script

Je noemt een kleur altijd bij haar **rol**, nooit met een kleurcode: `'inkt'` (standaard), `'zacht'`
(grijzer, voor bijzaken), `'accent'`, `'extra1'`, `'extra2'`, `'extra3'`. Zo verander je de kleuren
van de hele tekening op één plek, bovenaan.

## Tekst

```js
t.tekst(x, y, 'woord', { grootte, kleur, vet, uitlijning, hand })
t.notitie(x, y, 'opmerking', { ... })      // handschrift, zachte kleur: een kanttekening
t.regels(x, y, ['regel 1', 'regel 2'], { ..., regelafstand: 1.2 })
```

- `y` is de **onderkant van de letters** (de basislijn), niet de bovenkant.
- `uitlijning`: `'midden'` (standaard), `'links'`, `'rechts'`.
- `hand: true` geeft handschrift, als de gekozen `letter` dat toelaat (`gemengd` of `hand`).
- Tekst krijgt automatisch een smalle rand in de papierkleur, zodat hij leesbaar blijft op streepjes
  of over een lijn.

## Vormen

```js
t.vak(x, y, b, h, { soort, tekst, grootte, vet, hand, stippel, kleur, tekstkleur, vulling })
t.cirkel(cx, cy, diameter, { ...zelfde opties })
t.ellips(cx, cy, b, h, { ... })
t.veelhoek([[x, y], [x, y], ...], { soort, stippel })
t.pad('M 0 0 Q 50 50 100 0', { kleur, stippel })      // vrije lijn of vorm (SVG-pad)
```

`soort` bepaalt de vulling:

| soort | Wat |
|---|---|
| `'wit'` (standaard) | gevuld met de papierkleur, rand in inkt (of in `kleur`) |
| `'leeg'` | enkel de rand |
| `'accent'`, `'extra1'`... | gekleurd vak, gevuld volgens de `vulling` van de stijl |
| `'zacht'` | grijs vak, voor iets dat er minder toe doet |
| `'gebied'` | dunne grijze rand rond een groep, `tekst` komt als notitie linksboven |

`tekst` mag een string of een lijst regels zijn en wordt in het midden van de vorm gezet. Past hij
niet, dan meldt de motor `PAST NIET`. `vulling` per vorm overschrijft die van de stijl.

## Lijnen en pijlen

```js
t.lijn(x1, y1, x2, y2, { kleur, dik, stippel })
t.pijl(x1, y1, x2, y2, { kleur, dik, stippel, tweezijdig, punt })
t.boogpijl(x1, y1, cx, cy, x2, y2, { ... })    // (cx, cy): waar de bocht naartoe trekt
t.ballon(x, y, b, h, 'opmerking', naarX, naarY, { kleur })   // tekstballon met een streepje
```

Laat een pijl ongeveer 20 px voor zijn doel stoppen, zodat de punt niets raakt.

## Bewaren

```js
t.bewaar('naam')                  // naam.png en naam.svg naast het script
t.bewaar('naam', { schaal: 2 })   // PNG dubbel zo groot: scherper op een groot scherm
```

Na het bewaren meldt de motor wat niet klopt:

| Melding | Betekent | Oplossen |
|---|---|---|
| `TE KLEIN` | tekst kleiner dan leesbaar is | groter maken, of de tekening anders schikken |
| `PAST NIET` | tekst breder of hoger dan zijn vak | vak groter, tekst over twee regels, of korter formuleren (vraag het eerst als de inhoud verandert) |
| `BUITEN BEELD` | tekst loopt over de rand | verschuiven of het canvas groter maken |
| `SLECHT LEESBAAR` | te weinig contrast met de achtergrond | inkt donkerder of een andere rol |
| `LETTERTYPE ONTBREEKT` | de map `fonts` staat niet in `_motor` | motor opnieuw klaarzetten (klaarzetten.md) |
| `losse kleurcode` | er staat een kleurcode in plaats van een rol | vervang door een rol |

De motor schat de breedte van tekst; een melding net op de grens kan vals alarm zijn. Kijk dan op de
PNG.
