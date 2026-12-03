import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { POP, venster, voortgang } from "./anim";
import { HAND, MONO, MONO_BREEDTE, SANS, handBreedte } from "./fonts";
import { C } from "./kleuren";
import { PROJECT } from "./project";
import { Ruw, ellips, lijn, rechthoek, type Vak } from "./ruw";
import { Opmaak } from "./tekst";
import { Verteller } from "./verteller";

// Gedeeld door alle staande reels (1080x1920). Bovenaan ±250 px en onderaan ±420 px blijven leeg
// voor de naam, het bijschrift en de knoppen van Instagram.
const MET_VERTELLER = PROJECT.verteller !== null;

// Afgestemd op een verteller van ongeveer 3 op 4. Een andere afbeelding: x, hoogte en de staart
// van de ballon (STAART) bijstellen.
export const REEL_VERTELLER = { x: 34, y: 330, hoogte: 240 };
// Met een verteller staat de ballon rechts van hem, zonder verteller over de hele breedte.
export const REEL_BALLON: Vak = MET_VERTELLER
  ? { x: 250, y: 270, w: 750, h: 290 }
  : { x: 80, y: 270, w: 920, h: 290 };

/** Eén tekst in de ballon. `*nadruk*` en `` `code` `` mogen. */
export type ReelTekst = { van: number; tot: number; regels: string[] };

const BALLON_VORM = rechthoek(REEL_BALLON.x, REEL_BALLON.y, REEL_BALLON.w, REEL_BALLON.h, {
  fill: C.WHITE,
  fillStyle: "solid",
  strokeWidth: 2.6,
  roughness: 1.6,
  bowing: 1.2,
  seed: 500,
});
const STAART = lijn(REEL_BALLON.x, REEL_BALLON.y + 185, REEL_VERTELLER.x + 188, REEL_VERTELLER.y + 72, {
  strokeWidth: 2.6,
  roughness: 1.6,
  seed: 501,
});
const BALLON_GROOTTE = 56;
const REGELHOOGTE = BALLON_GROOTTE * 1.18;

/**
 * De ballon, met de verteller ernaast als PROJECT.verteller ingevuld is.
 * Hoogstens 4 regels per tekst, van ±29 tekens met verteller en ±36 zonder.
 */
