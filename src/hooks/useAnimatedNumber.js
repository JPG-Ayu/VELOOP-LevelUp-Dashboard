import { useEffect, useRef, useState } from "react";

/**
 * Smoothly animates a numeric value using easeOutCubic while respecting prefers-reduced-motion.
 */
export function useAnimatedNumber(target, duration = 700) {
  const safeTarget = Number(target) || 0;
  const [display, setDisplay] = useState(safeTarget);
  const previousRef = useRef(safeTarget);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced || duration <= 0) {
      previousRef.current = safeTarget;
      setDisplay(safeTarget);
      return undefined;
    }

    const startValue = previousRef.current;
    const delta = safeTarget - startValue;
    if (delta === 0) return undefined;

    let frameId;
    let startTime;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(startValue + delta * eased));
      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        previousRef.current = safeTarget;
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      previousRef.current = safeTarget;
    };
  }, [safeTarget, duration]);

  return display;
}
