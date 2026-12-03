import { loadFont as laadInter } from "@remotion/google-fonts/Inter";
import { loadFont as laadMono } from "@remotion/google-fonts/JetBrainsMono";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

// Het thema: alles wat een huisstijl bepaalt. De motor (src/motor/) leest enkel dit bestand.
// Een huisstijlskill (bv. cluster-it-reel) vervangt de map src/stijl/ door de zijne; de namen en
// types hieronder blijven dan dezelfde.

const inter = laadInter("normal", { weights: ["500", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const mono = laadMono("normal", { weights: ["500", "700"], subsets: ["latin", "latin-ext"] });

export const FONT = inter.fontFamily;
export const MONO = mono.fontFamily;
/** SplitText meet breedtes: bouw een tijdlijn pas als de fonts er zijn. useGsap wacht hierop. */
export const fontsKlaar = Promise.all([inter.waitUntilDone(), mono.waitUntilDone()]);

export const KLEUR = {
  bg: "#F8F9FA", // achtergrond
  vlak: "#FFFFFF", // kaarten, knopen
  lijn: "#D5D8DD", // fijne lijnen, randen
  tekst: "#1F1F1F",
  stil: "#6B6F76", // labels, tweede regel
  accent: "#2F6FDE", // het enige kleuraccent
  opAccent: "#FFFFFF", // tekst op een vlak in de accentkleur
};

// Eén signatuur-easing voor bijna alles, één voor wat weggaat, één met overschot voor een pop.
gsap.registerPlugin(CustomEase);
CustomEase.create("signatuur", "0.16,1,0.3,1");
export const EASE = { in: "signatuur", uit: "power3.in", pop: "back.out(1.6)", beweeg: "power2.inOut" };

// Duurpalet in seconden. Video, geen UI: zie references/timing.md.
export const DUUR = { kort: 0.35, std: 0.6, lang: 1.0 };

export { gsap };
