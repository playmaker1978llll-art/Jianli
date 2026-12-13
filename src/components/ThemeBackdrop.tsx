"use client";

import React, { useEffect, useRef } from "react";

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
  return (
    <div className="noir-horizon pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <StarryGalleryCanvas />
    </div>
  );
}
