import React from "react";
import { Composition, Folder } from "remotion";
import { REEL } from "./motor/reel";
import { DUUR_FRAMES, Reel } from "./reels/promo/Reel";

const STAAND = { fps: REEL.fps, width: REEL.breedte, height: REEL.hoogte };

export const Root: React.FC = () => (
  <Folder name="Reels">
    <Composition id="Promo" component={Reel} durationInFrames={DUUR_FRAMES} {...STAAND} />
  </Folder>
);
