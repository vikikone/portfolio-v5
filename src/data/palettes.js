// Background palettes with a base color and wave colors ordered by priority.
// Base colors maintain consistent brightness within each theme to ensure text readability.
export const LIGHT_PALETTES = [
  { bg: "#f5f1e8", colors: ["#1d5b43", "#9cc3ad", "#d4a95a"], alpha: 0.13 },
  { bg: "#eef2ea", colors: ["#2f6d55", "#a9c7b8", "#e0a37c"], alpha: 0.13 },
  { bg: "#edf0f4", colors: ["#2d4f7c", "#aebfd6", "#e3b25d"], alpha: 0.13 },
  { bg: "#f6eeea", colors: ["#8a3b2e", "#e0b9ab", "#8fb3a0"], alpha: 0.13 },
];

export const DARK_PALETTES = [
  { bg: "#0f1714", colors: ["#2e7d5b", "#1d5b43", "#c9a45c"], alpha: 0.2 },
  { bg: "#0f1420", colors: ["#3b64a0", "#23406e", "#d07a52"], alpha: 0.2 },
  { bg: "#17111c", colors: ["#7a4f8f", "#4a2b5e", "#d9a441"], alpha: 0.2 },
  { bg: "#1a1310", colors: ["#a3563a", "#6b3420", "#6fa08a"], alpha: 0.2 },
];