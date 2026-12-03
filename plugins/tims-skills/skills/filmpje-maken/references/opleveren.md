# Opleveren

## In de map van het filmpje

`Documenten/Filmpjes/<naam>/` bevat na afloop, naast de bouwbestanden van de motor:

| Bestand | Wanneer |
|---|---|
| `<naam>.mp4` | kennisclip en reel, in hoge kwaliteit, bovenaan de map (niet enkel in `out/`) |
| `<naam>-cover.png` | altijd: het beeld voor de miniatuur in Canvas of op Instagram |
| `<naam>.srt` | bij een kennisclip: ondertitels apart, voor wie ze zelf aan- of uitzet |
| `inspreektekst.md` | bij zelf inspreken: per scène de tekst om voor te lezen (zie hieronder) |
| `speler/` en `<naam>-speler.zip` | bij een interactieve clip |
| `beschrijving.txt` | een titel en een korte beschrijving, of het bijschrift voor Instagram |
| `bronnen.txt` | als er muziek, geluid of beelden van anderen in zitten |

## Zelf inspreken

Na het goedgekeurde storyboard schrijf je `inspreektekst.md`: per scène een genummerd blok met de tekst
en de bestandsnaam van de opname (`scene-01.m4a`, ...). Leg uit:

- inspreken met de gsm (spraakmemo's) of de laptop, in een stille kamer, een tel stilte voor en na;
- elk blok apart opnemen, en de bestanden in de map `stem/` van het filmpje zetten;
- laat het weten als alles erin staat, dan bouw je verder.

Opnames in een ander formaat (m4a, wav, mp3) zet je zelf om met ffmpeg. De timing van het filmpje
volgt daarna de opnames.

## Tonen

1. Stuur de mp4 en de cover met SendUserFile (`display: "render"`), of bij een interactieve clip een
   schermafdruk van de eerste stap.
2. Zeg in gewone taal: waar de map staat (volledig pad), hoe lang het filmpje is, en de scènes in een
   genummerd lijstje.
3. Vraag of er iets anders moet. Bijsturen kan altijd: de bouwbestanden blijven staan.

## Waar het naartoe gaat

Geef enkel de uitleg die past bij wat de gebruiker ermee wil doen:

- **Canvas (kennisclip)**: in de cursus via Canvas Studio uploaden, of als bestand in een module. Het
  `.srt`-bestand kan in Canvas Studio als ondertitels toegevoegd worden.
- **Canvas (interactieve clip)**: de zip uploaden bij Bestanden, uitpakken in Canvas, en `index.html`
  in de map linken vanuit een pagina of module. Even testen in de studentweergave.
- **Instagram (reel)**: de mp4 naar de gsm sturen (mail, OneDrive, AirDrop), in Instagram een reel maken,
  het bijschrift uit `beschrijving.txt` plakken, muziek eventueel in de app kiezen. De cover kan als
  omslag gekozen worden.
- **PowerPoint of de beamer**: de mp4 invoegen via Invoegen, Video.

Plaats zelf niets online. Publiceren doet de gebruiker.
