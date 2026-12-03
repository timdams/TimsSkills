# Hoe getekend: stijlen en bijsturen

## De drie stijlen

Toon eerst de drie voorbeelden (zie SKILL.md), dan deze keuzes in AskUserQuestion. Geef bij elke keuze
de zin uit "Zo zeg je het".

| Stijl | Zo zeg je het | Past bij |
|---|---|---|
| `schets` | Losjes, alsof je het op het whiteboard tekent: bibberende lijnen, handschrift, vlakken ingekleurd met streepjes. | begrippen en verbanden uitleggen, een speelse slide, een poster |
| `potlood` | Netjes met de hand getekend: dunne potloodlijnen met wat korrel, gewone letter voor de labels en handschrift voor de opmerkingen. | een cursus of handboek, Canvas-pagina's, een rustige slide |
| `strak` | Zoals met een liniaal en een computer getekend: rechte lijnen, afgeronde hoeken, effen kleurvlakken, gewone letter. | stappenplannen, procedures, cijfers, documenten die er officieel uit moeten zien |

**Aanrader**: hangt af van waarvoor. Cursus of handboek: `potlood`. Uitleg van begrippen op een slide
of een poster: `schets`. Stappenplan, procedure of iets voor een formeel document: `strak`.

## Bijsturen

Na de eerste versie zegt de gebruiker in eigen woorden wat anders moet. Vertaal dat naar de opties van
`maakTekening` en zeg in één zin wat je aanpast ("ik maak de lijnen wat rustiger"). Kleine stappen:
verander één of twee dingen per keer en toon het resultaat.

| De gebruiker zegt | Optie | Wat je doet |
|---|---|---|
| strakker, netter, minder bibberig | `wiebel` | omlaag in stappen van 0,3 tot 0,4 (bij `schets` 1,5, bij `potlood` 1). Op 0 wordt het liniaalwerk; dan is `stijl: 'strak'` meestal wat ze bedoelen. |
| losser, meer getekend, speelser | `wiebel`, `bocht` | omhoog, tot 2 of 2,2; `bocht` tot 1,5 voor holle lange lijnen |
| dikkere lijnen, beter zichtbaar op de beamer | `dikte` | 3 tot 4 |
| dunnere, fijnere lijnen | `dikte` | 1,2 tot 1,6 |
| minder streepjes, egale kleur | `vulling: 'egaal'` | gekleurde vakken krijgen een effen, lichte tint |
| enkel een gekleurde rand | `vulling: 'geen'` | wit vak met een rand in de kleur |
| streepjes enkel langs de rand | `vulling: 'rand'` | zoals bij potlood: midden blijft wit voor de tekst |
| meer ingekleurd, zoals een schets | `vulling: 'arcering'` | het hele vak met streepjes |
| gewone letter, beter leesbaar | `letter: 'strak'` | alles in een rustige, gewone letter |
| handgeschreven letter | `letter: 'hand'` | alles in handschrift |
| labels gewoon, opmerkingen handgeschreven | `letter: 'gemengd'` | zoals bij potlood |
| zonder korrel, zuiverder | `korrel: false` | |
| met potloodkorrel | `korrel: true` | ook op schets mogelijk |
| rondere of scherpere hoeken | `hoek` | enkel bij `wiebel: 0`: 0 is scherp, 12 standaard, 24 heel rond |

Combinaties mogen: "strak, maar met handschrift" is `stijl: 'strak', letter: 'hand'`. "Potlood, maar
zonder streepjes" is `stijl: 'potlood', vulling: 'egaal'`.

Weet de gebruiker niet goed wat te vragen, bied dan twee of drie concrete keuzes aan als meerkeuze
("rustiger lijnen", "effen kleurvlakken", "dikkere lijnen") in plaats van een open vraag.

## Iets wat de motor niet kan

Een stijl die hier niet bij staat (krijtbord, aquarel, een foto) maak je niet na met omwegen. Zeg wat
wel kan en welke stijl er het dichtst bij komt. Een donker bord kan bijvoorbeeld wel: een donkere
papierkleur met lichte inkt (zie kleuren.md).
