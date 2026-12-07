import { CODI_CONFIG, type Face } from "./config";
import { CODI_MESSAGES, type CodiLine } from "./messages";

interface BrainHooks {
  onFace: (face: Face | null, ms?: number) => void;
  isOpen: () => boolean;
  isPlaying: () => boolean;
  isSleeping: () => boolean;
}

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

function dayPart(hour: number) {
  if (hour < 6) return "madrugada" as const;
  if (hour < 12) return "manana" as const;
  if (hour < 19) return "tarde" as const;
  return "noche" as const;
}

function readMuted() {
  try {
    return localStorage.getItem(CODI_CONFIG.muteKey) === "true";
  } catch {
    return false;
  }
}

export function initCodiBrain(root: HTMLElement, hooks: BrainHooks) {
  const bubble = root.querySelector<HTMLElement>("[data-codi-bubble]");
  const textEl = root.querySelector<HTMLElement>("[data-codi-text]");
  const linkEl = root.querySelector<HTMLAnchorElement>("[data-codi-link]");
  const muteBtn = root.querySelector<HTMLButtonElement>("[data-codi-mute]");
  if (!bubble || !textEl) return null;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let muted = reduced || readMuted();
  let busyPrio = 0;
  let hideTimer: number | undefined;
  let typeTimer: number | undefined;
  let thoughtTimer: number | undefined;
  let scrolling = false;
  let scrollTimer: number | undefined;
  let leftTabAt = 0;
  let keysBuffer: string[] = [];
  let typedWord = "";

  const cooldowns: Record<string, number> = {};
  const lastPick: Record<string, number> = {};

  root.dataset.muted = String(muted);

  function pick(key: string, list: readonly CodiLine[]): CodiLine {
    if (list.length <= 1) return list[0];
    let i = 0;
    let tries = 0;
    do {
      i = Math.floor(Math.random() * list.length);
      tries++;
    } while (i === lastPick[key] && tries < 5);
    lastPick[key] = i;
    return list[i];
  }

  function ready(key: keyof typeof CODI_CONFIG.cooldowns) {
    const now = Date.now();
    if (cooldowns[key] && now - cooldowns[key] < CODI_CONFIG.cooldowns[key]) return false;
    cooldowns[key] = now;
    return true;
  }

  function hideBubble() {
    window.clearTimeout(hideTimer);
    window.clearInterval(typeTimer);
    bubble!.dataset.visible = "false";
    busyPrio = 0;
  }

  function say(line: CodiLine, prio = 2, force = false) {
    // Respect mute for automatic chatter; explicit user actions (force=true) still work
    if (muted && !force) {
      hooks.onFace(line.face, 1100);
      return;
    }
    if (prio < busyPrio) return;
    if (scrolling && prio === 1) return;

    busyPrio = prio;
    window.clearTimeout(hideTimer);
    window.clearInterval(typeTimer);

    const stayMs = Math.min(
      CODI_CONFIG.bubbleMaxMs,
      Math.max(CODI_CONFIG.bubbleMinMs, line.text.length * 58 + 1800),
    );
    hooks.onFace(line.face, stayMs);

    if (linkEl) {
      if (line.link) {
        linkEl.href = line.link.href;
        linkEl.textContent = line.link.label;
        linkEl.classList.remove("hidden");
      } else {
        linkEl.classList.add("hidden");
      }
    }

    bubble!.dataset.visible = "true";

    if (reduced) {
      textEl!.textContent = line.text;
    } else {
      textEl!.textContent = "";
      let idx = 0;
      typeTimer = window.setInterval(() => {
        idx++;
        textEl!.textContent = line.text.slice(0, idx);
        if (idx >= line.text.length) window.clearInterval(typeTimer);
      }, CODI_CONFIG.typeSpeedMs);
    }

    hideTimer = window.setTimeout(hideBubble, stayMs);
  }

  function setMuted(next: boolean) {
    muted = next;
    root.dataset.muted = String(muted);
    try {
      localStorage.setItem(CODI_CONFIG.muteKey, String(muted));
    } catch {}
    if (muted) hideBubble();
  }

  function scheduleThought() {
    window.clearTimeout(thoughtTimer);
    const delay =
      CODI_CONFIG.thoughtMin +
      Math.random() * (CODI_CONFIG.thoughtMax - CODI_CONFIG.thoughtMin);
    thoughtTimer = window.setTimeout(() => {
      if (!muted && !hooks.isOpen() && !hooks.isSleeping() && !scrolling && !document.hidden) {
        say(pick("thoughts", CODI_MESSAGES.thoughts), 1);
      }
      scheduleThought();
    }, delay);
  }

  function triggerEasterEgg() {
    say(
      {
        ...CODI_MESSAGES.events.easterEgg,
        link: { label: "Abrir laboratorio ↗", href: CODI_CONFIG.labUrl },
      },
      3,
      true,
    );
  }

  // Mute button inside bubble
  muteBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setMuted(true);
  });

  // Scroll tracking (never talk while scrolling; comment softly at bottom)
  window.addEventListener(
    "scroll",
    () => {
      scrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
        if (nearBottom && !hooks.isOpen() && ready("bottom")) {
          say(pick("bottom", CODI_MESSAGES.events.bottom), 2);
        }
      }, 280);
    },
    { passive: true },
  );

  // Copy event
  document.addEventListener("copy", () => {
    if (ready("copy")) say(pick("copy", CODI_MESSAGES.events.copy), 2);
  });

  // Return to tab after >= 15 s away
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      leftTabAt = Date.now();
    } else if (leftTabAt && Date.now() - leftTabAt > 15_000 && ready("returnTab")) {
      say(pick("returnTab", CODI_MESSAGES.events.returnTab), 2);
    }
  });

  // Passive hover over LogoMarquee items marked with data-codi="..."
  // Brief intent delay avoids flicker on fast mouse sweeps, while switching logos reacts immediately.
  let hoverTimer: number | undefined;
  const hoverKeyAt: Record<string, number> = {};

  document.addEventListener("mouseover", (event) => {
    if (muted || hooks.isOpen()) return;
    const el = (event.target as Element | null)?.closest<HTMLElement>("[data-codi]");
    if (!el) return;
    const prev = (event.relatedTarget as Element | null)?.closest<HTMLElement>("[data-codi]");
    if (prev === el) return;

    const key = el.dataset.codi ?? "";
    const line = CODI_MESSAGES.hover[key];
    if (!line) return;

    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => {
      if (muted || hooks.isOpen()) return;
      const now = Date.now();
      if (hoverKeyAt[key] && now - hoverKeyAt[key] < CODI_CONFIG.cooldowns.hoverSameKey) return;
      hoverKeyAt[key] = now;
      say(line, 2);
    }, CODI_CONFIG.hoverIntentMs);
  });

  document.addEventListener("mouseout", (event) => {
    const el = (event.target as Element | null)?.closest<HTMLElement>("[data-codi]");
    if (!el) return;
    const next = (event.relatedTarget as Element | null)?.closest<HTMLElement>("[data-codi]");
    if (next !== el) window.clearTimeout(hoverTimer);
  });

  // Easter eggs: type "codi" or Konami code (ignored when typing inside inputs/textareas)
  document.addEventListener("keydown", (event) => {
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    keysBuffer = [...keysBuffer.slice(-(KONAMI.length - 1)), event.key];
    const konamiMatch = KONAMI.every(
      (k, idx) => keysBuffer[idx]?.toLowerCase() === k.toLowerCase(),
    );
    if (konamiMatch) {
      keysBuffer = [];
      triggerEasterEgg();
      return;
    }

    if (event.key.length === 1) {
      typedWord = (typedWord + event.key.toLowerCase()).slice(-4);
      if (typedWord === "codi") {
        typedWord = "";
        triggerEasterEgg();
      }
    }
  });

  // Console hint for curious devs (once)
  console.log(
    `%c{ ^ ^ } Psst… escribe "codi" en tu teclado → ${CODI_CONFIG.labUrl}`,
    "color:#f1bd19;background:#070707;padding:4px 8px;border-radius:6px;font-family:monospace",
  );

  // Greeting once per session (deferred via requestIdleCallback → 0 ms LCP impact)
  const startBrain = () => {
    const is404 = location.pathname === "/404" || document.title.includes("404");
    if (is404) {
      say(CODI_MESSAGES.events.notFound[0], 2);
    } else if (!muted) {
      let alreadyGreeted = false;
      try {
        alreadyGreeted = sessionStorage.getItem(CODI_CONFIG.greetSessionKey) === "true";
      } catch {}
      if (!alreadyGreeted) {
        try {
          sessionStorage.setItem(CODI_CONFIG.greetSessionKey, "true");
        } catch {}
        window.setTimeout(() => {
          if (!hooks.isOpen() && !scrolling) {
            const part = dayPart(new Date().getHours());
            say(pick(`greet-${part}`, CODI_MESSAGES.greet[part]), 2);
          }
        }, CODI_CONFIG.greetDelayMs);
      }
    }
    scheduleThought();
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(startBrain);
  } else {
    globalThis.setTimeout(startBrain, 1200);
  }

  return {
    say,
    hideBubble,
    isMuted: () => muted,
    setMuted,
    onMusicToggle: (playing: boolean) => {
      if (ready("music")) {
        say(pick(playing ? "musicOn" : "musicOff", playing ? CODI_MESSAGES.events.musicOn : CODI_MESSAGES.events.musicOff), 3);
      }
    },
    onRapidClick: () => say(pick("rapidClick", CODI_MESSAGES.events.rapidClick), 3),
    onNotFound: () => say(CODI_MESSAGES.events.notFound[0], 2),
  };
}
