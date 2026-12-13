"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";

const Topography = dynamic(() => import("./Topography"), { ssr: false });
const HoloMosaic = dynamic(() => import("./HoloMosaic"), { ssr: false });
const MAX_BACKGROUND_PIXELS = 1_100_000;

function NoirMosaic({ dpr }: { dpr: number }) {
  const [isHeroInView, setIsHeroInView] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".portfolio-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroInView(entry.intersectionRatio >= 0.5);
    }, { threshold: 0.5 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="noir-mosaic pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <HoloMosaic
        color="#120f17"
        metalColor="#e8ebf1"
        spectrum="full"
        tileSize={1}
        gap={0.08}
        scatter={0.3}
        tilt={0.35}
        saturation={0.1}
        intensity={1.25}
        ripple={0.6}
        glitter={0.85}
        sheen={0.8}
        grain={0.08}
        speed={0.5}
        intro
        mouseInteraction={isHeroInView}
        flipOnClick={isHeroInView}
        fade={0.2}
        dpr={dpr}
      />
    </div>
  );
}

export function ThemeBackdrop() {
  const { theme, isThemeReady } = useTheme();
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    if (!isThemeReady || theme === "archive") return;
    const update = () => {
      const viewportPixels = window.innerWidth * window.innerHeight;
      setDpr(Math.min(1, Math.sqrt(MAX_BACKGROUND_PIXELS / viewportPixels)));
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [isThemeReady, theme]);

  if (theme === "noir") {
    return <NoirMosaic dpr={dpr} />;
  }

  if (theme === "archive") {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Aged warm paper vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(250, 246, 236, 0.5), rgba(224, 214, 193, 0.72)), #efe8d8",
          }}
        />
        {/* Horizontal vintage notebook ruled lines */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(120, 96, 72, 0.13) 31px, rgba(120, 96, 72, 0.13) 32px)",
          }}
        />
        {/* Double vertical margin rule on desktop */}
        <div
          className="absolute bottom-0 left-[6%] top-0 hidden w-1.5 border-l border-r lg:block"
          style={{ borderColor: "rgba(153, 27, 27, 0.22)" }}
        />
        {/* Vintage archival marginalia & faded ink stamps in background */}
        <div className="absolute left-[8%] top-28 hidden max-w-[140px] select-none -rotate-2 lg:block">
          <div
            className="border-2 px-2 py-1 text-center font-serif text-xs font-bold tracking-widest opacity-25"
            style={{ borderColor: "#8b261d", color: "#8b261d" }}
          >
            创作手记 · 归档
          </div>
          <p className="mt-2 font-serif text-[11px] leading-5 text-stone-700/35">
            注：每段成品背后，皆留有起念缘由与复盘批注。
          </p>
        </div>

        <div className="absolute bottom-14 right-[5%] hidden select-none rotate-3 lg:block">
          <div
            className="rounded-full border-2 border-dashed px-4 py-3 text-center font-serif text-[11px] font-semibold tracking-widest opacity-20"
            style={{ borderColor: "#7c2d12", color: "#7c2d12" }}
          >
            FIELD NOTES
            <br />
            贰零贰陆 · 整理稿
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="crimson-terrain pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {isThemeReady && <Topography
        color="#e02f2f"
        lineCount={26}
        lineWidth={1.2}
        elevation={1}
        foreground={0.2}
        tilt={24}
        speed={0.25}
        direction="forward"
        glow={1}
        depthOfField={0.7}
        fog={0.35}
        hoverEffect="light"
        clickEffect="pulse"
        markers="dots"
        glitch={0.35}
        dpr={dpr}
        style={{ opacity: 0.76 }}
      />}
    </div>
  );
}
