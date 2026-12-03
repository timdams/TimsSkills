// Eén tijdlijn voor de hele promoclip: het begin van elke scène in seconden, plus het einde.
// Komt er een skill bij, voeg dan een scène toe voor "meta" en schuif de tijden op (hoogstens 60 s).
export const FASE = {
  haak: 0,
  filmpje: 4,
  vormen: 10.5,
  tekening: 17,
  nalezen: 24.5,
  meta: 31.5,
  slot: 35.5,
  pixelTim: 39,
  eind: 42,
};

// De zinnen komen van de webpagina (docs/index.html), hoogstens ingekort.
export const ZINNEN = {
  haak: "Jij zegt wat je wil maken. *Claude regelt de rest.*",
  vraag: "Maak een filmpje van hoofdstuk 3.",
  filmpje: "Maak van je eigen lesmateriaal een *kort filmpje*.",
  vormen: "Een *kennisclip*, een *reel* of een *interactieve clip*.",
  tekening: "Een schema of een poster. *Jij* kiest hoe het getekend wordt.",
  nalezen: "Laat je tekst lezen door *de ogen van je studenten*.",
  // Toegevoegd, niet uit de bron: de knipoog dat deze clip zelf met de skills gemaakt is (dat klopt wel).
  meta: "En ja: *dit filmpje* is er ook zo één.",
};

export const URL = "timdams.github.io/TimsSkills";

// De slotkaart: alles waarmee deze clip echt gemaakt is.
export const TOOLS: string[] = ["Claude Code (Claude Opus 5.5)", "Remotion", "GSAP", "Muziek: zelf gegenereerd met code"];
