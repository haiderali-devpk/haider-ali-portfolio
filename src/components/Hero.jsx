import { useEffect, useRef } from "react";
import portrait from "../assets/portrait.jpg";
import { marqueeSkills } from "../data/skills.js";
import { site } from "../data/site.js";
import "./Hero.css";

export default function Hero({ reduced }) {
  const portraitBoxRef = useRef(null);
  const portraitImgRef = useRef(null);

  useEffect(() => {
    const portraitBox = portraitBoxRef.current;
    const portraitImg = portraitImgRef.current;

    if (!portraitBox || !portraitImg || reduced) {
      return undefined;
    }

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!finePointer) {
      return undefined;
    }

    /* Portrait gentle parallax on mouse move (desktop) */
    const onMouseMove = (event) => {
      const rect = portraitBox.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      portraitImg.style.transform =
        "scale(1.06) translate(" + x * -14 + "px, " + y * -10 + "px)";
    };

    const onMouseLeave = () => {
      portraitImg.style.transform = "scale(1)";
    };

    portraitBox.addEventListener("mousemove", onMouseMove);
    portraitBox.addEventListener("mouseleave", onMouseLeave);

    return () => {
      portraitBox.removeEventListener("mousemove", onMouseMove);
      portraitBox.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reduced]);

  const marqueeItems = [...marqueeSkills, ...marqueeSkills];

  return (
    <div className="hero">
      <div className="wrap">
        <div className="hero-top fade-item d1">
          <span className="pill">
            <span className="pulse"></span> Frontend Developer —
            Faisalabad, Pakistan
          </span>
          <span className="pill">Portfolio © 2026</span>
        </div>

        <div className="hero-grid">
          <div>
            <p className="hero-role fade-item d1">Hello, I am</p>
            <h1 aria-label="Haider Ali">
              <span className="line-mask">
                <span>Haider</span>
              </span>
              <span className="line-mask">
                <span className="outline-text">
                  Ali<span className="reg">®</span>
                </span>
              </span>
            </h1>
            <p className="hero-intro fade-item d2">
              I build <strong>clean, responsive interfaces</strong> with
              HTML, CSS, JavaScript, React, Bootstrap and Tailwind CSS —
              and I am on the road to becoming a{" "}
              <strong>full-stack developer</strong> while studying BS
              Computer Science.
            </p>
            <div className="hero-actions fade-item d3">
              <a className="btn btn-solid" href="#work">
                View Selected Work <span className="arrow">↗</span>
              </a>
              <a
                className="btn btn-ghost"
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Haider Ali on GitHub (opens in a new tab)"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                GitHub{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="btn btn-ghost"
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Haider Ali on LinkedIn (opens in a new tab)"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="btn btn-ghost"
                href="/Haider-Ali-Frontend-Developer-CV.pdf"
                download="Haider-Ali-Frontend-Developer-CV.pdf"
                aria-label="Download Haider Ali CV as PDF"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
            </div>
          </div>

          <div className="portrait-box" ref={portraitBoxRef}>
            <svg
              className="spin-badge"
              viewBox="0 0 108 108"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="circlePath"
                  d="M 54,54 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath
                  href="#circlePath"
                  textLength="281"
                  lengthAdjust="spacing"
                >
                  Frontend Developer • Aspiring Full-Stack •
                </textPath>
              </text>
              <text
                className="center-star"
                x="54"
                y="62"
                textAnchor="middle"
              >
                ✦
              </text>
            </svg>
            <div className="portrait-frame">
              <img
                ref={portraitImgRef}
                src={portrait}
                alt="Portrait of Haider Ali wearing a black suit and white shirt"
              />
            </div>
            <div className="portrait-tag fade-item d4">
              <b>Haider Ali</b>
              <span className="portrait-role">Frontend Developer</span>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {marqueeItems.map((skill, index) => (
            <span key={skill + "-" + index}>
              {skill} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
