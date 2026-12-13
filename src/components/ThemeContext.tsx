"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { THEME_EDITIONS, ThemeId } from "@/data/portfolio";

interface ThemeContextValue {
  theme: ThemeId;
  isThemeReady: boolean;
  setTheme: (next: ThemeId) => void;
  hasEntered: boolean;
  enter: () => void;
  isRevealing: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "portfolio-edition-theme";
// Change the edition while all the bands overlap, then unmount after the last one exits.
const REVEAL_MIDPOINT_MS = 478;
const REVEAL_END_MS = 1020;

function isValidTheme(value: string | null): value is ThemeId {
  return THEME_EDITIONS.some((item) => item.id === value);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("crimson");
  const [isThemeReady, setIsThemeReady] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const midpointTimer = useRef<number | undefined>(undefined);
  const endTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryTheme = params.get("theme");
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // URL-based editions also work when storage is disabled.
    }

    const initial: ThemeId = isValidTheme(queryTheme)
      ? queryTheme
      : isValidTheme(saved)
        ? saved
        : "crimson";

    const themeFrame = window.requestAnimationFrame(() => {
      setThemeState(initial);
      setIsThemeReady(true);
      document.documentElement.setAttribute("data-theme", initial);
    });

    return () => {
      window.cancelAnimationFrame(themeFrame);
      window.clearTimeout(midpointTimer.current);
      window.clearTimeout(endTimer.current);
    };
  }, []);

  const reveal = (atMidpoint?: () => void) => {
    if (endTimer.current !== undefined) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      atMidpoint?.();
      return;
    }

    setIsRevealing(true);
    if (atMidpoint) midpointTimer.current = window.setTimeout(atMidpoint, REVEAL_MIDPOINT_MS);
    endTimer.current = window.setTimeout(() => {
      endTimer.current = undefined;
      setIsRevealing(false);
    }, REVEAL_END_MS);
  };

  const enter = () => {
    reveal(() => setHasEntered(true));
  };

  const setTheme = (next: ThemeId) => {
    if (next === theme) return;

    reveal(() => {
      setThemeState(next);
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // The current selection remains shareable through the URL.
      }

      const url = new URL(window.location.href);
      url.searchParams.set("theme", next);
      url.hash = "";
      window.history.replaceState(window.history.state, "", url);
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, isThemeReady, setTheme, hasEntered, enter, isRevealing }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
