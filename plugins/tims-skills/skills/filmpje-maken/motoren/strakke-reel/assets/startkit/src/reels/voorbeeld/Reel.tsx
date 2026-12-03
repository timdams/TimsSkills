import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { LottieOp } from "../../motor/lottie";
import { REEL, sec } from "../../motor/reel";
import { AiLabel, Gereedschap } from "../../motor/slot";
import { Zin, toonZin } from "../../motor/tekst";
import { useGsap } from "../../motor/useGsap";
import { DUUR, EASE, FONT, KLEUR } from "../../stijl/thema";
import { FASE, TOOLS, ZINNEN } from "./tijdlijn";

export const DUUR_FRAMES = sec(FASE.eind);

// Sjabloon: haak, uitleg, slot. Elke scène is een eigen component met een eigen GSAP-tijdlijn; tijden
// in de tijdlijn tellen vanaf het begin van de scène. Vervang de beelden, hou de structuur.

const Haak: React.FC = () => {
  const scope = useGsap((tl) => {
    // De zin staat er vanaf frame 0 (de haak moet op de cover al leesbaar zijn); enkel het beeld beweegt.
    tl.fromTo(".icoon", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.lang, ease: EASE.beweeg }, 0.2);
    tl.to(".alles", { y: -60, opacity: 0, duration: DUUR.kort, ease: EASE.uit }, FASE.uitleg - FASE.haak - DUUR.kort);
  });
  return (
    <AbsoluteFill ref={scope}>
      <div className="alles" style={{ position: "absolute", inset: 0 }}>
        <svg width={REEL.breedte} height={REEL.hoogte} style={{ position: "absolute" }}>
          <circle className="icoon" cx={540} cy={560} r={170} fill="none" stroke={KLEUR.accent} strokeWidth={14} />
        </svg>
        <Zin id="haak" tekst={ZINNEN.haak} top={860} grootte={96} gewicht={900} />
      </div>
    </AbsoluteFill>
  );
};

const Uitleg: React.FC = () => {
  const d = FASE.slot - FASE.uitleg;
  const scope = useGsap((tl) => {
    tl.fromTo("#baan", { drawSVG: "0%" }, { drawSVG: "100%", duration: DUUR.lang, ease: EASE.beweeg }, 0.2);
    tl.set(".bol", { opacity: 1 }, 0.8);
    tl.to(".bol", { motionPath: { path: "#baan", align: "#baan", alignOrigin: [0.5, 0.5] }, duration: 1.6, ease: EASE.beweeg }, 0.8);
    toonZin(tl, "#u1", 0.4, d / 2);
    toonZin(tl, "#u2", d / 2 + 0.1, d);
  });
  return (
    <AbsoluteFill ref={scope}>
      <svg width={REEL.breedte} height={REEL.hoogte} style={{ position: "absolute", overflow: "visible" }}>
        <path id="baan" d="M160,900 C300,380 780,380 920,700" fill="none" stroke={KLEUR.lijn} strokeWidth={6} strokeLinecap="round" />
        <circle className="bol" r={34} fill={KLEUR.accent} style={{ opacity: 0 }} />
      </svg>
      <Sequence from={sec(2.4)} durationInFrames={40} layout="none">
        <LottieOp pad="lottie/puls.json" x={920} y={700} grootte={300} />
      </Sequence>
      <Zin id="u1" tekst={ZINNEN.uitleg1} />
      <Zin id="u2" tekst={ZINNEN.uitleg2} />
    </AbsoluteFill>
  );
};

const Slot: React.FC = () => {
  const scope = useGsap((tl) => {
    tl.from(".slot-kop", { yPercent: 40, opacity: 0, duration: DUUR.std, ease: EASE.in }, 0.1);
    tl.from(".slot-tool", { y: 30, opacity: 0, duration: DUUR.std, ease: EASE.in, stagger: 0.12 }, 0.35);
  });
  return (
    <AbsoluteFill ref={scope}>
      <Gereedschap tools={TOOLS} />
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: KLEUR.bg, fontFamily: FONT }}>
    <Sequence from={sec(FASE.haak)} durationInFrames={sec(FASE.uitleg - FASE.haak)} name="Haak">
      <Haak />
    </Sequence>
    <Sequence from={sec(FASE.uitleg)} durationInFrames={sec(FASE.slot - FASE.uitleg)} name="Uitleg">
      <Uitleg />
    </Sequence>
    <Sequence from={sec(FASE.slot)} durationInFrames={sec(FASE.eind - FASE.slot)} name="Slot">
      <Slot />
    </Sequence>
    <AiLabel />
  </AbsoluteFill>
);