export const VertellerBallon: React.FC<{ teksten: ReelTekst[]; van: number; tot: number }> = ({
  teksten,
  van,
  tot,
}) => {
  const f = useCurrentFrame();
  const zicht = venster(f, van, tot, 12);
  if (zicht <= 0) return null;
  const wiebel = Math.sin(f / 6) * 3;

  return (
    <AbsoluteFill style={{ opacity: zicht }}>
      {MET_VERTELLER ? (
        <>
          <Verteller x={REEL_VERTELLER.x} y={REEL_VERTELLER.y + wiebel} hoogte={REEL_VERTELLER.hoogte} />
          <Ruw vorm={STAART} />
        </>
      ) : null}
      <Ruw vorm={BALLON_VORM} />
      {teksten.map((t, i) => {
        const o = venster(f, t.van, t.tot, 10);
        if (o <= 0) return null;
        const hoogte = t.regels.length * REGELHOOGTE;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: REEL_BALLON.x + 40,
              width: REEL_BALLON.w - 80,
              top: REEL_BALLON.y + REEL_BALLON.h / 2 - hoogte / 2,
              fontFamily: HAND,
              fontSize: BALLON_GROOTTE,
              fontWeight: 700,
              lineHeight: `${REGELHOOGTE}px`,
              color: C.GRAY,
              opacity: o,
            }}
          >
            {t.regels.map((r, j) => (
              <div key={j} style={{ opacity: voortgang(f, t.van + j * 6, 10) }}>
                <Opmaak tekst={r} grootte={BALLON_GROOTTE} />
              </div>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const HAAK_REGEL = 90;
const haakRegel: React.CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  textAlign: "center",
  fontFamily: HAND,
  fontSize: 92,
  fontWeight: 700,
  lineHeight: 1,
  color: C.GRAY,
};

/**
 * Het eerste beeld van een reel: een paar regels met één groot rood getal in een ovaal.
 * De tekst staat er vanaf frame 0, want dat frame moet al alles zeggen. Drie smalle cijfers passen
 * in de standaardovaal; een breder getal ("125") vraagt 720x380 en onderAfstand 400.
 */
export const Haak: React.FC<{
  boven: string[];
  groot: string;
  onder: string[];
  tot: number;
  top?: number;
  seed?: number;
  ovaalBreedte?: number;
  ovaalHoogte?: number;
  onderAfstand?: number;
}> = ({ boven, groot, onder, tot, top = 290, seed = 600, ovaalBreedte = 640, ovaalHoogte = 350, onderAfstand = 375 }) => {
  const f = useCurrentFrame();
  const zicht = venster(f, -30, tot, 15);
  if (zicht <= 0) return null;
  const grootTop = top + boven.length * HAAK_REGEL;
  const onderTop = grootTop + onderAfstand;
  const ovaal = ellips(540, grootTop + 192, ovaalBreedte, ovaalHoogte, {
    stroke: C.RED_DARK,
    strokeWidth: 4,
    roughness: 1.4,
    seed,
  });
  const pop = voortgang(f, 0, 18, POP);

  return (
    <AbsoluteFill style={{ opacity: zicht }}>
      {boven.map((r, i) => (
        <div key={`b${i}`} style={{ ...haakRegel, top: top + i * HAAK_REGEL }}>
          {r}
        </div>
      ))}
      <div
        style={{
          ...haakRegel,
          top: grootTop,
          fontSize: 340,
          color: C.RED,
          transform: `scale(${0.85 + 0.15 * pop})`,
        }}
      >
        {groot}
      </div>
      <Ruw vorm={ovaal} toon={voortgang(f, 22, 30)} />
      {onder.map((r, i) => (
        <div key={`o${i}`} style={{ ...haakRegel, top: onderTop + i * HAAK_REGEL }}>
          {r}
        </div>
      ))}
    </AbsoluteFill>
  );
};

// Zonder verteller schuift de eindkaart naar boven. Een lange titel krimpt tot hij in 960 px past.
const EIND_DY = MET_VERTELLER ? 0 : -260;
const TITEL_GROOTTE = Math.min(116, Math.floor((116 * 960) / Math.max(1, handBreedte(PROJECT.titel, 116))));
const SITE_BREEDTE = PROJECT.website.length * 56 * MONO_BREEDTE;
const EIND_ONDERLIJN = lijn(540 - SITE_BREEDTE / 2, 1004 + EIND_DY, 540 + SITE_BREEDTE / 2, 999 + EIND_DY, {
  stroke: C.RED,
  strokeWidth: 4,
  roughness: 1.3,
  seed: 700,
});

const gecentreerd = (
  top: number,
  grootte: number,
  kleur: string,
  familie = HAND,
  gewicht = 700,
): React.CSSProperties => ({
  position: "absolute",
  left: 0,
  right: 0,
  top,
  textAlign: "center",
  fontFamily: familie,
  fontSize: grootte,
  fontWeight: gewicht,
  lineHeight: 1.15,
  color: kleur,
});

/**
 * Eindkaart met de verteller, de titel en website uit PROJECT, het onderdeel (hoofdstuk, module, les)
 * en de bron. Een leeg onderdeel valt weg. Verdwijnt op `tot`, waar de GereedschapKaart begint.
 */
export const EindKaart: React.FC<{ start: number; tot: number; onderdeel: string; bron: string[] }> = ({
  start,
  tot,
  onderdeel,
  bron,
}) => {
  const f = useCurrentFrame();
  const zicht = venster(f, start, tot, 15);
  if (zicht <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: zicht }}>
      {PROJECT.verteller !== null ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 300,
            height: 320,
            textAlign: "center",
            transform: `scale(${0.8 + 0.2 * voortgang(f, start, 20, POP)})`,
          }}
        >
          <Img
            src={staticFile(PROJECT.verteller)}
            style={{ height: 320, width: "auto", imageRendering: PROJECT.pixelart ? "pixelated" : "auto" }}
          />
        </div>
      ) : null}
      <div style={gecentreerd(680 + EIND_DY + (116 - TITEL_GROOTTE) / 2, TITEL_GROOTTE, C.GRAY)}>{PROJECT.titel}</div>
      {onderdeel !== "" ? <div style={gecentreerd(820 + EIND_DY, 64, C.RED_DARK)}>{onderdeel}</div> : null}
      {PROJECT.website !== "" ? (
        <>
          <div style={gecentreerd(925 + EIND_DY, 56, C.GRAY, MONO)}>{PROJECT.website}</div>
          <Ruw vorm={EIND_ONDERLIJN} toon={voortgang(f, start + 20, 20)} />
        </>
      ) : null}
      <div style={{ ...gecentreerd(1250 + EIND_DY, 38, C.GRAY, HAND, 400), opacity: voortgang(f, start + 30, 15) }}>
        {bron.map((r, i) => (
          <div key={i}>{r}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Elke reel toont van frame 0 tot het einde dat hij met AI gemaakt is, en sluit af met de tools.
// Het label staat net boven de onderste 420 px (die zijn voor Instagram), links, weg van de knoppen.
export const REEL_AI_LABEL = { x: 60, y: 1410, hoogte: 70 };

/** EU-basisicoon "AI", letterlijk overgenomen uit de skill ai-label (assets/ai-label.svg). Niet natekenen. */
const AiIcoon: React.FC<{ grootte: number }> = ({ grootte }) => (
  <svg viewBox="89 100 366 366" width={grootte} height={grootte} style={{ flexShrink: 0 }}>
    <path
      fillRule="evenodd"
      d="M272.03,100.72c100.92,0,182.74,81.82,182.74,182.75s-81.82,182.74-182.74,182.74-182.75-81.82-182.75-182.74,81.82-182.75,182.75-182.75"
    />
    <g fill="#fff">
      <path d="M170.79,353.74c-1.08,0-2.05-.43-2.92-1.31-.88-.87-1.31-1.84-1.31-2.92,0-.67.07-1.27.2-1.81l47.34-129.32c.4-1.48,1.24-2.79,2.52-3.93,1.27-1.14,3.05-1.71,5.34-1.71h29.81c2.28,0,4.06.57,5.34,1.71,1.27,1.14,2.11,2.45,2.52,3.93l47.14,129.32c.27.54.4,1.14.4,1.81,0,1.08-.44,2.05-1.31,2.92s-1.91,1.31-3.12,1.31h-24.78c-2.01,0-3.52-.5-4.53-1.51-1.01-1.01-1.65-1.91-1.91-2.72l-7.86-20.55h-53.78l-7.65,20.55c-.27.81-.88,1.71-1.81,2.72-.94,1.01-2.55,1.51-4.83,1.51h-24.78ZM218.13,299.96h37.47l-18.93-53.18-18.53,53.18Z" />
      <path d="M328.11,353.74c-1.48,0-2.69-.47-3.63-1.41-.94-.94-1.41-2.15-1.41-3.63v-130.93c0-1.48.47-2.68,1.41-3.63s2.15-1.41,3.63-1.41h26.99c1.48,0,2.68.47,3.63,1.41.94.94,1.41,2.15,1.41,3.63v130.93c0,1.48-.47,2.69-1.41,3.63-.94.94-2.15,1.41-3.63,1.41h-26.99Z" />
    </g>
  </svg>
);

/**
 * Het AI-label: EU-icoon met een korte tekst op een witte pil. Staat altijd in beeld, zonder animatie,
 * zodat ook frame 0 en het coverbeeld het tonen. Zet het als laatste in de reel, boven alles.
 */
export const AiLabel: React.FC<{ tekst?: string }> = ({ tekst = "Gemaakt met AI" }) => (
  <div
    style={{
      position: "absolute",
      left: REEL_AI_LABEL.x,
      top: REEL_AI_LABEL.y,
      height: REEL_AI_LABEL.hoogte,
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "0 30px 0 9px",
      borderRadius: REEL_AI_LABEL.hoogte / 2,
      backgroundColor: "rgba(255,255,255,0.92)",
      boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 34,
      color: C.GRAY,
      zIndex: 1000,
    }}
  >
    <AiIcoon grootte={52} />
    <span>{tekst}</span>
  </div>
);

/**
 * De laatste kaart van elke reel: alles waarmee de reel gemaakt is (AI-model, stem, beelden,
 * bibliotheken). Hoogstens 6 regels; reken 90 frames plus 15 per regel boven de vier.
 */
export const GereedschapKaart: React.FC<{ start: number; tools: string[] }> = ({ start, tools }) => {
  const f = useCurrentFrame();
  const zicht = voortgang(f, start, 15);
  if (zicht <= 0) return null;
  const top = 1000 - (tools.length * 66) / 2;
  return (
    <AbsoluteFill style={{ opacity: zicht }}>
      <div style={gecentreerd(top - 170, 96, C.GRAY)}>Gemaakt met</div>
      {tools.map((t, i) => (
        <div
          key={i}
          style={{
            ...gecentreerd(top + i * 66, 46, C.GRAY, SANS, 400),
            opacity: voortgang(f, start + 10 + i * 6, 10),
          }}
        >
          {t}
        </div>
      ))}
    </AbsoluteFill>
  );
};
