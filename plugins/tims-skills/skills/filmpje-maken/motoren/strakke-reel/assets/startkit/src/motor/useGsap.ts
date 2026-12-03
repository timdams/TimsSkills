import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { fontsKlaar } from "../stijl/thema";

gsap.registerPlugin(CustomEase, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, SplitText);

/**
 * GSAP in Remotion: één gepauzeerde tijdlijn per scène, die bij elk frame op frame/fps gezet wordt.
 * Niets loopt vanzelf (geen ticker, geen play()), dus elk frame is los te renderen, in eender welke
 * volgorde en in parallelle tabs. Getest: 311 frames byte-identiek met 1 en met 8 tabs.
 *
 * `bouw` krijgt de tijdlijn; tijden in seconden vanaf het begin van de Sequence. Selectors zijn beperkt
 * tot het element dat de teruggegeven ref krijgt.
 */
export function useGsap<T extends Element = HTMLDivElement>(bouw: (tl: gsap.core.Timeline) => void) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scope = useRef<T>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const frameNu = useRef(frame);
  frameNu.current = frame;

  useLayoutEffect(() => {
    const handle = delayRender("GSAP-tijdlijn bouwen");
    let ctx: gsap.Context | undefined;
    let klaar = false;
    let weg = false;
    fontsKlaar.then(() => {
      if (!weg) {
        ctx = gsap.context(() => {
          const t = gsap.timeline({ paused: true });
          bouw(t);
          tl.current = t;
        }, scope.current ?? undefined);
        tl.current?.seek(frameNu.current / fps, false);
      }
      klaar = true;
      continueRender(handle);
    });
    return () => {
      weg = true;
      ctx?.revert();
      tl.current = null;
      if (!klaar) continueRender(handle);
    };
    // De tijdlijn wordt één keer gebouwd; `bouw` mag geen props lezen die per frame veranderen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fps]);

  useLayoutEffect(() => {
    tl.current?.seek(frame / fps, false);
  }, [frame, fps]);

  return scope;
}

export { gsap, SplitText };
