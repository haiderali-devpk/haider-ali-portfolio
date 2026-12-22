import { useEffect } from "react";

/*
  Adds the "in" class to every element matching the selector
  when it scrolls into view. The entrance itself (direction,
  angle, timing) lives in the component CSS.
*/
export function useScrollReveal(selector, options, reduced) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);

    if (!("IntersectionObserver" in window) || reduced) {
      elements.forEach((element) => {
        element.classList.add("in");
      });

      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, options);

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [selector, options, reduced]);
}
