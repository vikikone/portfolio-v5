import { useEffect } from "react";

export function useHashScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || !window.location.hash) return;

    const frame = window.requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [enabled]);
}
