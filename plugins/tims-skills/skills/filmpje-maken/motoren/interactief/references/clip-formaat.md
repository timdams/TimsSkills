# clip.mjs: het formaat

`clip.mjs` exporteert één object. `node bouw.mjs` (of `npm run bouw`) maakt er `index.html` (render) en `speler/`
(publiceren) van. Het voorbeeld in de startkit gebruikt elk veld één keer.

```js
export default {
  titel: "Een functie die iets teruggeeft",   // tabblad en lijst
  taal: "nl",                                 // lang-attribuut
  bestanden: ["fonts", "img"],                // mappen of bestanden die mee moeten naar speler/
  sleutelwoorden: "def if else return ...",   // optioneel: andere taal dan C-syntax
  scenes: [ /* zie hieronder */ ],
};
```

## Scènes

Elke scène kan een `titel` hebben (kop met streep, behalve bij `titel`).

### titel

```js
{ type: "titel", kicker: "Programmeren · Functies", titel: "Een functie", ondertitel: "Doorklikken en zelf voorspellen" }
```

### opsomming

```js
{ type: "opsomming", titel: "Onthoud", punten: [{ tekst: "Een **kopie** van de waarde", code: "x" }, "Gewone tekst mag ook"] }
```

`**woord**` wordt vet. `code` is een chipje rechts. Hoogstens vier punten.

### code

```js
{
  type: "code",
  bestand: "Program.cs",           // boven de code
  vanVorige: true,                 // bouwt verder op de vorige code: wat gelijk is, staat er meteen
  regels: ["class Program", "{", ...],
  inklappen: ["NaarFahrenheit"],   // methoden als signatuur met { … }
  notities: [                      // elk een stap, in volgorde
    { regel: 3, token: "double", tekst: "Dit geeft ze terug" },
    { regel: 5, tekst: "Zonder token wijst de pijl naar het einde van de regel" },
  ],
  uitvoer: "68",                   // ▶ en een terminal; meerdere regels met \n (hoogstens zes)
  fout: { regel: 10, token: "NaarFahrenheit(20)" },   // rode kronkellijn; uitvoer is dan de foutmelding
  uitvoerOpNotitie: 0,             // het programma draait vlak voor deze notitie; zonder: eigen stap op het einde
}
```

- `regel` is 1-gebaseerd; `token` moet letterlijk in die regel staan (eerste voorkomen wordt omcirkeld).
- Een lege regel als doel kan ("Methoden komen hier"): de pijl wijst naar de inspringing van de regel erna.
- Regels die in de vorige code stonden (op hun plaats, langste gemeenschappelijke deelrij), typen niet opnieuw.
  Een gewijzigde regel (`int f` wordt `double f`) typt wel.
- Hoogstens vier notities en een twintigtal zichtbare regels; `bouw.mjs` waarschuwt.

### vraag

```js
{
  type: "vraag",
  vraag: "Main roept **NaarFahrenheit(20)** op. Wat verschijnt er?",
  code: { bestand: "Program.cs", regels: [...], inklappen: [...] },   // optioneel: code links, vraag rechts
  keuzes: ["68", "20", "Niets"],     // 2 tot 4; zonder keuzes is het een open vraag
  juist: 2,                          // 0-gebaseerd
  antwoord: "Niets: het antwoord wordt nergens opgevangen",
  denktijd: 5,                       // enkel in de mp4: seconden timer
}
```

In de speler stopt de clip hier altijd. De code van een vraag telt als "vorige code" voor een volgende `vanVorige`.

### eigen

Vrije HTML en eigen tweens, één stap. Voor elke visualisatie uit hyperframes-kennisclip (geheugen, flowchart,
schets, weegschaal, structuur, ...): neem haar HTML en animatierecept over.

```js
{
  type: "eigen",
  klasse: "scene-kerncijfer",   // optioneel: lay-out van een visualisatie uit motor.css lenen
  duur: 4.5,                    // seconden; de halte valt 0.5 s voor het einde
  html: '<div class="kernrij"><div class="kernwaarde">1</div></div>',
  anim: (tl, t0, id) => {       // wordt als tekst in de pagina gezet: gebruik enkel tl, t0 en id
    tl.fromTo(`${id} .kernwaarde`, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.7 }, t0 + 0.35);
  },
}
```

Selecteer binnen de scène met `${id} .klasse` (id is bv. `#s6`). De functie mag niets van buiten gebruiken.

## Tijden (zoals in de generator)

| | |
|---|---|
| typen | 24 tekens per seconde |
| leestijd na een stap | woorden / 2 per seconde, minstens 1,5 s (enkel als de clip doorspeelt of in de mp4) |
| notitie | regel licht op, cirkel tekent zich, blok schuift in, pijl tekent zich: halte na 1 s |
| uitvoer | ▶, terminal, regels om de 0,22 s; een fout schokt en flitst |
| vraag | vraag en keuzes komen in; in de mp4 dan de timer (`denktijd`), dan het antwoord |
| overgang | de volgende scène komt 0,45 s over de vorige |

## Wat bouw.mjs schrijft

- `index.html`: de compositie voor HyperFrames (`npm run render`), zonder speler.
- `speler/index.html` en de bestanden ernaast (`motor.css`, `thema.css`, `speler.css`, `speler.js`,
  `gsap.min.js`, `bestanden`): de speler. In `window.__speler` staan de stappen (begin, halte, volgende), de naam van
  elke scène, de code op elke halte (kopieerknop) en de keuzes van elke vraag.
