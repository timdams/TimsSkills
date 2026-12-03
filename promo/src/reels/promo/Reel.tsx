import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import { REEL, sec } from "../../motor/reel";
import { AiLabel, Gereedschap } from "../../motor/slot";
import { Zin, toonZin } from "../../motor/tekst";
import { SplitText, useGsap } from "../../motor/useGsap";
import { DUUR, EASE, FONT, KLEUR, MONO, PIXEL } from "../../stijl/thema";
import { FASE, TOOLS, URL, ZINNEN } from "./tijdlijn";

export const DUUR_FRAMES = sec(FASE.eind);

// Promoclip voor de webpagina: wat de skills kunnen, gemaakt met de skills zelf.
// Tim-merk (de werkplaats): blauwe strip bovenaan, zachte tegels zoals op de pagina, IBM Plex,
// oranje enkel voor vlakken en lijnen, en pixel-Tim als slot.

const ZIN_TOP = 1060;
const ZIN_GROOTTE = 72;
const STRIP_H = 290;
const nadrukStijl: React.CSSProperties = { color: KLEUR.accent };
const svgProps = { width: REEL.breedte, height: REEL.hoogte, style: { position: "absolute" as const, overflow: "visible" } };

/** Een tegel zoals op de webpagina: wit, zachte rand, blauwe bovenrand, zachte schaduw. */
const tegel: React.CSSProperties = {
  backgroundColor: KLEUR.vlak,
  border: `3px solid ${KLEUR.lijn}`,
  borderTop: `10px solid ${KLEUR.accent}`,
  borderRadius: 28,
  boxShadow: "0 3px 6px rgba(11,31,58,0.08), 0 18px 48px rgba(0,85,170,0.10)",
  boxSizing: "border-box",
};

