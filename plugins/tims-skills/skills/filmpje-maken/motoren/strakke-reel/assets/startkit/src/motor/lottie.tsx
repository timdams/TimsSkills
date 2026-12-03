import { Lottie, type LottieAnimationData } from "@remotion/lottie";
import React, { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

/** Laadt een Lottie-JSON uit public/ (nooit van een URL: dat breekt offline renders en is niet reproduceerbaar). */
export const useLottie = (pad: string) => {
  const [handle] = useState(() => delayRender(`Lottie ${pad}`));
  const [data, setData] = useState<LottieAnimationData | null>(null);
  useEffect(() => {
    fetch(staticFile(pad))
      .then((r) => r.json())
      .then((j: LottieAnimationData) => {
        setData(j);
        continueRender(handle);
      })
      .catch(cancelRender);
  }, [handle, pad]);
  return data;
};

/**
 * Een Lottie op een vaste plaats. Speelt frame-exact mee met de Sequence waarin hij staat; zet hem in een
 * <Sequence from=... durationInFrames=... layout="none"> om te kiezen wanneer hij start.
 */
export const LottieOp: React.FC<{ pad: string; x: number; y: number; grootte: number; loop?: boolean }> = ({
  pad,
  x,
  y,
  grootte,
  loop = false,
}) => {
  const data = useLottie(pad);
  if (!data) return null;
  return (
    <div style={{ position: "absolute", left: x - grootte / 2, top: y - grootte / 2, width: grootte, height: grootte }}>
      <Lottie animationData={data} loop={loop} />
    </div>
  );
};
