# Een bestand lezen

- **Geplakte tekst**: die heb je al.
- **Pdf, .txt, .md**: lees met Read.
- **Word (.docx) en PowerPoint (.pptx)**: Read kan die niet openen. Haal de tekst eruit met één
  commando, vooraf aangekondigd: "Ik haal de tekst uit je Word-bestand. Klik op **Allow**." Er wordt
  niets geïnstalleerd en het bestand blijft onaangeroerd.
- **Oud Word (.doc), Pages, Google Docs**: vraag om de tekst te plakken, of het bestand als pdf of
  .docx te bewaren.

Vervang `<pad>` door het volledige pad van het bestand.

## Word (.docx)

Windows (PowerShell):

```powershell
[Console]::OutputEncoding=[Text.Encoding]::UTF8; Add-Type -AssemblyName System.IO.Compression.FileSystem; $z=[IO.Compression.ZipFile]::OpenRead("<pad>"); $x=(New-Object IO.StreamReader($z.GetEntry('word/document.xml').Open())).ReadToEnd(); $z.Dispose(); (($x -replace '</w:p>',"`n" -replace '<w:tab/>',"`t") -replace '<[^>]+>','') -replace '&amp;','&' -replace '&lt;','<' -replace '&gt;','>' -replace '&quot;','"' -replace '&apos;',"'"
```

Mac: `textutil -convert txt -stdout "<pad>"`

## PowerPoint (.pptx)

Windows (PowerShell):

```powershell
[Console]::OutputEncoding=[Text.Encoding]::UTF8; Add-Type -AssemblyName System.IO.Compression.FileSystem; $z=[IO.Compression.ZipFile]::OpenRead("<pad>"); $z.Entries | Where-Object { $_.FullName -match '^ppt/slides/slide(\d+)\.xml$' } | Sort-Object { [int]($_.FullName -replace '\D','') } | ForEach-Object { "--- Dia " + ($_.FullName -replace '\D',''); $x=(New-Object IO.StreamReader($_.Open())).ReadToEnd(); (($x -replace '</a:p>',"`n") -replace '<[^>]+>','') -replace '&amp;','&' -replace '&lt;','<' -replace '&gt;','>' -replace '&quot;','"' -replace '&apos;',"'" }; $z.Dispose()
```

Mac:

```bash
for i in $(unzip -Z1 "<pad>" | grep -E '^ppt/slides/slide[0-9]+\.xml$' | sort -t e -k 3 -n); do echo "--- $i"; unzip -p "<pad>" "$i" | perl -pe 's#</a:p>#\n#g; s/<[^>]+>//g; s/&amp;/&/g; s/&lt;/</g; s/&gt;/>/g; s/&quot;/"/g; s/&apos;/\x27/g'; done
```

Bij slides lezen de lezers per dia. Zeg in het rapport bij elke opmerking op welke dia ze staat.

## Wat niet meekomt

Opmaak (vet, kopjes, kleuren), afbeeldingen en wat in tekstvakken of notities staat, komt niet altijd
mee. Zeg dat in één zin als het voor deze tekst uitmaakt, bv. voor de haastige lezer die net op het
vet en de kopjes let: "Ik zie je opmaak niet. Wil je dat de haastige lezer meekijkt, sleep het dan
ook als pdf in de chat." Een pdf toont de opmaak wel.
