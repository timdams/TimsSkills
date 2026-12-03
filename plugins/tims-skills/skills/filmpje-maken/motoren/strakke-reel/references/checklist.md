# Checklist

Open de stills met de Read tool en vink pas af wat je echt gezien hebt.

## Altijd

- [ ] Het AI-label staat op elke still, ook frame 0 en de cover, leesbaar en door niets bedekt.
- [ ] De slotkaart noemt alle tools die echt gebruikt zijn, met de naam van het AI-model; geen
      "MODEL INVULLEN" meer.
- [ ] Duur met ffprobe: hoogstens 60 s.

## Beeld

- [ ] Frame 0 zegt al waar de reel over gaat (de haak).
- [ ] Niets tussen y 0 en 250, niets onder y 1500, niets tegen de rechterrand onderaan.
- [ ] Geen tekst raakt of kruist een lijn, vorm of andere tekst, ook niet tijdens een overgang.
- [ ] Tekst is nergens kleiner dan 34 px; een zin heeft hoogstens 4 regels.
- [ ] Hoogstens drie dingen bewegen tegelijk; wat de zin noemt, staat in beeld.
- [ ] Kleuren en fonts enkel uit het thema.

## Inhoud

- [ ] Elke zin komt uit de bron, of is als toegevoegd gemarkeerd (in beeld én in een comment).
- [ ] Getallen en code kloppen met de bron of met een echte uitvoer.
- [ ] Een vereenvoudiging staat als vereenvoudigd in beeld.
- [ ] De schrijfregels van het project gevolgd; geen em-dashes.

## Techniek

- [ ] `npx tsc --noEmit` geeft niets.
- [ ] Geen `useFrame`, `Math.random()`, `play()` of CSS-animatie in de reel.
- [ ] Coverbeeld gerenderd; wat bij de start gevraagd is (stem, bijschrift) zit erbij.
