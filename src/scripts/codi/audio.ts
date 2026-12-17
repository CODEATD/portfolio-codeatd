import { gsap } from "gsap";
import { CODI_CONFIG } from "./config";

// Build a smooth sine wave path inside viewBox "0 0 28 16"
function buildWavePath(amplitude: number, phase: number) {
  const points: string[] = [];
  for (let x = 2; x <= 26; x += 2) {
    const t = ((x - 2) / 24) * Math.PI * 2;
    const y = 8 + Math.sin(t * 1.5 + phase) * amplitude;
    points.push(`${x === 2 ? "M" : "L"} ${x} ${y.toFixed(2)}`);
  }
  return points.join(" ");
}

export function initCodiAudio(
  root: HTMLElement,
  onStateChange?: (playing: boolean) => void,
) {
  const button = root.querySelector<HTMLButtonElement>("[data-music-toggle]");
  const wavePath = root.querySelector<SVGPathElement>("[data-music-wave]");
  const src = button?.dataset.musicSrc;
  if (!button || !wavePath || !src) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wave = { amp: 0, phase: 0 };
  let waveLoop: gsap.core.Tween | null = null;

  let audio: HTMLAudioElement | null = null;
  let playing = false;
  let pausedByTab = false;

  const renderWave = () => wavePath.setAttribute("d", buildWavePath(wave.amp, wave.phase));
  renderWave();

  function setWaveActive(active: boolean) {
    if (reduced) {
      wave.amp = active ? 4 : 0;
      renderWave();
      return;
    }

    gsap.to(wave, { amp: active ? 5.5 : 0, duration: 0.45, ease: "power2.out", onUpdate: renderWave });

    if (active && !waveLoop) {
      waveLoop = gsap.to(wave, {
        phase: Math.PI * 2,
        duration: 1.4,
        repeat: -1,
        ease: "none",
        onUpdate: renderWave,
      });
    } else if (!active && waveLoop) {
      waveLoop.kill();
      waveLoop = null;
      wave.phase = 0;
    }
  }

  function emitState() {
    document.dispatchEvent(new CustomEvent("codi:audio-state", { detail: { playing } }));
  }

  function updateUI(active: boolean) {
    root.dataset.playing = String(active);
    button!.setAttribute("aria-pressed", String(active));
    const label = active ? button!.dataset.labelOff! : button!.dataset.labelOn!;
    button!.setAttribute("aria-label", label);
    setWaveActive(active);
    onStateChange?.(active);
    emitState();
  }

  function ensureAudio() {
    if (audio) return;
    // Native <audio preload="none"> avoids cross-origin CORS silence with cms.codeatd.dev
    audio = new Audio(src);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
  }

  async function fadeIn() {
    ensureAudio();
    if (!audio) return;
    gsap.killTweensOf(audio);
    await audio.play();
    gsap.to(audio, { volume: CODI_CONFIG.audioVolume, duration: CODI_CONFIG.audioFadeSeconds, ease: "power2.out" });
  }

  function fadeOut() {
    if (!audio) return;
    gsap.killTweensOf(audio);
    gsap.to(audio, {
      volume: 0,
      duration: CODI_CONFIG.audioFadeSeconds,
      ease: "power2.in",
      onComplete: () => {
        if (!playing || pausedByTab) audio?.pause();
      },
    });
  }

  async function toggleAudio() {
    playing = !playing;
    pausedByTab = false;
    updateUI(playing);
    try {
      if (playing) await fadeIn();
      else fadeOut();
    } catch {
      playing = false;
      updateUI(false);
    }
  }

  button.addEventListener("click", toggleAudio);
  document.addEventListener("codi:audio-toggle", toggleAudio);
  document.addEventListener("codi:audio-sync", emitState);
  emitState();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) {
      pausedByTab = true;
      fadeOut();
    } else if (!document.hidden && pausedByTab && playing) {
      pausedByTab = false;
      fadeIn().catch(() => {});
    }
  });
}
