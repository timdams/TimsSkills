import { loadFont as laadInter } from "@remotion/google-fonts/Inter";
import { loadFont as laadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as laadCaveat } from "@remotion/google-fonts/Caveat";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

// Het thema: alles wat een huisstijl bepaalt. De motor (src/motor/) leest enkel dit bestand.
// Een huisstijlskill (bv. cluster-it-reel) vervangt de map src/stijl/ door de zijne; de namen en
// types hieronder blijven dan dezelfde.

const inter = laadInter("normal", { weights: ["500", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const mono = laadMono("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext"] });
const caveat = laadCaveat("normal", { weights: ["600", "700"], subsets: ["latin"] });

export const FONT = inter.fontFamily;
export const MONO = mono.fontFamily;
/** Handschrift voor de handgetekende stukken (de "mix" met de stijl van tekening-maken). */
export const HAND = caveat.fontFamily;
/** SplitText meet breedtes: bouw een tijdlijn pas als de fonts er zijn. useGsap wacht hierop. */
export const fontsKlaar = Promise.all([inter.waitUntilDone(), mono.waitUntilDone(), caveat.waitUntilDone()]);

export const KLEUR = {
  bg: "#FAF8F5", // achtergrond
  vlak: "#FFFFFF", // kaarten, knopen
  lijn: "#E6E1D8", // fijne lijnen, randen
  tekst: "#1F1D1A",
  stil: "#5F5A52", // labels, tweede regel
  accent: "#C4402F", // het enige kleuraccent
  opAccent: "#FFFFFF", // tekst op een vlak in de accentkleur
  zacht: "#FBEAE6", // zacht accentvlak, zoals op de webpagina
};

// Eén signatuur-easing voor bijna alles, één voor wat weggaat, één met overschot voor een pop.
gsap.registerPlugin(CustomEase);
CustomEase.create("signatuur", "0.16,1,0.3,1");
export const EASE = { in: "signatuur", uit: "power3.in", pop: "back.out(1.6)", beweeg: "power2.inOut" };

// Duurpalet in seconden. Video, geen UI: zie references/timing.md.
export const DUUR = { kort: 0.35, std: 0.6, lang: 1.0 };

export { gsap };
