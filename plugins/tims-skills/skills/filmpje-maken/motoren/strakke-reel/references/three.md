# Three.js in een reel

Via `@remotion/three` en React Three Fiber. Getest in de proefreel: 3000 instanced bollen met lijnen
rendert vlot (de hele reel van 22 s in 26 s op 16 threads).

## Regels

- Alles in `<ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 10], fov: 50 }}>`.
- **Alle beweging uit `useCurrentFrame()`.** Geen `useFrame()` van R3F, geen `clock`, geen animaties
  die vanzelf lopen: dat flikkert bij het renderen. Rotatie is `f * 0.006`, aantallen en kleuren via
  `interpolate` en `interpolateColors`.
- Geen `Math.random()`: posities uit een vaste formule (Fibonacci-schil, een seed met
  `(i * 7919) % n`), zodat elk frame en elke render gelijk is.
- Een `<Sequence>` binnen het canvas krijgt `layout="none"`.
- Licht: een `ambientLight` en een `directionalLight`; zonder licht is `meshStandardMaterial` zwart.
- Renderen met ANGLE (`remotion.config.ts` van de startkit doet dat), anders faalt WebGL op Windows.

## Veel objecten

`<instancedMesh args={[undefined, undefined, MAX]} count={n}>`: zet de matrices één keer in een
`useLayoutEffect`, en laat `count` per frame groeien. Lijnen: één `bufferGeometry` met alle punten en
`setDrawRange(0, n * 2)`.

## Leesbaarheid

Tekst boven een 3D-scène is slecht leesbaar. Leg een verloop van transparant naar de achtergrondkleur
onder het leesvak (vanaf y ±1080), of zet de scène boven y 1100.

## Wanneer

3D trekt aandacht in de haak of bij een "hoe groot is dat"-moment (duizenden machines, een netwerk dat
groeit). Voor een eenvoudig schema is een SVG met DrawSVG sneller gemaakt en scherper.
