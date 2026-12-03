import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import { REEL, sec } from "../../motor/reel";
import { AiLabel, Gereedschap } from "../../motor/slot";
import { Zin, toonZin } from "../../motor/tekst";
import { SplitText, useGsap } from "../../motor/useGsap";
import { DUUR, EASE, FONT, HAND, KLEUR } from "../../stijl/thema";
import { schetsLijn, schetsOvaal, schetsRect } from "./schets";
import { FASE, TOOLS, URL, ZINNEN } from "./tijdlijn";

export const DUUR_FRAMES = sec(FASE.eind);

// Promoclip voor de webpagina: wat de skills kunnen, gemaakt met de skills zelf.
// Strak kader (Inter, rood van de pagina) met handgetekende lijnen in Caveat: de "mix".

const ZIN_TOP = 1060;
const ZIN_GROOTTE = 72;
const nadrukStijl: React.CSSProperties = { color: KLEUR.accent };
const svgProps = { width: REEL.breedte, height: REEL.hoogte, style: { position: "absolute" as const, overflow: "visible" } };

/** Label en titel bovenaan een scène, zoals de tegels op de webpagina. */
const Kop: React.FC<{ tag: string; titel: string }> = ({ tag, titel }) => (
  <div className="kop" style={{ position: "absolute", left: REEL.rand, top: 270, fontFamily: FONT }}>
    <div style={{ fontSize: 34, fontWeight: 700, color: KLEUR.accent, letterSpacing: "0.06em" }}>{tag}</div>
    <div style={{ fontSize: 84, fontWeight: 900, color: KLEUR.tekst, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{titel}</div>
  </div>
);

const Haak: React.FC = () => {
  const d = FASE.filmpje - FASE.haak;
  const scope = useGsap((tl) => {
    const split = SplitText.create("#vraag", { type: "words,chars" });
    tl.from(split.chars, { opacity: 0, duration: 0.01, stagger: 0.045 }, 0.4);
    tl.fromTo(".cursor", { opacity: 1 }, { opacity: 0, duration: 0.01, repeat: 7, yoyo: true, repeatDelay: 0.25 }, 0.2);
    tl.to(".alles", { y: -60, opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            position: "absolute",
            left: REEL.rand,
            top: 290,
            padding: "14px 30px",
            borderRadius: 999,
            border: `4px solid ${KLEUR.accent}`,
            color: KLEUR.accent,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 40,
          }}
        >
          Tims skills voor Claude
        </div>
        {/* Het chatvenster: de vraag typt zich */}
        <div
          style={{
            position: "absolute",
            left: REEL.rand,
            right: REEL.rand,
            top: 520,
            minHeight: 230,
            padding: "40px 44px",
            borderRadius: 36,
            backgroundColor: KLEUR.vlak,
            border: `3px solid ${KLEUR.lijn}`,
            boxShadow: "0 12px 40px rgba(0,0,0,0.06)",
            fontFamily: FONT,
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.2,
            color: KLEUR.tekst,
          }}
        >
          <div style={{ fontFamily: HAND, fontSize: 48, color: KLEUR.stil, marginBottom: 6 }}>jij typt:</div>
          <span id="vraag">{ZINNEN.vraag}</span>
          <span className="cursor" style={{ color: KLEUR.accent, fontWeight: 400 }}>
            |
          </span>
        </div>
        <Zin id="haak" tekst={ZINNEN.haak} top={880} grootte={84} gewicht={900} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const Filmpje: React.FC = () => {
  const d = FASE.vormen - FASE.filmpje;
  const scope = useGsap((tl) => {
    tl.from(".kop", { y: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0);
    tl.fromTo(".doc", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.lang, ease: EASE.beweeg, stagger: 0.05 }, 0.3);
    tl.from(".doc-label", { opacity: 0, duration: DUUR.std }, 1.0);
    tl.set(".pijl", { opacity: 1 }, 1.4);
    tl.fromTo(".pijl", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.std, ease: EASE.beweeg, stagger: 0.25 }, 1.4);
    tl.from(".speler", { scale: 0, transformOrigin: "50% 50%", duration: DUUR.std, ease: EASE.pop }, 2.0);
    tl.from(".play", { scale: 0, transformOrigin: "50% 50%", duration: DUUR.std, ease: EASE.pop }, 2.3);
    tl.fromTo(".balk", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0% 50%", duration: 3.2, ease: "none" }, 2.6);
    toonZin(tl, "#z-filmpje", 0.8, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  const lijnen = [0, 1, 2, 3, 4, 5].map((i) => schetsLijn(150, 610 + i * 42, i === 5 ? 280 : 350, 612 + i * 42, 30 + i, 3));
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <Kop tag="VIDEO" titel="Filmpje maken" />
        <svg {...svgProps}>
          <path className="doc" d={schetsRect(110, 530, 280, 380, 3)} fill="none" stroke={KLEUR.tekst} strokeWidth={5} strokeLinecap="round" />
          {lijnen.map((p, i) => (
            <path key={i} className="doc" d={p} fill="none" stroke={KLEUR.stil} strokeWidth={5} strokeLinecap="round" />
          ))}
          <path className="pijl" d={schetsLijn(420, 720, 610, 715, 11, 5)} fill="none" stroke={KLEUR.accent} strokeWidth={8} strokeLinecap="round" style={{ opacity: 0 }} />
          <path className="pijl" d="M580,690 L615,716 L582,742" fill="none" stroke={KLEUR.accent} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0 }} />
          <g className="speler">
            <rect x={640} y={590} width={340} height={250} rx={28} fill={KLEUR.tekst} />
            <polygon className="play" points="785,665 785,765 865,715" fill={KLEUR.vlak} />
            <rect x={670} y={805} width={280} height={10} rx={5} fill="#4a4640" />
            <rect className="balk" x={670} y={805} width={280} height={10} rx={5} fill={KLEUR.accent} />
          </g>
        </svg>
        <div className="doc-label" style={{ position: "absolute", left: 110, top: 925, width: 280, textAlign: "center", fontFamily: HAND, fontSize: 52, color: KLEUR.stil }}>
          jouw cursus
        </div>
        <Zin id="z-filmpje" tekst={ZINNEN.filmpje} top={ZIN_TOP} grootte={ZIN_GROOTTE} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const Vormen: React.FC = () => {
  const d = FASE.tekening - FASE.vormen;
  const scope = useGsap((tl) => {
    tl.from(".kop", { opacity: 0, duration: DUUR.kort }, 0);
    tl.from(".vorm", { scale: 0, transformOrigin: "50% 50%", duration: DUUR.std, ease: EASE.pop, stagger: 0.6 }, 0.3);
    tl.from(".vorm-label", { y: 20, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.6 }, 0.6);
    tl.to("#antwoord", { fill: KLEUR.accent, duration: DUUR.kort }, 3.2);
    tl.fromTo("#vinkje", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.std, ease: EASE.beweeg }, 3.4);
    toonZin(tl, "#z-vormen", 0.6, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  const label = (tekst: string, x: number) => (
    <div className="vorm-label" style={{ position: "absolute", left: x - 160, width: 320, top: 900, textAlign: "center", fontFamily: HAND, fontSize: 54, color: KLEUR.tekst }}>
      {tekst}
    </div>
  );
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <Kop tag="VIDEO" titel="Drie soorten" />
        <svg {...svgProps}>
          {/* Kennisclip: liggend */}
          <g className="vorm">
            <rect x={80} y={665} width={290} height={165} rx={18} fill={KLEUR.tekst} />
            <polygon points="208,722 208,772 250,747" fill={KLEUR.vlak} />
          </g>
          {/* Reel: staand */}
          <g className="vorm">
            <rect x={455} y={590} width={170} height={300} rx={24} fill="none" stroke={KLEUR.tekst} strokeWidth={8} />
            <rect x={485} y={640} width={110} height={18} rx={9} fill={KLEUR.accent} />
            <rect x={485} y={672} width={80} height={18} rx={9} fill={KLEUR.lijn} />
          </g>
          {/* Interactief: meerkeuzevraag */}
          <g className="vorm">
            <rect x={705} y={590} width={295} height={300} rx={24} fill={KLEUR.vlak} stroke={KLEUR.lijn} strokeWidth={4} />
            <rect x={735} y={625} width={180} height={16} rx={8} fill={KLEUR.tekst} />
            <rect x={735} y={670} width={235} height={52} rx={14} fill={KLEUR.zacht} />
            <rect id="antwoord" x={735} y={737} width={235} height={52} rx={14} fill={KLEUR.zacht} />
            <rect x={735} y={804} width={235} height={52} rx={14} fill={KLEUR.zacht} />
            <path id="vinkje" d="M925,763 L940,778 L962,748" fill="none" stroke={KLEUR.vlak} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        {label("kennisclip", 225)}
        {label("reel", 540)}
        {label("interactief", 852)}
        <Zin id="z-vormen" tekst={ZINNEN.vormen} top={ZIN_TOP} grootte={ZIN_GROOTTE} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const STIJLEN = [
  { beeld: "tekening-schets.png", naam: "schets" },
  { beeld: "tekening-potlood.png", naam: "potlood" },
  { beeld: "tekening-strak.png", naam: "strak" },
];

const Tekening: React.FC = () => {
  const d = FASE.nalezen - FASE.tekening;
  const scope = useGsap((tl) => {
    tl.from(".kop", { y: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0);
    tl.from(".kaart", { y: 60, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.2);
    STIJLEN.forEach((_, i) => {
      const t = 0.2 + i * 2.2;
      if (i > 0) {
        tl.fromTo(`.st-${i}`, { opacity: 0 }, { opacity: 1, duration: DUUR.std, ease: EASE.beweeg }, t);
        tl.to(`.lb-${i - 1}`, { y: -30, opacity: 0, duration: DUUR.kort, ease: EASE.uit }, t - 0.1);
      }
      tl.fromTo(`.lb-${i}`, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: DUUR.std, ease: EASE.in }, t + 0.2);
    });
    toonZin(tl, "#z-tekening", 0.8, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <Kop tag="BEELD" titel="Tekening maken" />
        <div
          className="kaart"
          style={{
            position: "absolute",
            left: 60,
            top: 470,
            width: 960,
            height: 448,
            borderRadius: 24,
            overflow: "hidden",
            backgroundColor: "#fff",
            border: `3px solid ${KLEUR.lijn}`,
            boxShadow: "0 12px 40px rgba(0,0,0,0.06)",
          }}
        >
          {STIJLEN.map((s, i) => (
            <Img key={s.naam} className={`st-${i}`} src={staticFile(s.beeld)} style={{ position: "absolute", inset: 0, width: 960, height: 448, opacity: i === 0 ? 1 : 0 }} />
          ))}
        </div>
        {STIJLEN.map((s, i) => (
          <div
            key={s.naam}
            className={`lb-${i}`}
            style={{ position: "absolute", left: 0, right: 0, top: 930, textAlign: "center", fontFamily: HAND, fontWeight: 700, fontSize: 70, color: KLEUR.accent, opacity: 0 }}
          >
            {s.naam}
          </div>
        ))}
        <Zin id="z-tekening" tekst={ZINNEN.tekening} top={ZIN_TOP + 20} grootte={ZIN_GROOTTE} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const LEZERS = ["Letterlijke lezer", "Haastige lezer", "Mazenzoeker"];
const KAART = { x: 60, y: 470, b: 600, h: 430 };
const FRASE = { x: KAART.x + 44, y: KAART.y + 165 };

const Nalezen: React.FC = () => {
  const d = FASE.meta - FASE.nalezen;
  const scope = useGsap((tl) => {
    tl.from(".kop", { y: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0);
    tl.from(".mail", { y: 60, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.2);
    tl.from(".lezer", { x: 60, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.25 }, 0.9);
    // De letterlijke lezer struikelt over "eind volgende week"
    tl.to(".lezer-0", { backgroundColor: KLEUR.accent, borderColor: KLEUR.accent, color: KLEUR.opAccent, duration: DUUR.kort }, 2.2);
    tl.fromTo("#frase-ovaal", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.lang, ease: EASE.beweeg }, 2.4);
    tl.from(".bel", { y: 20, opacity: 0, duration: DUUR.std, ease: EASE.in }, 2.9);
    // en de schrijver maakt het concreet
    tl.to([".frase-oud", "#frase-ovaal", ".bel"], { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, 4.5);
    tl.fromTo(".frase-nieuw", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: DUUR.std, ease: EASE.in }, 4.8);
    tl.to(".lezer-0", { backgroundColor: KLEUR.vlak, borderColor: KLEUR.lijn, color: KLEUR.tekst, duration: DUUR.std }, 4.8);
    toonZin(tl, "#z-nalezen", 0.8, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  const regel: React.CSSProperties = { position: "absolute", left: 44, fontSize: 38, fontWeight: 600, color: KLEUR.tekst, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0, fontFamily: FONT }}>
        <Kop tag="TEKST" titel="Tekst laten nalezen" />
        {/* Een mail aan studenten */}
        <div
          className="mail"
          style={{
            position: "absolute",
            left: KAART.x,
            top: KAART.y,
            width: KAART.b,
            height: KAART.h,
            borderRadius: 24,
            backgroundColor: KLEUR.vlak,
            border: `3px solid ${KLEUR.lijn}`,
            boxShadow: "0 12px 40px rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ ...regel, top: 40, color: KLEUR.stil }}>Beste studenten,</div>
          <div style={{ ...regel, top: 98 }}>Je kan je taak indienen tot</div>
          <div className="frase-oud" style={{ ...regel, top: 165, fontWeight: 800 }}>eind volgende week.</div>
          <div className="frase-nieuw" style={{ ...regel, top: 165, fontWeight: 800, color: KLEUR.accent, opacity: 0 }}>
            vrijdag 12 december, 18 u.
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", left: 44, top: 240 + i * 42, width: i === 3 ? 260 : 500, height: 14, borderRadius: 7, backgroundColor: KLEUR.lijn }} />
          ))}
        </div>
        <svg {...svgProps}>
          <path id="frase-ovaal" d={schetsOvaal(FRASE.x + 192, FRASE.y + 27, 212, 36, 7)} fill="none" stroke={KLEUR.accent} strokeWidth={7} strokeLinecap="round" />
        </svg>
        <div className="bel" style={{ position: "absolute", left: KAART.x + 20, top: KAART.y + KAART.h + 14, fontFamily: HAND, fontWeight: 700, fontSize: 60, color: KLEUR.accent, transform: "rotate(-2deg)" }}>
          welke dag? tot hoe laat?
        </div>
        {/* De lezers die meekijken */}
        {LEZERS.map((naam, i) => (
          <div
            key={naam}
            className={`lezer lezer-${i}`}
            style={{
              position: "absolute",
              left: 690,
              width: 330,
              top: 500 + i * 120,
              padding: "22px 26px",
              borderRadius: 999,
              backgroundColor: KLEUR.vlak,
              border: `3px solid ${KLEUR.lijn}`,
              color: KLEUR.tekst,
              fontSize: 32,
              fontWeight: 700,
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            {naam}
          </div>
        ))}
        <Zin id="z-nalezen" tekst={ZINNEN.nalezen} top={ZIN_TOP} grootte={ZIN_GROOTTE} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const Meta: React.FC = () => {
  const d = FASE.slot - FASE.meta;
  const scope = useGsap((tl) => {
    tl.from(".gsm", { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: DUUR.lang, ease: EASE.in }, 0);
    tl.fromTo("#omcirkel", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.lang, ease: EASE.beweeg }, 1.0);
    tl.from(".noot", { opacity: 0, x: 30, duration: DUUR.std, ease: EASE.in }, 1.8);
    toonZin(tl, "#z-meta", 0.4, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        {/* Een gsm die deze clip speelt: het beeld van de haak, in het klein */}
        <div
          className="gsm"
          style={{
            position: "absolute",
            left: 370,
            top: 330,
            width: 340,
            height: 604,
            borderRadius: 48,
            border: `12px solid ${KLEUR.tekst}`,
            backgroundColor: KLEUR.bg,
            overflow: "hidden",
            fontFamily: FONT,
          }}
        >
          <div style={{ position: "absolute", left: 26, top: 70, padding: "4px 12px", borderRadius: 999, border: `2px solid ${KLEUR.accent}`, color: KLEUR.accent, fontWeight: 800, fontSize: 14 }}>
            Tims skills voor Claude
          </div>
          <div style={{ position: "absolute", left: 26, right: 26, top: 150, height: 80, borderRadius: 14, backgroundColor: KLEUR.vlak, border: `2px solid ${KLEUR.lijn}` }} />
          <div style={{ position: "absolute", left: 26, right: 26, top: 280, fontWeight: 900, fontSize: 28, lineHeight: 1.12, color: KLEUR.tekst }}>
            Jij zegt wat je wil maken. <span style={{ color: KLEUR.accent }}>Claude regelt de rest.</span>
          </div>
        </div>
        <svg {...svgProps}>
          <path id="omcirkel" d={schetsOvaal(540, 632, 260, 380, 5)} fill="none" stroke={KLEUR.accent} strokeWidth={9} strokeLinecap="round" />
        </svg>
        <div className="noot" style={{ position: "absolute", left: 790, top: 330, fontFamily: HAND, fontWeight: 700, fontSize: 64, color: KLEUR.accent, transform: "rotate(-8deg)" }}>
          dit hier!
        </div>
        <Zin id="z-meta" tekst={ZINNEN.meta} top={ZIN_TOP} grootte={ZIN_GROOTTE + 8} gewicht={900} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const Slot: React.FC = () => {
  const scope = useGsap((tl) => {
    tl.from(".slot-kop", { yPercent: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.1);
    tl.from(".slot-tool", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.12 }, 0.35);
    tl.from(".url", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in }, 1.0);
  });
  return (
    <AbsoluteFill ref={scope}>
      <Gereedschap tools={TOOLS} />
      <div className="url" style={{ position: "absolute", left: REEL.rand, right: REEL.rand, top: 1110, fontFamily: FONT }}>
        <div style={{ fontFamily: HAND, fontSize: 56, color: KLEUR.stil }}>zelf proberen?</div>
        <div style={{ fontSize: 54, fontWeight: 800, color: KLEUR.accent }}>{URL}</div>
      </div>
    </AbsoluteFill>
  );
};

const scene = (naam: string, van: number, tot: number, inhoud: React.ReactNode) => (
  <Sequence from={sec(van)} durationInFrames={sec(tot - van)} name={naam}>
    {inhoud}
  </Sequence>
);

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: KLEUR.bg, fontFamily: FONT }}>
    <Audio src={staticFile("muziek.wav")} />
    {scene("Haak", FASE.haak, FASE.filmpje, <Haak />)}
    {scene("Filmpje", FASE.filmpje, FASE.vormen, <Filmpje />)}
    {scene("Vormen", FASE.vormen, FASE.tekening, <Vormen />)}
    {scene("Tekening", FASE.tekening, FASE.nalezen, <Tekening />)}
    {scene("Nalezen", FASE.nalezen, FASE.meta, <Nalezen />)}
    {scene("Meta", FASE.meta, FASE.slot, <Meta />)}
    {scene("Slot", FASE.slot, FASE.eind, <Slot />)}
    <AiLabel />
  </AbsoluteFill>
);
