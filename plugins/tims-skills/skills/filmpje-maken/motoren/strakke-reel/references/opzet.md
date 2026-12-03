# Een nieuw reel-project opzetten

Nodig: Node.js 20 of nieuwer, internet (npm en Google Fonts tijdens het renderen).

## 1. Leeg Remotion-project

In de gekozen map (PowerShell):

```powershell
npx --yes create-video@latest --yes --blank --no-tailwind <map>
cd <map>
Remove-Item -Recurse -Force src/*
```

Het blanco sjabloon bracht in versie 4.0.524 ondanks `--no-tailwind` toch Tailwind mee: na stap 2
`npm uninstall @remotion/tailwind-v4 tailwindcss` als die in `package.json` staan. De startkit
overschrijft `remotion.config.ts`.

## 2. Pakketten

```powershell
npx remotion add @remotion/google-fonts @remotion/lottie @remotion/three
npm i gsap three @react-three/fiber
npm i -D @types/three
```

`remotion add` neemt dezelfde versie als `remotion` zelf; versies van Remotion-pakketten door elkaar
geven vreemde fouten. Alle GSAP-plugins zitten gratis in het pakket `gsap` (geen `.npmrc`, geen
token). Three.js en `@remotion/three` enkel als een reel 3D gebruikt; ze mogen er ook gewoon staan.

## 3. Startkit kopiëren

`<skill>` is de map van deze skill.

```powershell
Copy-Item -Recurse -Force <skill>/assets/startkit/* .
```

Dat zet `remotion.config.ts` (ANGLE voor WebGL), `src/index.ts`, `src/Root.tsx`, `src/motor/`,
`src/stijl/thema.ts`, `src/reels/voorbeeld/` en `public/lottie/puls.json` op hun plaats.

Hoort het project bij een huisstijlskill (bv. `cluster-it-reel`), kopieer daarna diens `stijl/` over
`src/stijl/` en diens sjabloon naar `src/reels/`, zoals die skill beschrijft.

## 4. Controle

```powershell
npx tsc --noEmit
npx remotion still Voorbeeld out/test.png --frame=0 --scale=0.4
```

Op de still: de haakzin, en linksonder het AI-label.

## 5. Scripts en .gitignore

In `package.json` per reel: `"render:<naam>": "remotion render <id> out/<naam>.mp4"`.
In `.gitignore`: `out/` en `node_modules/`.
