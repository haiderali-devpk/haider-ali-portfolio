import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";
import "./Navbar.css";

export default function Navbar({ isLight, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScrollHeader = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScrollHeader, {
      passive: true,
    });
    onScrollHeader();

    return () => {
      window.removeEventListener("scroll", onScrollHeader);
    };
  }, []);

  return (
    <header className={scrolled ? "scrolled" : undefined}>
      <div className="wrap nav">
        <a className="logo" href="#top">
          HAIDER ALI<sup>®</sup>
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a className="nav-cta" href="#contact">
            Contact
          </a>
          <ThemeToggle isLight={isLight} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}
