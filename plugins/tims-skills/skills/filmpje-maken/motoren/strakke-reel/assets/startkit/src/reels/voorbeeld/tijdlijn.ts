// Eén tijdlijn voor de hele reel: het begin van elke scène in seconden, plus het einde.
// Hoogstens 60 s, de slotkaart inbegrepen.
export const FASE = {
  haak: 0,
  uitleg: 4,
  slot: 11,
  eind: 14,
};

// De zinnen komen uit de bron, hoogstens ingekort. `*nadruk*` en `` `code` `` mogen.
export const ZINNEN = {
  haak: "Een korte zin die *alles* zegt.",
  uitleg1: "Hier legt de reel uit wat de *bron* vertelt.",
  uitleg2: "Een zin per beeld, hoogstens vier regels.",
};

// De slotkaart: alles waarmee deze reel echt gemaakt is, niets meer. Het AI-model van de sessie met zijn
// naam, een AI-stem of beeldmodel als die erin zitten, en de bibliotheken die in beeld iets doen.
export const TOOLS: string[] = ["Claude Code (MODEL INVULLEN)", "Remotion", "GSAP", "Lottie"];
