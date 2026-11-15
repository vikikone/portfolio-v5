// useState that remembers explicit choices in localStorage. Only the setter writes,
// so a default derived from system settings keeps following the system until the
// visitor picks something. Storage can be blocked, hence the try/catch.
import { useState } from "react";

export function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch {
      // storage unavailable: fall through to the default
    }
    return typeof initial === "function" ? initial() : initial;
  });
  const set = (next) => {
    setValue(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // storage unavailable: the choice lasts for this page view only
    }
  };
  return [value, set];
}