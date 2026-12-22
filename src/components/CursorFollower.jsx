import { useEffect, useRef } from "react";
import "./CursorFollower.css";

const GROW_SELECTOR = "a, button, input, textarea, .work-card, .row";

export default function CursorFollower({ reduced }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor || reduced) {
      return undefined;
    }

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!finePointer) {
      return undefined;
    }

    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;
    let rafId = null;

    const onMouseMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const onMouseOver = (event) => {
      const interactive = event.target.closest(GROW_SELECTOR);

      cursor.classList.toggle("grow", Boolean(interactive));
    };

    const follow = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      cursor.style.left = currentX + "px";
      cursor.style.top = currentY + "px";
      rafId = requestAnimationFrame(follow);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    rafId = requestAnimationFrame(follow);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);

      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [reduced]);

  if (reduced) {
    return null;
  }

  return (
    <div className="cursor" ref={cursorRef} aria-hidden="true"></div>
  );
}
