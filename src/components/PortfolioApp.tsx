"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { publicAsset } from "@/app/public-asset";
import {
  CREATOR_PROFILE,
  GALLERY_ARTWORK,
  GALLERY_COPY,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  WEBSITE_INSPIRATIONS,
} from "@/data/portfolio";
import { usePortfolioEntry } from "./usePortfolioEntry";
import { Navbar } from "./Navbar";
import { ContactDetails } from "./ContactDetails";
import { CreatorStatement } from "./CreatorStatement";
import DepthText from "./DepthText";
import { NoirExhibition } from "./NoirExhibition";
import { ThemeBackdrop } from "./ThemeBackdrop";
import { IntroCurtain } from "./IntroCurtain";
import { ProjectModal } from "./ProjectModal";
import {
  ArrowDown,
  Headphones,
} from "lucide-react";

type FilterKey = "all" | ProjectCategory;

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "全部作品" },
  { key: "video", label: "AI 生成视频" },
  { key: "miniprogram", label: "自研小程序" },
  { key: "app", label: "自研软件" },
  { key: "website", label: "自建网站" },
];

export function PortfolioApp() {
  const { hasEntered, enter, isRevealing } = usePortfolioEntry();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(() => {
    return {
      all: PORTFOLIO_PROJECTS.length,
      video: PORTFOLIO_PROJECTS.filter((p) => p.category === "video").length,
      miniprogram: PORTFOLIO_PROJECTS.filter((p) => p.category === "miniprogram").length,
      app: PORTFOLIO_PROJECTS.filter((p) => p.category === "app").length,
      website: PORTFOLIO_PROJECTS.filter((p) => p.category === "website").length,
    };
  }, []);

  const heroHeading = useRef<HTMLHeadingElement>(null);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasEntered) return;
    heroHeading.current?.focus({ preventScroll: true });
    const anchor = window.location.hash.slice(1);
    document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
  }, [hasEntered]);

  const introduction = (
    <section id="statement" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <CreatorStatement />
      <div id="intro-contact" className="mt-10 border-t border-[var(--border-subtle)] pt-8 sm:mt-14 sm:pt-10">
        <ContactDetails />
      </div>
    </section>
  );
  const projectFilters = (
    <div className="project-filters" role="group" aria-label="筛选作品">
      {FILTER_OPTIONS.map((opt) => {
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => setActiveFilter(opt.key)}
            aria-pressed={activeFilter === opt.key}
          >
            <span>{opt.label}</span>
            <span className="font-mono-code opacity-75">{counts[opt.key]}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div id="top" className="portfolio-top relative min-h-screen">
      <ThemeBackdrop />
      {!hasEntered && (
        <button
          type="button"
          className="portfolio-entry"
          onClick={enter}
          aria-label="进入个人作品集"
          data-revealing={isRevealing}
        >
          <span className="portfolio-entry-label">
            进入作品集
            <ArrowDown size={15} aria-hidden="true" />
          </span>
        </button>
      )}

      <div className="relative z-10" inert={!hasEntered} data-revealing={isRevealing}>
        {isRevealing && <IntroCurtain />}
        <Navbar hero={hero} />

        <section ref={hero} className={hasEntered ? "portfolio-hero" : "portfolio-hero portfolio-hero-preview"}>
          <Image
            className="portfolio-hero-art"
            src={publicAsset(GALLERY_ARTWORK.src)}
            alt={GALLERY_ARTWORK.alt}
            width={GALLERY_ARTWORK.width}
            height={GALLERY_ARTWORK.height}
            priority
          />
          <div className="portfolio-hero-title">
            <p className="portfolio-hero-categories">星空画廊</p>
            <h1 ref={heroHeading} tabIndex={-1}>
              <DepthText
                key={hasEntered ? "entered" : "preview"}
                text="个人作品集"
                layers={34}
                depth={2.4}
                depthColor="#3b82f6"
                gradientDepth={false}
                hoverPush={0.5}
                float={false}
                tilt={7.5}
                pointerTracking={hasEntered}
                smoothing={0.14}
                perspective={900}
                autoOrbit={hasEntered}
                orbitSpeed={0.35}
                fontSize="clamp(3rem, 12vw, 7rem)"
                fontWeight={900}
                shadow
                outline={false}
                intro={hasEntered}
                faceColor="currentColor"
              />
            </h1>
            <p className="portfolio-hero-caption">{GALLERY_COPY.heroCaption}</p>
            <a href="#projects" className="portfolio-hero-link">
              {GALLERY_COPY.projectLink}
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </section>

        <NoirExhibition
          projects={filteredProjects}
          intro={introduction}
          filters={projectFilters}
          showFullExhibition={activeFilter === "all"}
          onOpen={setSelectedProject}
        />

        {/* ============================================================
            03 / WEBSITE INSPIRATIONS & PLAYBOOK SECTION
           ============================================================ */}
        <section id="inspirations" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div>
              <h2
                className="portfolio-section-title font-display"
                style={{ color: "var(--text-primary)" }}
              >
                {GALLERY_COPY.inspirationsTitle}
              </h2>
          </div>

          <div className="edition-inspirations mt-10 grid gap-6 md:grid-cols-2">
            {WEBSITE_INSPIRATIONS.map((entry) => (
              <article
                key={entry.id}
                className="theme-card flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-code px-2 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-border)",
                      borderRadius: "var(--radius-btn)",
                    }}
                  >
                    {entry.index}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {entry.platformTag} · {entry.sourceName}
                  </span>
                </div>

                <h3
                  className="font-display mt-4 text-xl font-bold leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  {entry.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-7">
                  <div>
                    <span className="mr-2 font-semibold" style={{ color: "var(--text-primary)" }}>
                      {GALLERY_COPY.inspirationLabels[0]}
                    </span>
                    <span style={{ color: "var(--text-secondary)" }}>{entry.whatInspiredMe}</span>
                  </div>
                  <div>
                    <span className="mr-2 font-semibold" style={{ color: "var(--accent)" }}>
                      {GALLERY_COPY.inspirationLabels[1]}
                    </span>
                    <span style={{ color: "var(--text-secondary)" }}>{entry.whyItSpread}</span>
                  </div>
                  <div
                    className="border p-3 text-xs leading-6"
                    style={{
                      backgroundColor: "var(--bg-surface-2)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                      borderRadius: "var(--radius-btn)",
                    }}
                  >
                    <span className="mr-2 font-semibold" style={{ color: "var(--text-primary)" }}>
                      {GALLERY_COPY.inspirationLabels[2]}
                    </span>
                    {entry.howToRemixWithTapNow}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code border px-2 py-0.5 text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-muted)",
                        borderRadius: "var(--radius-btn)",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============================================================
            04 / CONTACT & FOOTER
           ============================================================ */}
        <footer
          id="contact"
          className="border-t py-14"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ContactDetails />

            <div
              className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
            >
              <div>
                © {new Date().getFullYear()} {CREATOR_PROFILE.name} · {CREATOR_PROFILE.roleTitle}
              </div>
            </div>
            <details className="mx-auto mt-7 w-fit max-w-full text-center text-xs text-[var(--text-muted)]">
              <summary className="mx-auto flex w-fit cursor-pointer items-center gap-2 rounded px-3 py-2 hover:text-[var(--accent-hover)]">
                <Headphones size={15} aria-hidden="true" />
                音乐彩蛋
              </summary>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">QQ 音乐 · 冷热交替处</p>
              <Image
                src={publicAsset("/projects/qq-music-profile.png")}
                alt="QQ 音乐账号「冷热交替处」的主页截图"
                width={860}
                height={320}
                className="mt-3 h-auto w-full max-w-sm rounded"
              />
            </details>
          </div>
        </footer>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
