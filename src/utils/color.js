// Color utilities for canvas backgrounds. Expects colors in #rrggbb format.

export const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

export const rgba = (hex, alpha) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Blends two colors based on t (0 = first color, 1 = second color). Returns a hex color.
export const mixHex = (from, to, t) => {
  const start = hexToRgb(from);
  const end = hexToRgb(to);
  const mixed = start.map((value, index) =>
    Math.round(value + (end[index] - value) * t)
      .toString(16)
      .padStart(2, "0")
  );

  return `#${mixed.join("")}`;
};