import { loadFont as laadPlex } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as laadMono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as laadPixel } from "@remotion/google-fonts/Silkscreen";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

// Het thema: alles wat een huisstijl bepaalt. De motor (src/motor/) leest enkel dit bestand.
// Deze promoclip volgt het Tim-merk (kring 2, de werkplaats): Tim-blauw, oranje en navy, IBM Plex,
// Silkscreen enkel voor het woordmerk TIM DAMS. Geen rood: rood betekent AP.
// Bron van de waarden: https://timdams.com/merk/v1/tim-merk.css

const plex = laadPlex("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin", "latin-ext"] });
const mono = laadMono("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const pixel = laadPixel("normal", { weights: ["400", "700"], subsets: ["latin"] });

export const FONT = plex.fontFamily;
export const MONO = mono.fontFamily;
/** Enkel voor het woordmerk "TIM DAMS". */
export const PIXEL = pixel.fontFamily;
/** SplitText meet breedtes: bouw een tijdlijn pas als de fonts er zijn. useGsap wacht hierop. */
export const fontsKlaar = Promise.all([plex.waitUntilDone(), mono.waitUntilDone(), pixel.waitUntilDone()]);

export const KLEUR = {
  bg: "#F6F8FB", // --tim-papier
  vlak: "#FFFFFF", // --tim-paneel
  lijn: "#DCE3EC", // --tim-lijn
  tekst: "#0B1F3A", // --tim-tekst (navy)
  stil: "#46566B", // --tim-grijs
  accent: "#0055AA", // --tim-blauw: nadruk in tekst
  blauwDonker: "#003B7A", // --tim-blauw-donker
  oranje: "#FF8A00", // --tim-oranje: enkel vlakken, lijnen en knoppen, nooit tekst op licht
  oranjeLicht: "#FFB766", // --tim-oranje-licht: tekst op blauw
  opAccent: "#FFFFFF", // tekst op blauw
  zacht: "#E6EEF7", // zacht blauw vlak, zoals de labels op de webpagina
};

// Eén signatuur-easing voor bijna alles, één voor wat weggaat, één met overschot voor een pop.
gsap.registerPlugin(CustomEase);
CustomEase.create("signatuur", "0.16,1,0.3,1");
export const EASE = { in: "signatuur", uit: "power3.in", pop: "back.out(1.6)", beweeg: "power2.inOut" };

// Duurpalet in seconden. Video, geen UI: zie references/timing.md.
export const DUUR = { kort: 0.35, std: 0.6, lang: 1.0 };

export { gsap };
