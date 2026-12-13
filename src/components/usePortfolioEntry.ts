"use client";

import { useEffect, useRef, useState } from "react";

const REVEAL_MIDPOINT_MS = 478;
const REVEAL_END_MS = 1020;

export function usePortfolioEntry() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const midpointTimer = useRef<number | undefined>(undefined);
  const endTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(midpointTimer.current);
      window.clearTimeout(endTimer.current);
    },
    [],
  );

  function enter() {
    if (hasEntered || endTimer.current !== undefined) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasEntered(true);
      return;
    }

    setIsRevealing(true);
    midpointTimer.current = window.setTimeout(() => setHasEntered(true), REVEAL_MIDPOINT_MS);
    endTimer.current = window.setTimeout(() => {
      endTimer.current = undefined;
      setIsRevealing(false);
    }, REVEAL_END_MS);
  }

  return { hasEntered, isRevealing, enter };
}
