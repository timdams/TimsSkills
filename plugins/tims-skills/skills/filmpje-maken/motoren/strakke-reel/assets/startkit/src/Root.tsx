import React from "react";
import { Composition, Folder } from "remotion";
import { REEL } from "./motor/reel";
import { DUUR_FRAMES, Reel } from "./reels/voorbeeld/Reel";

// Registreer elke reel hier, in de map "Reels". Het voorbeeld mag weg zodra er een echte reel is.
const STAAND = { fps: REEL.fps, width: REEL.breedte, height: REEL.hoogte };

export const Root: React.FC = () => (
  <Folder name="Reels">
    <Composition id="Voorbeeld" component={Reel} durationInFrames={DUUR_FRAMES} {...STAAND} />
  </Folder>
);
