# Valkuilen

Elk probleem hieronder is echt voorgekomen in de proefreels.

| Wat je ziet | Oorzaak | Oplossing |
|---|---|---|
| Op frame 0 ontbreekt iets dat er van bij het begin moet staan | een `tl.set(..., 0)` rendert niet als de tijdlijn op 0 geseekt wordt | wat op frame 0 zichtbaar moet zijn, is gewoon zichtbaar in de JSX; animaties verbergen het zelf (`from`) |
| Woorden van een SplitText-zin staan scheef of lopen over | gesplitst voor de font geladen was | `useGsap` gebruiken (wacht op `fontsKlaar`); geen eigen `gsap.timeline()` in een `useEffect` |
| Beeld flikkert of verspringt tussen frames | iets loopt vanzelf: `useFrame`, `play()`, CSS-animatie, `Math.random()` | alles uit `useCurrentFrame()` of de gepauzeerde GSAP-tijdlijn |
| Tekst onleesbaar boven een 3D-scène of drukke tekening | geen rust onder het leesvak | verloop naar de achtergrond onder y ±1080, of het beeld hoger zetten |
| Klein icoon wordt een driehoek of een vlek | vaste maten (een vouw van 42 px) op een klein formaat | maten relatief aan de breedte van het icoon |
| Tekst valt onder de knoppen of het bijschrift van Instagram | buiten de veilige zone | tekst en beeld tussen y 250 en 1390; niets in de onderste 420 px; rechts onderaan vrij |
| Accentkleur onleesbaar als tekst | lichte kleur (oranje, geel) op wit | accentkleur als vlak of markeerstift, tekst in inkt erop |
| Een MotionPath-object staat op de verkeerde plek | pad en object in verschillende SVG's of coördinaten | pad en object in hetzelfde `<svg>` van 1080x1920 |
| Lottie verschijnt niet in de render | JSON van een URL geladen, of buiten `delayRender` | JSON in `public/`, laden met `useLottie` |
| Getal in beeld klopt niet met de bron | zelf ingevuld ter illustratie | "ter illustratie" in beeld en een comment `// Toegevoegd, niet uit de bron` |
