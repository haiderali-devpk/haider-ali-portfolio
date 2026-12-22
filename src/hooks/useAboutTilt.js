import { useEffect } from "react";

/*
  About 3D portrait motion — kept gentle, never over:
  desktop pointer tilts the card in perspective, the inner
  image drifts the opposite way for depth, and the gold
  shine follows the pointer. Scrolling adds a slight 3D
  lean. On touch screens the card sways slowly on its own
  (plus the scroll lean). Everything is eased with lerp
  and only runs while the card is on screen.
*/
export function useAboutTilt(refs, reduced) {
  useEffect(() => {
    const aboutVisual = refs.visualRef.current;
    const aboutTilt = refs.tiltRef.current;
    const aboutImg = refs.imgRef.current;
    const aboutShine = refs.shineRef.current;
    const aboutGlow = refs.glowRef.current;

    if (reduced || !aboutVisual || !aboutTilt || !aboutImg) {
      return undefined;
    }

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let curRX = 0;
    let curRY = 0;
    let curImgX = 0;
    let curImgY = 0;
    let curShineX = 50;
    let curShineY = 32;
    let running = false;
    let rafId = null;

    const onMouseMove = (event) => {
      const rect = aboutVisual.getBoundingClientRect();

      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerActive = true;
    };

    const onMouseLeave = () => {
      pointerActive = false;
    };

    if (finePointer) {
      aboutVisual.addEventListener("mousemove", onMouseMove);
      aboutVisual.addEventListener("mouseleave", onMouseLeave);
    }

    function aboutFrame(now) {
      if (!running) {
        return;
      }

      const rect = aboutVisual.getBoundingClientRect();
      const centerOffset =
        (rect.top + rect.height / 2 - window.innerHeight / 2) /
        window.innerHeight;
      const scrollLean = Math.max(-3, Math.min(3, centerOffset * -4));

      let targetRX;
      let targetRY;
      let targetImgX;
      let targetImgY;
      let targetShineX;
      let targetShineY;

      if (finePointer && pointerActive) {
        targetRY = pointerX * 7;
        targetRX = pointerY * -5 + scrollLean;
        targetImgX = pointerX * -13;
        targetImgY = pointerY * -10;
        targetShineX = 50 + pointerX * 38;
        targetShineY = 50 + pointerY * 38;
      } else if (finePointer) {
        targetRY = 0;
        targetRX = scrollLean;
        targetImgX = 0;
        targetImgY = centerOffset * -8;
        targetShineX = 50;
        targetShineY = 32;
      } else {
        /* Touch: slow auto sway + scroll lean */
        targetRY = Math.sin(now / 2600) * 4;
        targetRX = Math.cos(now / 3200) * 2.4 + scrollLean;
        targetImgX = Math.sin(now / 2600) * -8;
        targetImgY = Math.cos(now / 3200) * -6 + centerOffset * -8;
        targetShineX = 50 + Math.sin(now / 2600) * 26;
        targetShineY = 38 + Math.cos(now / 3200) * 18;
      }

      const ease = 0.07;

      curRX += (targetRX - curRX) * ease;
      curRY += (targetRY - curRY) * ease;
      curImgX += (targetImgX - curImgX) * ease;
      curImgY += (targetImgY - curImgY) * ease;
      curShineX += (targetShineX - curShineX) * ease;
      curShineY += (targetShineY - curShineY) * ease;

      aboutTilt.style.transform =
        "rotateX(" +
        curRX.toFixed(3) +
        "deg) rotateY(" +
        curRY.toFixed(3) +
        "deg)";
      aboutImg.style.transform =
        "scale(1.1) translate(" +
        curImgX.toFixed(2) +
        "px, " +
        curImgY.toFixed(2) +
        "px)";

      if (aboutShine) {
        aboutShine.style.setProperty(
          "--shine-x",
          curShineX.toFixed(1) + "%"
        );
        aboutShine.style.setProperty(
          "--shine-y",
          curShineY.toFixed(1) + "%"
        );
      }

      if (aboutGlow) {
        aboutGlow.style.translate =
          (curRY * 2.2).toFixed(2) +
          "px " +
          (curRX * -2.2).toFixed(2) +
          "px";
      }

      rafId = requestAnimationFrame(aboutFrame);
    }

    let observer = null;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !running) {
              running = true;
              rafId = requestAnimationFrame(aboutFrame);
            } else if (!entry.isIntersecting && running) {
              running = false;

              if (rafId) {
                cancelAnimationFrame(rafId);
              }
            }
          });
        },
        { threshold: 0.08 }
      );

      observer.observe(aboutVisual);
    } else {
      running = true;
      rafId = requestAnimationFrame(aboutFrame);
    }

    return () => {
      running = false;

      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      if (observer) {
        observer.disconnect();
      }

      if (finePointer) {
        aboutVisual.removeEventListener("mousemove", onMouseMove);
        aboutVisual.removeEventListener("mouseleave", onMouseLeave);
      }
    };
  }, [refs, reduced]);
}
