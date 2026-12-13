"use client";

import { ArrowDown } from "lucide-react";
import SpecularButton from "./SpecularButton";

export function PortfolioEntry({ onEnter, isRevealing }) {
  return (
    <div
      className="portfolio-entry"
      data-revealing={isRevealing}
      onClick={(event) => {
        if (event.target === event.currentTarget) onEnter();
      }}
    >
      <SpecularButton
        aria-label="进入个人作品集"
        size="lg"
        radius={18}
        tint="#ffffff"
        tintOpacity={0.04}
        textColor="#f5f5f5"
        lineColor="#ffffff"
        baseColor="#525252"
        intensity={1}
        idleIntensity={0.35}
        shineSize={14}
        shineFade={34}
        thickness={1.2}
        glow={2}
        followMouse
        proximity={250}
        onClick={onEnter}
      >
        进入作品集 <ArrowDown size={15} aria-hidden="true" />
      </SpecularButton>
    </div>
  );
}
