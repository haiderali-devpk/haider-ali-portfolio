import { useState } from "react";

export function useReducedMotion() {
  const [reduced] = useState(() => {
    return window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
  });

  return reduced;
}
