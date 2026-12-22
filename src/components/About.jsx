import { useMemo, useRef } from "react";
import aboutPortrait from "../assets/about-portrait.webp";
import { useAboutTilt } from "../hooks/useAboutTilt.js";
import SectionHead from "./SectionHead.jsx";
import "./About.css";

const facts = [
  {
    label: "Based in",
    value: "Faisalabad, Punjab, Pakistan",
  },
  {
    label: "Studying",
    value: "BS Computer Science — Virtual University",
  },
  {
    label: "Focus",
    value: "Frontend → Full-Stack Development",
  },
  {
    label: "Open to",
    value: "Internships & freelance projects",
  },
];

export default function About({ reduced }) {
  const visualRef = useRef(null);
  const tiltRef = useRef(null);
  const imgRef = useRef(null);
  const shineRef = useRef(null);
  const glowRef = useRef(null);

  const tiltRefs = useMemo(() => {
    return {
      visualRef,
      tiltRef,
      imgRef,
      shineRef,
      glowRef,
    };
  }, []);

  useAboutTilt(tiltRefs, reduced);

  return (
    <section id="about" className="section-flush-top">
      <div className="wrap">
        <SectionHead
          title="About"
          accent="me"
          index="02"
          label="Profile"
        />

        <div className="about-grid">
          <div className="about-visual reveal" ref={visualRef}>
            <div
              className="about-glow"
              ref={glowRef}
              aria-hidden="true"
            ></div>
            <div className="about-tilt" ref={tiltRef}>
              <div className="about-media">
                <img
                  ref={imgRef}
                  src={aboutPortrait}
                  alt="3D portrait of Haider Ali in a black suit and white shirt against a dark background with gold light"
                />
                <div
                  className="about-shine"
                  ref={shineRef}
                  aria-hidden="true"
                ></div>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <p className="big-line reveal">
              Frontend Developer building responsive, modern websites —
              on the journey to <em>full-stack</em>.
            </p>
            <p className="reveal" style={{ "--delay": "0.1s" }}>
              I am Haider Ali, a frontend developer and BS Computer
              Science student at Virtual University, Faisalabad campus. I
              build responsive, modern websites with clean code and
              careful attention to the details users actually feel —
              readable headings, honest contrast, and layouts that hold
              up on every screen size.
            </p>
            <p className="reveal" style={{ "--delay": "0.18s" }}>
              I work with HTML, CSS, JavaScript, React, Bootstrap and
              Tailwind CSS, and I am steadily growing toward full-stack
              development through real projects.
            </p>

            <div
              className="about-facts reveal"
              style={{ "--delay": "0.24s" }}
            >
              {facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <span>{fact.label}</span>
                  <span>{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
