// Maten van een staande reel (1080x1920, 30 fps). Instagram legt bovenaan de accountnaam en onderaan
// het bijschrift en de knoppen over het beeld; rechts onderaan staan de knoppen.
export const REEL = {
  breedte: 1080,
  hoogte: 1920,
  fps: 30,
  maxSeconden: 60, // een story knipt daar; de slotkaart telt mee
  rand: 90, // linker- en rechtermarge voor tekst
  boven: 250, // y: hierboven niets
  ondertitelTop: 1150, // y: begin van het leesvak voor ondertitels
  leesvakEinde: 1390, // y: tekst en beeld blijven hierboven
  aiLabel: { x: 60, y: 1410, hoogte: 70 }, // het AI-label, net boven de zone van Instagram
  onder: 1500, // y: hieronder niets (onderste 420 px)
};

export const sec = (s: number) => Math.round(s * REEL.fps);
