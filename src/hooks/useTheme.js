import { useCallback, useEffect, useState } from "react";

const THEME_STORAGE_KEY = "haider-portfolio-theme-v2";

/*
  The chosen mode is saved in every place a refresh might keep
  (frame name, session and local storage, cookie), so a refresh
  comes back in the same mode even where the in-app browser
  clears web storage. The inline script in index.html restores
  it before the page paints.
*/
function saveTheme(theme) {
  try {
    const otherParts = (window.name || "").split(";").filter((part) => {
      return part !== "" && part.indexOf(THEME_STORAGE_KEY + "=") !== 0;
    });

    otherParts.push(THEME_STORAGE_KEY + "=" + theme);
    window.name = otherParts.join(";");
  } catch (error) {
    /* Frame name unavailable: other places still save. */
  }

  try {
    window.sessionStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    /* Session storage blocked: other places still save. */
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    /* Local storage blocked: other places still save. */
  }

  try {
    document.cookie =
      THEME_STORAGE_KEY +
      "=" +
      theme +
      "; max-age=31536000; path=/; SameSite=Lax";
  } catch (error) {
    /* Cookies blocked: other places still save. */
  }
}

function currentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  useEffect(() => {
    const themeColorMeta = document.getElementById("themeColor");

    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "light" ? "#ffffff" : "#0a0a0b",
      );
    }

    /*
      Re-save the restored mode into every place, so whichever
      one survived this refresh seeds the others again.
    */
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    /*
      Back/forward-cache restore after a refresh: keep the
      toggle label and saved mode in step with the page.
    */
    const onPageShow = () => {
      const restoredTheme = currentTheme();

      setTheme(restoredTheme);
      saveTheme(restoredTheme);
    };

    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = currentTheme() === "light" ? "dark" : "light";

    document.documentElement.classList.add("theme-switching");
    document.documentElement.dataset.theme = nextTheme;
    saveTheme(nextTheme);
    setTheme(nextTheme);

    window.setTimeout(() => {
      document.documentElement.classList.remove("theme-switching");
    }, 500);
  }, []);

  return {
    theme,
    isLight: theme === "light",
    toggleTheme,
  };
}
