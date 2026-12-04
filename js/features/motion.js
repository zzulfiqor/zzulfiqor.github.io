import { prefersReducedMotion } from "../ui/toast.js";

const clamp01 = (value) => Math.min(1, Math.max(0, value));

/**
 * Updates the thin reading progress bar at the bottom edge of the header,
 * respecting prefers-reduced-motion.
 */
export function initMotion() {
  if (prefersReducedMotion()) return;

  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  let ticking = false;
  const updateProgress = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? clamp01(window.scrollY / scrollable) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateProgress);
    },
    { passive: true }
  );

  updateProgress();
}
