export function scrollToTop(animate = true) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: animate && !reduce ? "smooth" : "auto" });
}