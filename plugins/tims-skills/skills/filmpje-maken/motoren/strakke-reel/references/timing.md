# Timing voor reels

De duurtabellen van UI-motion (80 tot 600 ms) zijn voor knoppen. In een reel moet de kijker lezen, op
een gsm, vaak zonder geluid.

## Lezen

| Wat | Duur |
|---|---|
| Een zin in beeld | 1 s plus 1 s per 3 woorden, minstens 2 s |
| Haak | de zin staat er op frame 0; 3 à 4 s |
| Slotkaart | 3 s tot 4 tools, 0,5 s per extra regel |
| Hele reel | 15 tot 45 s; hoogstens 60 s |

Een zin van 12 woorden staat dus ±5 s in beeld. Zonder stem dragen de zinnen alles: liever een zin
minder dan een zin die te snel gaat.

## Beweging (DUUR en EASE uit het thema)

| Wat | Duur | Easing |
|---|---|---|
| Woord of voorwerp komt binnen | `DUUR.std` (0,6 s), woorden 0,045 s na elkaar | `EASE.in` (signatuur) |
| Iets gaat weg | `DUUR.kort` (0,35 s) | `EASE.uit` |
| Pop (knoop, icoon) | `DUUR.std` | `EASE.pop` |
| Lijn tekent zich, iets reist | `DUUR.lang` (1 s) tot 1,6 s | `EASE.beweeg` |
| Overgang tussen scènes | de vorige gaat weg in 0,35 s, de volgende komt binnen | |

- Binnenkomen duurt langer dan weggaan.
- Een groot of ver voorwerp beweegt trager dan een klein.
- Hoogstens drie dingen bewegen tegelijk; de rest staat stil zodat het oog weet waar te kijken.
- Na elke beweging rust: een beeld staat minstens 1 s stil voor het volgende iets doet.

Deze vuistregels volgen de principes van de LottieFiles-skill `motion-design` (emotie, persoonlijkheid,
drie lagen), herrekend voor video.
