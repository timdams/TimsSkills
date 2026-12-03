import React from "react";
import { FONT, KLEUR } from "../stijl/thema";
import { REEL } from "./reel";

// Twee verplichte onderdelen van elke reel: het AI-label (van frame 0 tot het einde) en de slotkaart
// met de tools. Zie SKILL.md, "Altijd".

/** EU-basisicoon "AI", letterlijk overgenomen uit de skill ai-label (assets/ai-label.svg). Niet natekenen. */
const AiIcoon: React.FC<{ grootte: number }> = ({ grootte }) => (
  <svg viewBox="89 100 366 366" width={grootte} height={grootte} style={{ flexShrink: 0 }}>
    <path fillRule="evenodd" d="M272.03,100.72c100.92,0,182.74,81.82,182.74,182.75s-81.82,182.74-182.74,182.74-182.75-81.82-182.75-182.74,81.82-182.75,182.75-182.75" />
    <g fill="#fff">
      <path d="M170.79,353.74c-1.08,0-2.05-.43-2.92-1.31-.88-.87-1.31-1.84-1.31-2.92,0-.67.07-1.27.2-1.81l47.34-129.32c.4-1.48,1.24-2.79,2.52-3.93,1.27-1.14,3.05-1.71,5.34-1.71h29.81c2.28,0,4.06.57,5.34,1.71,1.27,1.14,2.11,2.45,2.52,3.93l47.14,129.32c.27.54.4,1.14.4,1.81,0,1.08-.44,2.05-1.31,2.92s-1.91,1.31-3.12,1.31h-24.78c-2.01,0-3.52-.5-4.53-1.51-1.01-1.01-1.65-1.91-1.91-2.72l-7.86-20.55h-53.78l-7.65,20.55c-.27.81-.88,1.71-1.81,2.72-.94,1.01-2.55,1.51-4.83,1.51h-24.78ZM218.13,299.96h37.47l-18.93-53.18-18.53,53.18Z" />
      <path d="M328.11,353.74c-1.48,0-2.69-.47-3.63-1.41-.94-.94-1.41-2.15-1.41-3.63v-130.93c0-1.48.47-2.68,1.41-3.63s2.15-1.41,3.63-1.41h26.99c1.48,0,2.68.47,3.63,1.41.94.94,1.41,2.15,1.41,3.63v130.93c0,1.48-.47,2.69-1.41,3.63-.94.94-2.15,1.41-3.63,1.41h-26.99Z" />
    </g>
  </svg>
);

/**
 * EU-icoon met "Gemaakt met AI" op een witte pil, links net boven de zone van Instagram. Zonder
 * animatie, zodat ook frame 0 en het coverbeeld het tonen. Als laatste element van de reel, boven alles.
 */
export const AiLabel: React.FC<{ tekst?: string }> = ({ tekst = "Gemaakt met AI" }) => (
  <div
    style={{
      position: "absolute",
      left: REEL.aiLabel.x,
      top: REEL.aiLabel.y,
      height: REEL.aiLabel.hoogte,
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "0 30px 0 9px",
      borderRadius: REEL.aiLabel.hoogte / 2,
      backgroundColor: "rgba(255,255,255,0.94)",
      boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 34,
      color: "#4D4D4D",
      zIndex: 1000,
    }}
  >
    <AiIcoon grootte={52} />
    <span>{tekst}</span>
  </div>
);

/**
 * De inhoud van de slotkaart: "Gemaakt met" en een regel per tool. Zonder achtergrond, zodat elk thema
 * zijn eigen vlak eronder legt. De klassen "slot-kop" en "slot-tool" zijn er om te animeren.
 */
export const Gereedschap: React.FC<{ tools: string[]; kleur?: string; kop?: React.ReactNode }> = ({
  tools,
  kleur = KLEUR.tekst,
  kop = "Gemaakt met",
}) => (
  <div style={{ position: "absolute", left: REEL.rand, right: REEL.rand, top: 520, fontFamily: FONT, color: kleur }}>
    <div className="slot-kop" style={{ fontSize: 104, fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1, marginBottom: 56 }}>
      {kop}
    </div>
    {tools.map((t, i) => (
      <div key={i} className="slot-tool" style={{ fontSize: 50, fontWeight: 500, lineHeight: 1.5 }}>
        {t}
      </div>
    ))}
  </div>
);
