import { useEffect } from "react";

export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [isLocked]);
}
