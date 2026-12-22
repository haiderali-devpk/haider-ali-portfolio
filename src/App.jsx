import { useEffect, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import CursorFollower from "./components/CursorFollower.jsx";
import FocusCards from "./components/FocusCards.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import SelectedWork from "./components/SelectedWork.jsx";
import Skills from "./components/Skills.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import { useReducedMotion } from "./hooks/useReducedMotion.js";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import { useTheme } from "./hooks/useTheme.js";

const REVEAL_OPTIONS = {
  threshold: 0.14,
  rootMargin: "0px 0px -6% 0px",
};

const WORK_CARD_OPTIONS = {
  threshold: 0,
  rootMargin: "0px 0px 10% 0px",
};

export default function App() {
  const reduced = useReducedMotion();
  const { isLight, toggleTheme } = useTheme();
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);

  /* Preloader + hero entrance */
  useEffect(() => {
    let startTimeout = null;
    let safetyTimeout = null;
    let removeTimeout = null;
    let pageStarted = false;

    const startPage = () => {
      if (pageStarted) {
        return;
      }

      pageStarted = true;
      document.body.classList.add("loaded");
      setLoaderDone(true);

      removeTimeout = window.setTimeout(() => {
        setLoaderVisible(false);
      }, 1000);
    };

    if (reduced) {
      startPage();
    } else {
      startTimeout = window.setTimeout(startPage, 350);
      /* Safety: never trap the page behind the loader */
      safetyTimeout = window.setTimeout(startPage, 1200);
    }

    return () => {
      if (startTimeout) {
        window.clearTimeout(startTimeout);
      }

      if (safetyTimeout) {
        window.clearTimeout(safetyTimeout);
      }

      if (removeTimeout) {
        window.clearTimeout(removeTimeout);
      }

      document.body.classList.remove("loaded");
    };
  }, [reduced]);

  /* Scroll reveals */
  useScrollReveal(".reveal", REVEAL_OPTIONS, reduced);

  /*
    Project cards: left ones enter from the left, right ones
    from the right, tilted on the Z axis until they settle
    (the direction and angle live in the .work-card CSS).
  */
  useScrollReveal(".work-card", WORK_CARD_OPTIONS, reduced);

  return (
    <>
      {loaderVisible ? <Loader done={loaderDone} /> : null}
      <CursorFollower reduced={reduced} />
      <Navbar isLight={isLight} onToggleTheme={toggleTheme} />

      <main id="top">
        <Hero reduced={reduced} />
        <FocusCards reduced={reduced} />
        <SelectedWork />
        <About reduced={reduced} />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
