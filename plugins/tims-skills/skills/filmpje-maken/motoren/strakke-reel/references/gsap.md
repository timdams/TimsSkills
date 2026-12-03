# GSAP in Remotion

Voor de GSAP-API zelf: de officiële skills `gsap-core`, `gsap-timeline`, `gsap-plugins`
(repo greensock/gsap-skills), als die geïnstalleerd zijn. Hier staat enkel wat in Remotion anders is.

## Het model

Remotion rendert elk frame los, in willekeurige volgorde en in parallelle tabs. GSAP mag dus nooit zelf
lopen. `useGsap` (in `motor/useGsap.ts`) bouwt per scène één **gepauzeerde** tijdlijn en zet die bij elk
frame op `frame / fps`. Getest: dezelfde 311 frames met 1 en met 8 tabs gaven byte-identieke beelden.

```tsx
const Scene: React.FC = () => {
  const scope = useGsap((tl) => {
    tl.from(".kaart", { scale: 0, duration: DUUR.std, ease: EASE.pop }, 0.2);
    toonZin(tl, "#z1", 0.4, 3.0);
  });
  return <AbsoluteFill ref={scope}>...</AbsoluteFill>;
};
```

- Tijden in seconden vanaf het begin van de `<Sequence>` waarin de scène staat.
- Selectors (`.kaart`, `#z1`) zoeken enkel binnen het element met de ref. Ids moeten wel uniek zijn in de
  hele reel: geef ze een voorvoegsel per scène.
- Het element met de ref zelf vindt een selector **niet** (het werkt als `querySelectorAll`). Wil je de
  hele scène laten weggaan, zet dan een binnenste `<div className="alles">` en animeer die.
- `bouw` draait één keer. Lees er geen waarden in die per frame veranderen; daarvoor is
  `useCurrentFrame()` met `interpolate`.
- Geen `play()`, `gsap.ticker`, `repeat: -1`, `ScrollTrigger`, `Draggable`, `Observer` of
  `onUpdate`-callbacks die React-state zetten.
- `useGsap` wacht op de fonts (`fontsKlaar` uit het thema): SplitText meet breedtes en splitst anders fout.

## Plugins die werken

Allemaal gratis in `gsap`, geregistreerd in `useGsap.ts`.

| Plugin | Voor | Voorbeeld |
|---|---|---|
| SplitText | woorden of letters uit een masker | `SplitText.create(sel, { type: "words", mask: "words" })`, dan `tl.from(split.words, { yPercent: 110, stagger: 0.045 })` |
| DrawSVG | een lijn of vorm die zich tekent | `tl.fromTo(el, { drawSVG: "0%" }, { drawSVG: "100%" })`; werkt op path, line, circle, rect |
| MotionPath | iets dat langs een pad reist | `motionPath: { path: "#baan", align: "#baan", alignOrigin: [0.5, 0.5] }` in hetzelfde SVG |
| MorphSVG | een vorm die in een andere overgaat | `tl.to("#a", { morphSVG: "#b" })`; doelvorm als verborgen `<path>` |
| CustomEase | de signatuur-easing van het thema | `CustomEase.create("signatuur", "0.16,1,0.3,1")` in `thema.ts` |

## Tekst

`motor/tekst.tsx` heeft `<Zin id tekst top grootte gewicht kleur />` en `toonZin(tl, "#id", van, tot)`:
woorden schuiven uit een masker omhoog en gaan samen weg. `*nadruk*` en `` `code` `` in de tekst.
Een zin zonder `toonZin` staat er gewoon (zo hoort de haak op frame 0).

## SVG

Teken in één `<svg width={1080} height={1920}>` per scène, in pixelcoördinaten van de reel; dan
kloppen MotionPath en de posities van HTML-tekst ernaast. `transformOrigin: "50% 50%"` bij schalen
of draaien van SVG-elementen.
