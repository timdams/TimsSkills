# Lottie in een reel

`motor/lottie.tsx`: `useLottie(pad)` laadt een JSON uit `public/`, `<LottieOp pad x y grootte loop />`
zet hem op een plaats. Hij speelt frame-exact mee met de `<Sequence>` waarin hij staat:

```tsx
<Sequence from={sec(2.4)} durationInFrames={40} layout="none">
  <LottieOp pad="lottie/puls.json" x={920} y={700} grootte={300} />
</Sequence>
```

## Waar een Lottie vandaan komt

1. **Zelf geschreven** (zoals `public/lottie/puls.json`): eenvoudige vormlagen (ellips, rechthoek, pad)
   met keyframes op schaal, positie, rotatie en opacity. Geen licentievraag, en de kleur is meteen die van
   het thema. Kleur in Lottie is `[r, g, b, 1]` met waarden van 0 tot 1: `#F59C00` wordt
   `[0.96, 0.61, 0, 1]`.
2. **LottieFiles-bibliotheek**: enkel met een licentie die hergebruik toelaat; noteer de bron en de maker
   in een comment en in je eindbericht. Download de JSON naar `public/lottie/`, nooit van een URL laden.
3. **Creator MCP van LottieFiles**: maakt Lottie-bestanden via een agent; vraagt een account. Niet getest.

## Kleur aanpassen

Een gedownloade Lottie heeft eigen kleuren. Vervang de `"c": {"a": 0, "k": [r, g, b, 1]}`-waarden in de
JSON door die van het thema, met een klein script, en bewaar het resultaat naast het origineel.

## Wanneer

Een Lottie is goed voor een klein, levendig accent: een puls, een vinkje, een icoon dat binnenkomt.
De uitleg zelf draagt hij zelden; dat doen tekst en een eigen tekening beter.
