"use client";

import Image from "next/image";
import React from "react";
import { publicAsset } from "@/app/public-asset";
import { PortfolioProject } from "@/data/portfolio";
import { useTheme } from "./ThemeContext";
import { Film, Globe, Monitor, Play, Smartphone } from "lucide-react";

interface ProjectVisualPreviewProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function ProjectVisualPreview({ project, compact = true }: ProjectVisualPreviewProps) {
  const { theme } = useTheme();
  const { visualAccent, category, videoUrl, posterUrl, posterSize } = project;
  const poster = posterUrl ? publicAsset(posterUrl) : undefined;

  if (!compact && videoUrl) {
    return (
      <div
        className="flex justify-center overflow-hidden border"
        style={{
          borderColor: "var(--border-subtle)",
          borderRadius: "var(--radius-card)",
          backgroundColor: "#000",
        }}
      >
        <video
          src={publicAsset(videoUrl)}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className="block max-h-[66dvh] max-w-full object-contain"
        />
      </div>
    );
  }

  if (poster) {
    if (!compact) {
      return (
        <Image
          src={poster}
          alt={`${project.title}的界面截图`}
          width={posterSize?.width ?? 1475}
          height={posterSize?.height ?? 850}
          className="mx-auto h-auto max-h-[70dvh] w-auto max-w-full rounded-[var(--radius-card)] border border-[var(--border-subtle)] object-contain"
        />
      );
    }

    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-black">
        <Image src={poster} alt="" fill className={posterSize && posterSize.height > posterSize.width ? "object-cover object-top" : "object-cover"} sizes="(max-width: 640px) 100vw, 50vw" />
        {videoUrl && (
          <span className="absolute inset-0 grid place-items-center bg-black/15" aria-hidden="true">
            <Play className="h-11 w-11 rounded-full bg-black/70 p-3 text-white" />
          </span>
        )}
      </div>
    );
  }

  const CategoryIcon =
    category === "video" ? Film : category === "miniprogram" ? Smartphone : category === "app" ? Monitor : Globe;

  // Theme-adapted visual frame styling
  const frameBg =
    theme === "archive"
      ? "linear-gradient(135deg, #3b2d22 0%, #241b14 70%, #5c241c 100%)"
      : theme === "noir"
        ? "linear-gradient(155deg, #171719, #08080b)"
        : `linear-gradient(135deg, ${visualAccent.secondary} 0%, #09090b 65%, ${visualAccent.primary}33 100%)`;

  const highlightHex = theme === "noir" ? "#e2b887" : theme === "archive" ? "#c2410c" : visualAccent.primary;

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border"
      style={{
        borderColor: theme === "noir" ? "rgba(226,184,135,0.28)" : "var(--border-subtle)",
        borderRadius: "calc(var(--radius-card) - 1px)",
        background: frameBg,
      }}
    >
      {/* Archive sepia photo corner marks */}
      {theme === "archive" && (
        <div className="pointer-events-none absolute inset-2.5 border border-amber-100/20">
          <span className="absolute -left-1 -top-1 h-2.5 w-2.5 border-l-2 border-t-2 border-amber-200/45" />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 border-r-2 border-t-2 border-amber-200/45" />
          <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-amber-200/45" />
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b-2 border-r-2 border-amber-200/45" />
        </div>
      )}

      {/* Pattern overlays */}
      {visualAccent.pattern === "cinema" && theme === "crimson" && (
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <div className="absolute inset-x-0 top-3 h-px" style={{ backgroundColor: highlightHex }} />
          <div className="absolute inset-x-0 bottom-3 h-px" style={{ backgroundColor: highlightHex }} />
        </div>
      )}

      {visualAccent.pattern === "grid" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(to right, ${highlightHex}55 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      )}

      {visualAccent.pattern === "signal" && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30">
          <div className="h-32 w-32 rounded-full border-2" style={{ borderColor: highlightHex }} />
          <div className="absolute h-48 w-48 rounded-full border border-dashed border-white/40" />
        </div>
      )}

      {/* Top badge */}
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
        <span
          className="font-mono-code inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium tracking-wider text-white"
          style={{
            backgroundColor: "rgba(9, 9, 11, 0.72)",
            border: `1px solid ${highlightHex}88`,
            borderRadius: "var(--radius-btn)",
          }}
        >
          <CategoryIcon className="h-3 w-3" style={{ color: highlightHex }} />
          {visualAccent.badgeText}
        </span>

        <span className="font-mono-code rounded bg-black/60 px-2 py-0.5 text-[10px] text-zinc-200">
          {project.code}
        </span>
      </div>

      {/* Center focal cue */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        {category === "video" ? (
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full border text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
            style={{
              backgroundColor: `${highlightHex}dd`,
              borderColor: "rgba(255,255,255,0.45)",
            }}
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </div>
        ) : (
          <div
            className="flex h-11 w-11 items-center justify-center rounded-lg border text-white transition-transform duration-300 group-hover:scale-110"
            style={{
              backgroundColor: "rgba(15, 15, 20, 0.82)",
              borderColor: `${highlightHex}99`,
            }}
          >
            <CategoryIcon className="h-5 w-5" style={{ color: highlightHex }} />
          </div>
        )}
        <p className="mt-2.5 max-w-[85%] truncate text-xs font-medium text-white/90">
          {videoUrl
            ? "点击播放成片与查看复盘"
            : theme === "archive"
              ? "翻阅手记条目 · 原由与复盘"
              : theme === "noir"
                ? "走近展品 · 查看策展与成片"
                : "点击展开创作缘起 · 二创拆解"}
        </p>
      </div>

      {/* Bottom accent bar */}
      <div
        className="absolute bottom-0 left-0 h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${highlightHex}, transparent)`,
        }}
      />
    </div>
  );
}