/** Ellips als pad, zodat drawSVG ze kan tekenen. */
const ovaal = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0`;

/** Pixel-Tim op een wit plaatje, zoals in de strip van de site. */
const PixelTim: React.FC<{ hoogte: number; className?: string; style?: React.CSSProperties }> = ({ hoogte, className, style }) => (
  <Img
    className={className}
    src={staticFile("pixel-tim.svg")}
    style={{ height: hoogte, width: (hoogte * 24) / 44, imageRendering: "pixelated", ...style }}
  />
);

/** De Tim-strip van de werkplaats, op reelmaat. Blijft staan tot pixel-Tim komt. */
const Strip: React.FC = () => {
  const scope = useGsap((tl) => {
    tl.from(".strip", { yPercent: -100, duration: DUUR.lang, ease: EASE.in }, 0.1);
    tl.from(".strip-inhoud > *", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.12 }, 0.5);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div
        className="strip"
        style={{ position: "absolute", left: 0, right: 0, top: 0, height: STRIP_H, backgroundColor: KLEUR.accent, borderBottom: `7px solid ${KLEUR.tekst}` }}
      >
        <div className="strip-inhoud" style={{ position: "absolute", left: 60, right: 60, bottom: 34, display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ backgroundColor: KLEUR.vlak, padding: "6px 10px", border: `3px solid ${KLEUR.tekst}`, display: "flex" }}>
            <PixelTim hoogte={66} />
          </div>
          <div style={{ fontFamily: PIXEL, fontSize: 52, color: KLEUR.vlak, letterSpacing: "0.06em" }}>TIM DAMS</div>
          <div style={{ fontFamily: MONO, fontSize: 36, color: KLEUR.oranjeLicht }}>/ werkplaats</div>
          <div
            style={{
              marginLeft: "auto",
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 34,
              color: KLEUR.accent,
              backgroundColor: KLEUR.vlak,
              border: `3px solid ${KLEUR.tekst}`,
              padding: "6px 18px",
            }}
          >
            Skills
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Label en titel bovenaan een scène, zoals de tegels op de webpagina. */
const Kop: React.FC<{ tag: string; titel: string }> = ({ tag, titel }) => (
  <div className="kop" style={{ position: "absolute", left: REEL.rand, top: 340 }}>
    <div
      style={{
        display: "inline-block",
        fontFamily: MONO,
        fontSize: 30,
        fontWeight: 600,
        color: KLEUR.accent,
        backgroundColor: KLEUR.zacht,
        padding: "4px 22px",
        borderRadius: 999,
        letterSpacing: "0.08em",
        marginBottom: 10,
      }}
    >
      {tag}
    </div>
    <div style={{ fontFamily: FONT, fontSize: 84, fontWeight: 700, color: KLEUR.tekst, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{titel}</div>
  </div>
);

const Haak: React.FC = () => {
  const d = FASE.filmpje - FASE.haak;
  const scope = useGsap((tl) => {
    tl.from(".naam", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.6);
    tl.from(".chat", { y: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.7);
    const split = SplitText.create("#vraag", { type: "words,chars" });
    tl.from(split.chars, { opacity: 0, duration: 0.01, stagger: 0.04 }, 1.0);
    tl.fromTo(".cursor", { opacity: 1 }, { opacity: 0, duration: 0.01, repeat: 7, yoyo: true, repeatDelay: 0.25 }, 0.8);
    tl.to(".alles", { y: -60, opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <div
          className="naam"
          style={{
            position: "absolute",
            left: REEL.rand,
            top: 360,
            padding: "8px 28px",
            borderRadius: 999,
            backgroundColor: KLEUR.zacht,
            color: KLEUR.accent,
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 38,
          }}
        >
          Tims skills voor Claude
        </div>
        {/* Het chatvenster: de vraag typt zich */}
        <div
          className="chat"
          style={{
            ...tegel,
            position: "absolute",
            left: REEL.rand,
            right: REEL.rand,
            top: 480,
            minHeight: 240,
            padding: "36px 44px",
            fontFamily: FONT,
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.2,
            color: KLEUR.tekst,
          }}
        >
          <div style={{ fontFamily: MONO, fontSize: 34, color: KLEUR.stil, marginBottom: 12 }}>jij typt:</div>
          <span id="vraag">{ZINNEN.vraag}</span>
          <span className="cursor" style={{ display: "inline-block", width: 26, height: 56, marginLeft: 6, verticalAlign: "-8px", backgroundColor: KLEUR.oranje }} />
        </div>
        <Zin id="haak" tekst={ZINNEN.haak} top={850} grootte={84} gewicht={700} nadruk={nadrukStijl} />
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
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <Kop tag="VIDEO" titel="Filmpje maken" />
        <svg {...svgProps}>
          <rect className="doc" x={110} y={580} width={280} height={340} rx={18} fill={KLEUR.vlak} stroke={KLEUR.tekst} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} className="doc" x1={150} y1={640 + i * 42} x2={i === 5 ? 280 : 350} y2={640 + i * 42} stroke={i === 0 ? KLEUR.accent : KLEUR.stil} strokeWidth={i === 0 ? 9 : 6} strokeLinecap="round" />
          ))}
          <line className="pijl" x1={425} y1={745} x2={600} y2={745} stroke={KLEUR.oranje} strokeWidth={9} strokeLinecap="round" style={{ opacity: 0 }} />
          <path className="pijl" d="M572,717 L604,745 L572,773" fill="none" stroke={KLEUR.oranje} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0 }} />
          <g className="speler">
            <rect x={640} y={620} width={340} height={250} rx={28} fill={KLEUR.tekst} />
            <polygon className="play" points="785,695 785,795 865,745" fill={KLEUR.vlak} />
            <rect x={670} y={835} width={280} height={10} rx={5} fill={KLEUR.stil} />
            <rect className="balk" x={670} y={835} width={280} height={10} rx={5} fill={KLEUR.oranje} />
          </g>
        </svg>
        <div className="doc-label" style={{ position: "absolute", left: 90, top: 940, width: 320, textAlign: "center", fontFamily: MONO, fontSize: 38, color: KLEUR.stil }}>
          jouw cursus
        </div>
        <Zin id="z-filmpje" tekst={ZINNEN.filmpje} top={ZIN_TOP} grootte={ZIN_GROOTTE} gewicht={700} nadruk={nadrukStijl} />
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
    tl.to("#antwoord", { fill: KLEUR.oranje, duration: DUUR.kort }, 3.2);
    tl.fromTo("#vinkje", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.std, ease: EASE.beweeg }, 3.4);
    toonZin(tl, "#z-vormen", 0.6, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  const label = (tekst: string, x: number) => (
    <div className="vorm-label" style={{ position: "absolute", left: x - 170, width: 340, top: 945, textAlign: "center", fontFamily: MONO, fontWeight: 600, fontSize: 38, color: KLEUR.tekst }}>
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
            <rect x={80} y={695} width={290} height={165} rx={18} fill={KLEUR.tekst} />
            <polygon points="208,752 208,802 250,777" fill={KLEUR.vlak} />
          </g>
          {/* Reel: staand */}
          <g className="vorm">
            <rect x={455} y={620} width={170} height={300} rx={24} fill={KLEUR.vlak} stroke={KLEUR.tekst} strokeWidth={8} />
            <rect x={485} y={670} width={110} height={18} rx={9} fill={KLEUR.accent} />
            <rect x={485} y={702} width={80} height={18} rx={9} fill={KLEUR.lijn} />
          </g>
          {/* Interactief: meerkeuzevraag */}
          <g className="vorm">
            <rect x={705} y={620} width={295} height={300} rx={24} fill={KLEUR.vlak} stroke={KLEUR.lijn} strokeWidth={4} />
            <rect x={705} y={620} width={295} height={14} rx={7} fill={KLEUR.accent} />
            <rect x={735} y={655} width={180} height={16} rx={8} fill={KLEUR.tekst} />
            <rect x={735} y={700} width={235} height={52} rx={14} fill={KLEUR.zacht} />
            <rect id="antwoord" x={735} y={767} width={235} height={52} rx={14} fill={KLEUR.zacht} />
            <rect x={735} y={834} width={235} height={52} rx={14} fill={KLEUR.zacht} />
            <path id="vinkje" d="M925,793 L940,808 L962,778" fill="none" stroke={KLEUR.tekst} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        {label("kennisclip", 225)}
        {label("reel", 540)}
        {label("interactief", 852)}
        <Zin id="z-vormen" tekst={ZINNEN.vormen} top={ZIN_TOP} grootte={ZIN_GROOTTE} gewicht={700} nadruk={nadrukStijl} />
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
        <div className="kaart" style={{ ...tegel, position: "absolute", left: 60, top: 520, width: 960, height: 448, overflow: "hidden" }}>
          {STIJLEN.map((s, i) => (
            <Img key={s.naam} className={`st-${i}`} src={staticFile(s.beeld)} style={{ position: "absolute", left: 0, top: -10, width: 954, height: 445, opacity: i === 0 ? 1 : 0 }} />
          ))}
        </div>
        {STIJLEN.map((s, i) => (
          <div
            key={s.naam}
            className={`lb-${i}`}
            style={{ position: "absolute", left: 0, right: 0, top: 985, textAlign: "center", fontFamily: MONO, fontWeight: 600, fontSize: 52, color: KLEUR.accent, opacity: 0 }}
          >
            {s.naam}
          </div>
        ))}
        <Zin id="z-tekening" tekst={ZINNEN.tekening} top={ZIN_TOP + 20} grootte={ZIN_GROOTTE} gewicht={700} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const LEZERS = ["Letterlijke lezer", "Haastige lezer", "Mazenzoeker"];
const KAART = { x: 60, y: 510, b: 600, h: 420 };
const FRASE = { x: KAART.x + 44, y: KAART.y + 160 };

const Nalezen: React.FC = () => {
  const d = FASE.meta - FASE.nalezen;
  const scope = useGsap((tl) => {
    tl.from(".kop", { y: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0);
    tl.from(".mail", { y: 60, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.2);
    tl.from(".lezer", { x: 60, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.25 }, 0.9);
    // De letterlijke lezer struikelt over "eind volgende week"
    tl.to(".lezer-0", { backgroundColor: KLEUR.oranje, borderColor: KLEUR.tekst, duration: DUUR.kort }, 2.2);
    tl.fromTo("#frase-ovaal", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.lang, ease: EASE.beweeg }, 2.4);
    tl.from(".bel", { y: 20, opacity: 0, duration: DUUR.std, ease: EASE.in }, 2.9);
    // en de schrijver maakt het concreet
    tl.to([".frase-oud", "#frase-ovaal", ".bel"], { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, 4.5);
    tl.fromTo(".frase-nieuw", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: DUUR.std, ease: EASE.in }, 4.8);
    tl.to(".lezer-0", { backgroundColor: KLEUR.vlak, borderColor: KLEUR.lijn, duration: DUUR.std }, 4.8);
    toonZin(tl, "#z-nalezen", 0.8, d);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  const regel: React.CSSProperties = { position: "absolute", left: 44, fontSize: 38, fontWeight: 600, color: KLEUR.tekst, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0, fontFamily: FONT }}>
        <Kop tag="TEKST" titel="Tekst laten nalezen" />
        {/* Een mail aan studenten */}
        <div className="mail" style={{ ...tegel, position: "absolute", left: KAART.x, top: KAART.y, width: KAART.b, height: KAART.h }}>
          <div style={{ ...regel, top: 32, color: KLEUR.stil }}>Beste studenten,</div>
          <div style={{ ...regel, top: 90 }}>Je kan je taak indienen tot</div>
          <div className="frase-oud" style={{ ...regel, top: 150, fontWeight: 700 }}>eind volgende week.</div>
          <div className="frase-nieuw" style={{ ...regel, top: 150, fontWeight: 700, color: KLEUR.accent, opacity: 0 }}>
            vrijdag 12 december, 18 u.
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", left: 44, top: 230 + i * 42, width: i === 3 ? 260 : 500, height: 14, borderRadius: 7, backgroundColor: KLEUR.lijn }} />
          ))}
        </div>
        <svg {...svgProps}>
          <path id="frase-ovaal" d={ovaal(FRASE.x + 188, FRASE.y + 27, 215, 40)} fill="none" stroke={KLEUR.oranje} strokeWidth={7} strokeLinecap="round" />
        </svg>
        <div
          className="bel"
          style={{
            position: "absolute",
            left: KAART.x + 20,
            top: KAART.y + KAART.h + 18,
            padding: "8px 22px",
            backgroundColor: KLEUR.vlak,
            border: `4px solid ${KLEUR.oranje}`,
            borderRadius: 14,
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 40,
            color: KLEUR.tekst,
            transform: "rotate(-2deg)",
          }}
        >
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
              top: 540 + i * 120,
              padding: "22px 20px",
              borderRadius: 999,
              backgroundColor: KLEUR.vlak,
              border: `3px solid ${KLEUR.lijn}`,
              color: KLEUR.tekst,
              fontSize: 31,
              fontWeight: 700,
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            {naam}
          </div>
        ))}
        <Zin id="z-nalezen" tekst={ZINNEN.nalezen} top={ZIN_TOP} grootte={ZIN_GROOTTE} gewicht={700} nadruk={nadrukStijl} />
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
            top: 380,
            width: 340,
            height: 590,
            borderRadius: 48,
            border: `12px solid ${KLEUR.tekst}`,
            backgroundColor: KLEUR.bg,
            overflow: "hidden",
            fontFamily: FONT,
          }}
        >
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 92, backgroundColor: KLEUR.accent, borderBottom: `3px solid ${KLEUR.tekst}` }}>
            <div style={{ position: "absolute", left: 22, bottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ backgroundColor: KLEUR.vlak, padding: "2px 4px", display: "flex" }}>
                <PixelTim hoogte={24} />
              </div>
              <span style={{ fontFamily: PIXEL, fontSize: 18, color: KLEUR.vlak }}>TIM DAMS</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 26, top: 122, padding: "3px 12px", borderRadius: 999, backgroundColor: KLEUR.zacht, color: KLEUR.accent, fontFamily: MONO, fontWeight: 600, fontSize: 13 }}>
            Tims skills voor Claude
          </div>
          <div style={{ position: "absolute", left: 26, right: 26, top: 170, height: 84, borderRadius: 12, backgroundColor: KLEUR.vlak, border: `2px solid ${KLEUR.lijn}`, borderTop: `5px solid ${KLEUR.accent}` }} />
          <div style={{ position: "absolute", left: 26, right: 26, top: 290, fontWeight: 700, fontSize: 28, lineHeight: 1.12, color: KLEUR.tekst }}>
            Jij zegt wat je wil maken. <span style={{ color: KLEUR.accent }}>Claude regelt de rest.</span>
          </div>
        </div>
        <svg {...svgProps}>
          <path id="omcirkel" d={ovaal(540, 675, 255, 370)} fill="none" stroke={KLEUR.oranje} strokeWidth={9} strokeLinecap="round" />
        </svg>
        <div
          className="noot"
          style={{
            position: "absolute",
            left: 770,
            top: 380,
            padding: "8px 20px",
            backgroundColor: KLEUR.oranje,
            border: `3px solid ${KLEUR.tekst}`,
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 44,
            color: KLEUR.tekst,
            transform: "rotate(-6deg)",
          }}
        >
          dit hier!
        </div>
        <Zin id="z-meta" tekst={ZINNEN.meta} top={ZIN_TOP} grootte={ZIN_GROOTTE + 8} gewicht={700} nadruk={nadrukStijl} />
      </div>
    </AbsoluteFill>
  );
};

const Slot: React.FC = () => {
  const d = FASE.pixelTim - FASE.slot;
  const scope = useGsap((tl) => {
    tl.from(".slot-kop", { yPercent: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.1);
    tl.from(".slot-tool", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.12 }, 0.35);
    tl.from(".url", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in }, 1.0);
    tl.to(".alles", { opacity: 0, duration: DUUR.kort, ease: EASE.uit }, d - DUUR.kort);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <Gereedschap tools={TOOLS} />
        <div className="url" style={{ position: "absolute", left: REEL.rand, right: REEL.rand, top: 1110 }}>
          <div style={{ fontFamily: MONO, fontSize: 40, color: KLEUR.stil, marginBottom: 6 }}>zelf proberen?</div>
          <div style={{ fontFamily: MONO, fontSize: 50, fontWeight: 700, color: KLEUR.accent }}>{URL}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Het slot: pixel-Tim landt in pixelstapjes op Tim-blauw, en TIM DAMS typt zich. */
const PIXEL_MAAT = 12; // één pixel van pixel-Tim in beeld
const PixelSlot: React.FC = () => {
  const scope = useGsap((tl) => {
    const opRaster = { y: (v: string) => `${Math.round(parseFloat(v) / PIXEL_MAAT) * PIXEL_MAAT}px` };
    tl.from(".blauw", { opacity: 0, duration: DUUR.kort, ease: EASE.beweeg }, 0);
    tl.from(".plaat", { scale: 0, transformOrigin: "50% 100%", duration: DUUR.std, ease: EASE.pop }, 0.15);
    tl.from(".tim", { y: -900, duration: 0.8, ease: "bounce.out", modifiers: opRaster }, 0.35);
    // een sprongetje van blijdschap
    tl.to(".tim", { y: -48, duration: 0.16, ease: "steps(4)", yoyo: true, repeat: 1 }, 1.35);
    const split = SplitText.create("#woordmerk", { type: "chars" });
    tl.from(split.chars, { opacity: 0, duration: 0.01, stagger: 0.07 }, 1.0);
    tl.from(".werkplaats", { y: 24, opacity: 0, duration: DUUR.std, ease: EASE.in }, 1.7);
    tl.from(".eind-url", { y: 24, opacity: 0, duration: DUUR.std, ease: EASE.in }, 1.9);
  });
  const hoogte = 44 * PIXEL_MAAT;
  return (
    <AbsoluteFill ref={scope}>
      <div className="blauw" style={{ position: "absolute", inset: 0, backgroundColor: KLEUR.accent }} />
      <div
        className="plaat"
        style={{
          position: "absolute",
          left: 540 - 190,
          top: 330,
          width: 380,
          height: 640,
          backgroundColor: KLEUR.vlak,
          border: `6px solid ${KLEUR.tekst}`,
          boxShadow: `16px 16px 0 ${KLEUR.tekst}`,
          overflow: "hidden",
        }}
      >
        <PixelTim className="tim" hoogte={hoogte} style={{ position: "absolute", left: 190 - (24 * PIXEL_MAAT) / 2, top: 640 - hoogte - 36 }} />
      </div>
      <div id="woordmerk" style={{ position: "absolute", left: 0, right: 0, top: 1010, textAlign: "center", fontFamily: PIXEL, fontSize: 112, color: KLEUR.vlak, letterSpacing: "0.06em" }}>
        TIM DAMS
      </div>
      <div className="werkplaats" style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", fontFamily: MONO, fontSize: 48, color: KLEUR.oranjeLicht }}>
        / werkplaats
      </div>
      <div className="eind-url" style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", fontFamily: MONO, fontWeight: 600, fontSize: 42, color: KLEUR.vlak }}>
        {URL}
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
    {scene("Slot", FASE.slot, FASE.pixelTim, <Slot />)}
    {scene("Strip", FASE.haak, FASE.pixelTim, <Strip />)}
    {scene("Pixel-Tim", FASE.pixelTim, FASE.eind, <PixelSlot />)}
    <AiLabel />
  </AbsoluteFill>
);
