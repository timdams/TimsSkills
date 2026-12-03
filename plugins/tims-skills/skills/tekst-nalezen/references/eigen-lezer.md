# Eigen lezers

Een collega kan zelf een lezer beschrijven die niet bij de vaste zit: "een werkstudent in het
graduaat", "het opleidingshoofd dat mijn voorstel moet goedkeuren", "een ouder die geen Nederlands
spreekt maar de mail laat vertalen". Bewaarde lezers staan de volgende keer mee in de keuzelijst.

## Waar ze staan

In `<documenten>/Nalezen/Lezers/`, één tekstbestand per lezer: `<naam>.txt`. Een tekstbestand en geen
ander formaat, zodat de gebruiker het zelf kan openen en aanpassen in Kladblok of TextEdit.

Op Windows staat de documentenmap soms in OneDrive; vraag het pad op in plaats van het te raden.

## Bewaarde lezers vinden

Eén commando, vooraf aangekondigd: "Ik kijk even of je al eigen lezers bewaard hebt. Klik op
**Allow**." Onthoud het pad van de documentenmap voor de rest van het gesprek.

- Windows (PowerShell):
  `$d=[Environment]::GetFolderPath('MyDocuments'); "MAP: $d"; Get-ChildItem "$d\Nalezen\Lezers\*.txt" -ErrorAction SilentlyContinue | ForEach-Object { $_.BaseName + ' | ' + (Get-Content $_.FullName -TotalCount 1 -Encoding UTF8) }`
- Mac: `echo "MAP: $HOME/Documents"; for f in ~/Documents/Nalezen/Lezers/*.txt; do [ -e "$f" ] && echo "$(basename "$f" .txt) | $(head -n 1 "$f")"; done`

Elke regel is `<naam> | <korte uitleg>`. Niets gevonden is normaal: dan zijn er nog geen. Zijn er meer
dan drie, toon dan de drie die het best bij de tekst passen; de gebruiker kan via "Other" een andere
naam typen. Lees het volledige bestand van een lezer pas als die gekozen is.

## Een nieuwe lezer maken

Vraag wat je nog niet weet, in één AskUserQuestion (meerkeuze met eigen invulruimte), hoogstens drie
vragen:

1. **Wie is het?** Bv. student, ouder, collega, leidinggevende, iemand van buiten de school. Met een
   paar woorden over de situatie.
2. **Wat weet of kan die al, en wat niet?** Bv. kent het vak, kent de school niet, leest moeizaam.
3. **Waarom leest die de tekst, en waar moet die op letten?** Bv. moet een beslissing nemen, moet
   een opdracht uitvoeren, zoekt of het geld kost.

Wat de gebruiker al in één zin gaf, vraag je niet opnieuw. Maak er dan een kaart van in dezelfde vorm
als de vaste lezers (zie [lezers.md](lezers.md)) en toon die kort in de chat: "Zo zal deze lezer je
tekst lezen. Klopt dat?" Pas aan tot het klopt.

## Vragen of ze bewaard moet worden

Vraag het, met het voordeel erbij, als AskUserQuestion:

> Wil je deze lezer bewaren? Dan staat die de volgende keer meteen in de lijst, naast de vaste
> lezers, en kan je hem ook voor andere teksten gebruiken zonder hem opnieuw te beschrijven. Het is
> een klein tekstbestand in je map Documenten, dat je zelf kan aanpassen of weggooien.

- **Ja, bewaren** (aanrader): je bewaart hem en zegt waar.
- **Nee, enkel voor deze tekst**: je gebruikt hem nu en bewaart niets.

Bij ja: kondig aan "Ik bewaar de lezer in Documenten/Nalezen/Lezers. Klik op **Allow** als Claude
toestemming vraagt." Maak de map als ze nog niet bestaat en schrijf het bestand met Write, in UTF-8.
Kies een korte naam zonder rare tekens (bv. `Werkstudent graduaat.txt`). Bestaat er al een lezer met
die naam, vraag dan of je hem mag vervangen.

## Vorm van het bestand

De **eerste regel** is de korte uitleg (één zin), want die verschijnt in de keuzelijst. Daarna:

```
<korte uitleg in één zin>

Wie: ...

Leest zo: ...

Let op:
- ...
- ...
```

Geen opmaak die in Kladblok vreemd oogt (geen sterretjes of hekjes).

## Een bewaarde lezer aanpassen of weggooien

Vraagt de gebruiker dat, doe het dan met dezelfde aankondiging. Weggooien enkel na een expliciete ja,
met de naam van het bestand erbij.
