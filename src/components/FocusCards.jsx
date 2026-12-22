import { useEffect, useMemo, useRef, useState } from "react";
import { focusCards } from "../data/skills.js";
import TypingText from "./TypingText.jsx";
import "./FocusCards.css";

/*
  Focus cards typing animation: starts only when the section
  is scrolled into view (not on page load), types each card
  one after another — title first, then its line — with a
  blinking cursor, and finishes all four cards in about
  two seconds. Characters are hidden with visibility, so
  their space is reserved and the layout never shifts.
*/
function buildSequence(cards) {
  const parts = cards.map((card) => {
    return [
      [...card.title].map((char) => ({ char, isDot: false })).concat([
        { char: ".", isDot: true },
      ]),
      [...card.label].map((char) => ({ char, isDot: false })),
    ];
  });

  const totalChars = parts.reduce((sum, cardParts) => {
    return (
      sum +
      cardParts.reduce((partSum, chars) => partSum + chars.length, 0)
    );
  }, 0);

  /* Timing: all four cards together take about 2 seconds,
     including a short pause between title and line and
     between one card and the next. */
  const totalTime = 2000;
  const cardGap = 70;
  const partGap = 50;
  const gapsTotal =
    cardGap * (cards.length - 1) + partGap * cards.length;
  const charTime = (totalTime - gapsTotal) / totalChars;

  const times = [];
  let clock = 0;

  parts.forEach((cardParts, cardIndex) => {
    cardParts.forEach((chars, partIndex) => {
      chars.forEach(() => {
        times.push(clock);
        clock += charTime;
      });

      if (partIndex === 0) {
        clock += partGap;
      }
    });

    if (cardIndex < cards.length - 1) {
      clock += cardGap;
    }
  });

  return { parts, times, totalChars };
}

export default function FocusCards({ reduced }) {
  const gridRef = useRef(null);
  const sequence = useMemo(() => buildSequence(focusCards), []);
  const [shownCount, setShownCount] = useState(() => {
    return reduced ? sequence.totalChars : 0;
  });
  const [currentIndex, setCurrentIndex] = useState(-1);

  useEffect(() => {
    if (reduced || !("IntersectionObserver" in window)) {
      setShownCount(sequence.totalChars);
      setCurrentIndex(-1);

      return undefined;
    }

    const grid = gridRef.current;

    if (!grid) {
      return undefined;
    }

    let rafId = null;
    let cursorTimeout = null;
    let started = false;

    const startTyping = () => {
      if (started) {
        return;
      }

      started = true;

      let index = 0;
      const startTime = performance.now();

      const frame = (now) => {
        const elapsed = now - startTime;

        while (
          index < sequence.times.length &&
          sequence.times[index] <= elapsed
        ) {
          index += 1;
        }

        setShownCount(index);
        setCurrentIndex(index - 1);

        if (index < sequence.times.length) {
          rafId = requestAnimationFrame(frame);
        } else {
          /* Let the cursor blink a moment at the end, then
             leave the finished cards clean. */
          cursorTimeout = window.setTimeout(() => {
            setCurrentIndex(-1);
          }, 700);
        }
      };

      rafId = requestAnimationFrame(frame);
    };

    const focusObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            focusObserver.unobserve(entry.target);
            startTyping();
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );

    focusObserver.observe(grid);

    return () => {
      focusObserver.disconnect();

      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      if (cursorTimeout) {
        window.clearTimeout(cursorTimeout);
      }
    };
  }, [reduced, sequence]);

  let runningIndex = 0;

  return (
    <section className="focus-section">
      <div className="wrap">
        <div className="focus-grid" ref={gridRef}>
          {focusCards.map((card, cardIndex) => {
            const titleChars = sequence.parts[cardIndex][0];
            const labelChars = sequence.parts[cardIndex][1];
            const titleStart = runningIndex;

            runningIndex += titleChars.length;

            const labelStart = runningIndex;

            runningIndex += labelChars.length;

            return (
              <div className="focus-card" key={card.title}>
                <div className="focus-title">
                  <TypingText
                    text={card.title + "."}
                    chars={titleChars}
                    startIndex={titleStart}
                    shownCount={shownCount}
                    currentIndex={currentIndex}
                  />
                </div>
                <p className="focus-label">
                  <TypingText
                    text={card.label}
                    chars={labelChars}
                    startIndex={labelStart}
                    shownCount={shownCount}
                    currentIndex={currentIndex}
                  />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
