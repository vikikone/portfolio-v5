import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function scrollToTop(animate = true) {
  const reduce = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: animate && !reduce ? "smooth" : "instant",
  });
}

export function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      scrollToTop(false);
    }
  }, [pathname, hash]);
}