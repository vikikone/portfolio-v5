import { useEffect } from "react";

export function useBodyBackground(color) {
  useEffect(() => {
    const body = document.body;
    const previousColor = body.style.backgroundColor;

    body.style.backgroundColor = color;

    return () => {
      body.style.backgroundColor = previousColor;
    };
  }, [color]);
}