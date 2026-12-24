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
  menuRadius: 128, // px from trigger center to action centers
  scrollTopThreshold: 400, // px scrolled before the contextual scroll-to-top satellite appears

  // Ambient lofi audio
  audioVolume: 0.22, // discreet background volume
  audioFadeSeconds: 0.75, // smooth fade-in / fade-out duration (s)

  // Gaze tracking
  gazeMaxOffset: 2.8, // max px the eyes shift toward the pointer

  // Contained brain timings (lively enough for real visits, never spammy)
  sleepAfter: 50_000, // ms idle → Codi falls asleep
  thoughtMin: 35_000, // min ms between spontaneous thoughts
  thoughtMax: 55_000, // max ms between spontaneous thoughts
  bubbleMinMs: 3_600, // minimum time a speech bubble stays visible
  bubbleMaxMs: 6_500, // maximum time a speech bubble stays visible
  typeSpeedMs: 22, // typewriter speed per character
  greetDelayMs: 2_200, // delay after idle before the once-per-session greeting
  routeDelayMs: 650, // delay after route swap before one-time route welcome

  // Hover intent & cooldowns per event (ms) so Codi never spams
  hoverIntentMs: 140, // brief rest on a logo/element before commenting
  cooldowns: {
    hoverSameKey: 6_000, // wait before repeating the exact same marquee logo
    hoverUiKey: 20_000, // calmer wait before repeating a UI element comment
    copy: 14_000,
    codeCopy: 6_000,
    theme: 3_000,
    bottom: 45_000,
    returnTab: 30_000,
    music: 4_000,
    rapidClick: 1_200,
  },

  // Storage keys
  muteKey: "codi-muted",
  greetSessionKey: "codi-greeted",
  faqSessionKey: "codi-seen-faq",
  routeSessionPrefix: "codi-route-",

  // Full interactive lab URL (for easter egg & console hint)
  labUrl: "https://codeatd-codi.netlify.app/",
} as const;
