// Voorbeeld van een interactieve kennisclip: elke bouwsteen één keer. Pas aan en draai `npm run bouw`.
// Formaat en regels: references/clip-formaat.md in de skill interactieve-kennisclip.

const VERDUBBEL = ["function verdubbel(getal) {", "  return getal * 2;", "}"];

export default {
  titel: "Een functie die iets teruggeeft",
  taal: "nl",
  // Extra bestanden die mee moeten naar speler/ (fonts, prenten), t.o.v. deze map.
  bestanden: [],

  scenes: [
    { type: "titel", kicker: "Programmeren · Functies", titel: "Een functie die iets teruggeeft", ondertitel: "Doorklikken, zelf voorspellen, code kopiëren" },

    {
      type: "opsomming",
      titel: "Wat je zo ziet",
      punten: [{ tekst: "Een functie krijgt een **parameter**" }, { tekst: "Ze geeft een **resultaat** terug", code: "return" }, { tekst: "Jij **vangt** dat resultaat op" }],
    },

    {
      type: "code",
      bestand: "verdubbel.js",
      regels: VERDUBBEL,
      notities: [
        { regel: 1, token: "getal", tekst: "De parameter: wat de functie nodig heeft" },
        { regel: 2, token: "return", tekst: "return geeft het resultaat terug" },
      ],
    },

    {
      type: "code",
      bestand: "verdubbel.js",
      vanVorige: true,
      regels: [...VERDUBBEL, "", "const uitkomst = verdubbel(21);", "console.log(uitkomst);"],
      notities: [{ regel: 5, token: "verdubbel(21)", tekst: "Vang het resultaat op in een variabele" }],
      uitvoer: "42",
    },

    {
      type: "vraag",
      vraag: "Wat verschijnt er op het scherm?",
      code: { bestand: "verdubbel.js", regels: [...VERDUBBEL, "", "verdubbel(5);", 'console.log("klaar");'] },
      keuzes: ["10 en dan klaar", "Enkel klaar", "Enkel 10"],
      juist: 1,
      antwoord: "Enkel klaar: niemand doet iets met de 10",
    },

    {
      type: "code",
      bestand: "verdubbel.js",
      vanVorige: true,
      regels: [...VERDUBBEL, "", "const x = verdubel(3);"],
      uitvoer: "ReferenceError: verdubel is not defined",
      fout: { regel: 5, token: "verdubel" },
      uitvoerOpNotitie: 0,
      notities: [{ regel: 5, token: "verdubel", tekst: "Een tikfout: die functie bestaat niet" }],
    },

    // Eigen scène: vrije HTML en een functie met tweens (één stap). `klasse` leent de lay-out van een kerncijfer.
    {
      type: "eigen",
      klasse: "scene-kerncijfer",
      duur: 4.5,
      html: '<div class="kernrij"><div class="kernwaarde">1</div></div><div class="kernlabel">ding per functie, met een naam die zegt wat ze doet</div>',
      anim: (tl, t0, id) => {
        tl.fromTo(`${id} .kernwaarde`, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)" }, t0 + 0.35);
        tl.fromTo(`${id} .kernlabel`, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.65, ease: "back.out(1.3)" }, t0 + 0.8);
      },
    },
  ],
};
