"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeContext";

const TAU = 2 * Math.PI;

function starlight(inBand: boolean) {
  const x = Math.random();
  const spread = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random());
  const horizon = 0.525 + 0.095 * (2 * x - 1) ** 2;
  const position = horizon + spread * 0.014;
  const bandY = position < 0.52 ? 1.04 - position : position > 0.63 ? 1.26 - position : position;
  const outerY = 0.08 + Math.random() * 0.73;
  const tier = inBand ? Math.random() : 0;
  const alpha = tier < 0.9 ? 0.15 + Math.random() * 0.16 : tier < 0.98 ? 0.38 : 0.55;

  return {
    x,
    y: inBand ? bandY : outerY < 0.52 ? outerY : outerY + 0.11,
    radius: 0.35 + Math.random() * 0.55,
    alpha: inBand ? alpha : alpha * 0.55,
    phase: Math.random() * TAU,
    period: 4000 + Math.random() * 5000,
  };
}

function StarryGalleryCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvasRef.current;
    const drawingContext = element?.getContext("2d");
    if (!element || !drawingContext) return;
    const canvas = element;
    const context = drawingContext;

    const stars = Array.from({ length: 450 }, (_, index) => starlight(index < 342));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;

    function paint(time: number) {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#f1e6d3";

      for (const star of stars) {
        const light = 0.76 + 0.24 * Math.sin((time / star.period) * TAU + star.phase);
        context.globalAlpha = star.alpha * light;
        context.beginPath();
        context.arc(star.x * width, star.y * height, star.radius, 0, TAU);
        context.fill();
      }
    }

    function render(time: number) {
      paint(time);
      frame = window.requestAnimationFrame(render);
    }

    function updateMotion() {
      window.cancelAnimationFrame(frame);
      paint(0);
      if (!motion.matches) frame = window.requestAnimationFrame(render);
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      updateMotion();
    }

    resize();
    window.addEventListener("resize", resize);
    motion.addEventListener("change", updateMotion);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export function ThemeBackdrop() {
  const { theme } = useTheme();
  if (theme === "noir") {
    return (
      <div className="noir-horizon pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <StarryGalleryCanvas />
      </div>
    );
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

  // 赤铁版
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 14%, rgba(225, 29, 46, 0.24), transparent 44%), radial-gradient(circle at 10% 82%, rgba(225, 29, 46, 0.14), transparent 40%), #08080a",
        }}
      />
      {/* Sharp architectural red-black grid */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(225, 29, 46, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* Diagonal high-contrast editorial stripe watermark */}
      <div
        className="absolute -right-28 top-32 h-36 w-[520px] -rotate-12 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #e11d2e, #e11d2e 14px, transparent 14px, transparent 28px)",
        }}
      />

    </div>
  );
}
