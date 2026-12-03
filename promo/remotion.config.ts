import { Config } from "@remotion/cli/config";

// ANGLE: nodig voor Three.js (WebGL) op Windows, werkt ook zonder 3D.
Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
