// Central configuration for the Codi module (all timings in ms, zero magic numbers)

export type Face =
  | "neutral"
  | "feliz"
  | "cool"
  | "guino"
  | "dormido"
  | "cargando"
  | "xd"
  | "wow"
  | "glitch"
  | "sorpresa"
  | "exito";

export const CODI_CONFIG = {
  // Radial menu geometry
  menuRadius: 104, // px from trigger center to action centers

  // Ambient lofi audio
  audioVolume: 0.22, // discreet background volume
  audioFadeSeconds: 0.75, // smooth fade-in / fade-out duration (s)

  // Gaze tracking
  gazeMaxOffset: 2.8, // max px the eyes shift toward the pointer

  // Contained brain timings (much calmer than the demo lab)
  sleepAfter: 50_000, // ms idle → Codi falls asleep
  thoughtMin: 65_000, // min ms between spontaneous thoughts
  thoughtMax: 95_000, // max ms between spontaneous thoughts
  bubbleMinMs: 3_600, // minimum time a speech bubble stays visible
  bubbleMaxMs: 6_500, // maximum time a speech bubble stays visible
  typeSpeedMs: 22, // typewriter speed per character
  greetDelayMs: 2_200, // delay after idle before the once-per-session greeting

  // Cooldowns per event (ms) so Codi never spams
  hoverIntentMs: 140, // brief rest on a logo before commenting (avoids flicker on fast sweeps)
  cooldowns: {
    hoverSameKey: 6_000, // wait before repeating the exact same logo
    copy: 14_000,
    bottom: 45_000,
    returnTab: 30_000,
    music: 4_000,
    rapidClick: 1_200,
  },

  // Storage keys
  muteKey: "codi-muted",
  greetSessionKey: "codi-greeted",

  // Full interactive lab URL (for easter egg & console hint)
  labUrl: "https://codeatd-codi.netlify.app/",
} as const;
