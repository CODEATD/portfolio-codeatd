import { CODI_CONFIG } from "./config";

// Subtle pointer gaze: updates --look-x / --look-y on the dock only while the pointer moves (0% idle CPU)
export function initCodiGaze(root: HTMLElement, trigger: HTMLElement) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let raf = 0;
  let lastX = 0;
  let lastY = 0;

  function apply() {
    raf = 0;
    if (root.dataset.face === "dormido" || root.dataset.open === "true") {
      root.style.setProperty("--look-x", "0px");
      root.style.setProperty("--look-y", "0px");
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = lastX - cx;
    const dy = lastY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const scale = Math.min(1, dist / 240) * CODI_CONFIG.gazeMaxOffset;

    root.style.setProperty("--look-x", `${((dx / dist) * scale).toFixed(2)}px`);
    root.style.setProperty("--look-y", `${((dy / dist) * scale).toFixed(2)}px`);
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      lastX = event.clientX;
      lastY = event.clientY;
      if (!raf) raf = window.requestAnimationFrame(apply);
    },
    { passive: true },
  );

  document.addEventListener("mouseleave", () => {
    root.style.setProperty("--look-x", "0px");
    root.style.setProperty("--look-y", "0px");
  });
}
