// <naam> - <in één zin: wat toont deze tekening>
// Opnieuw maken: node tekening.js   (vanuit deze map of met het volledige pad)
const { maakTekening } = require('../_motor/teken');

const t = maakTekening({
  breedte: 1920, hoogte: 1080,            // zie "Formaat" in references/api.md
  stijl: 'potlood',                       // schets | potlood | strak, zoals de gebruiker koos
  kleuren: {                              // ALTIJD de kleuren van de gebruiker, nooit zelf verzinnen
    inkt: '#______',
    accent: '#______',
    // extra: ['#______'],                // enkel als de gebruiker meer kleuren koos
  },
  // bijsturen op vraag van de gebruiker (references/stijlen.md):
  // wiebel: 0.6, dikte: 3, vulling: 'egaal', letter: 'hand',
});

// ---------- links ----------
t.vak(260, 380, 420, 240, { tekst: ['wat er', 'binnenkomt'] });

// ---------- pijl ----------
// stop de pijl kort voor het volgende vak, zodat de punt niets raakt
t.pijl(700, 500, 1200, 500, { kleur: 'accent', dik: true });
t.notitie(950, 460, 'wat er gebeurt');

// ---------- rechts: waar de tekening over gaat ----------
t.vak(1220, 380, 440, 240, { soort: 'accent', tekst: ['wat eruit', 'komt'], vet: true });

t.bewaar('tekening');
