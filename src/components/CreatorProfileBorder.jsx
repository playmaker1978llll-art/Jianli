"use client";

import { useEffect, useRef, useState } from "react";
import BorderGlow from "./BorderGlow";

const finishes = {
  crimson: {
    backgroundColor: "#111115",
    glowColor: "356 81 59",
    colors: ["#e11d2e", "#98362f", "#cf6957"],
  },
  noir: {
    backgroundColor: "rgb(16 16 19 / 93%)",
    glowColor: "35 63 71",
    colors: ["#e2b887", "#a46e46", "#dbc39e"],
  },
};

export function CreatorProfileBorder({ theme, children }) {
  const frame = useRef(null);
  const [animatedTheme, setAnimatedTheme] = useState(null);

  useEffect(() => {
    if (theme === "archive" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setAnimatedTheme(theme);
      observer.disconnect();
    }, { rootMargin: "0px 0px -12% 0px" });

    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [theme]);

  const panel = <div className="creator-intro-layout creator-profile-panel">{children}</div>;

  if (theme === "archive") {
    return <div className="creator-notebook">{panel}</div>;
  }

  return (
    <div ref={frame} className="creator-profile-frame">
      <BorderGlow
        className="creator-profile-border"
        edgeSensitivity={29}
        borderRadius={28}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={25}
        fillOpacity={0.16}
        animated={animatedTheme === theme}
        {...finishes[theme]}
      >
        {panel}
      </BorderGlow>
    </div>
  );
}
