import React from "react";
import { DUUR, EASE, FONT, KLEUR, MONO } from "../stijl/thema";
import { REEL } from "./reel";
import { SplitText, gsap } from "./useGsap";

/** `*woord*` wordt nadruk (klasse "nadruk"), `` `code` `` wordt mono (klasse "code"). */
export const Opmaak: React.FC<{ tekst: string; nadruk?: React.CSSProperties }> = ({ tekst, nadruk }) => (
  <>
    {tekst.split(/(\*[^*]+\*|`[^`]+`)/).map((deel, i) =>
      deel.startsWith("*") ? (
        <span key={i} className="nadruk" style={nadruk ?? { color: KLEUR.accent, backgroundRepeat: "no-repeat" }}>
          {deel.slice(1, -1)}
        </span>
      ) : deel.startsWith("`") ? (
        <span key={i} className="code" style={{ fontFamily: MONO }}>
          {deel.slice(1, -1)}
        </span>
      ) : (
        <React.Fragment key={i}>{deel}</React.Fragment>
      ),
    )}
  </>
);

/**
 * Een zin in het leesvak. Standaard zichtbaar (een haak moet op frame 0 staan); toonZin verbergt de
 * woorden zelf tot ze binnenkomen. Hoogstens 4 regels bij 62 px;
 * reken minstens 1 s plus 1 s per 3 woorden leestijd (references/timing.md).
 */
export const Zin: React.FC<{
  id: string;
  tekst: string;
  top?: number;
  grootte?: number;
  gewicht?: number;
  kleur?: string;
  nadruk?: React.CSSProperties;
}> = ({ id, tekst, top = REEL.ondertitelTop, grootte = 62, gewicht = 800, kleur = KLEUR.tekst, nadruk }) => (
  <div
    id={id}
    style={{
      position: "absolute",
      left: REEL.rand,
      right: REEL.rand,
      top,
      fontFamily: FONT,
      fontWeight: gewicht,
      fontSize: grootte,
      lineHeight: 1.12,
      letterSpacing: "-0.02em",
      color: kleur,
    }}
  >
    <Opmaak tekst={tekst} nadruk={nadruk} />
  </div>
);

/** Woorden schuiven per stuk uit een masker omhoog op `van`, en gaan samen weg tegen `tot` (seconden). */
export function toonZin(tl: gsap.core.Timeline, sel: string, van: number, tot = Infinity) {
  const split = SplitText.create(sel, { type: "words", mask: "words" });
  // Een achtergrond op de nadruk (markeerstift) beweegt niet mee met de woorden: die veegt apart binnen.
  const nadruk = `${sel} .nadruk`;
  tl.fromTo(nadruk, { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: DUUR.std, ease: EASE.in }, van + 0.25);
  tl.from(split.words, { yPercent: 110, duration: DUUR.std, ease: EASE.in, stagger: 0.045 }, van);
  if (Number.isFinite(tot)) {
    tl.to(nadruk, { backgroundSize: "0% 100%", duration: DUUR.kort, ease: EASE.uit }, tot - DUUR.kort);
    tl.to(split.words, { yPercent: -110, duration: DUUR.kort, ease: EASE.uit, stagger: 0.015 }, tot - DUUR.kort);
  }
}
