"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { publicAsset } from "@/app/public-asset";
import {
  CREATOR_PROFILE,
  CREATOR_TOOLKIT,
  EDITION_COPY,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  THEME_EDITIONS,
  WEBSITE_INSPIRATIONS,
} from "@/data/portfolio";
import { useTheme } from "./ThemeContext";
import { Navbar } from "./Navbar";
import { ContactDetails } from "./ContactDetails";
import { CreatorLanyard } from "./CreatorLanyard";
import { CreatorPhilosophy } from "./CreatorPhilosophy";
import { CreatorProfileBorder } from "./CreatorProfileBorder";
import { CreatorStatement } from "./CreatorStatement";
import DepthText from "./DepthText";
import { NoirExhibition } from "./NoirExhibition";
import { ThemeBackdrop } from "./ThemeBackdrop";
import { IntroCurtain } from "./IntroCurtain";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { SectionReveal } from "./SectionReveal";
import { PortfolioEntry } from "./PortfolioEntry";
import {
  ArrowDown,
  ArrowUpRight,
  Headphones,
} from "lucide-react";

type FilterKey = "all" | ProjectCategory;

const ProjectModal = dynamic(() => import("./ProjectModal").then((module) => module.ProjectModal), { ssr: false });

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "全部作品" },
  { key: "video", label: "AI 生成视频" },
  { key: "miniprogram", label: "自研小程序" },
  { key: "app", label: "自研软件" },
  { key: "website", label: "自建网站" },
];

const CHINESE_ORDINALS = ["壹", "贰", "叁", "肆", "伍", "陆"];

export function PortfolioApp() {
  const { theme, setTheme, hasEntered, enter, isRevealing } = useTheme();
  const editionCopy = EDITION_COPY[theme];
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

  useEffect(() => {
    if (!hasEntered) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      heroHeading.current?.focus({ preventScroll: true });
    }
  }, [hasEntered, theme]);

  const introduction = (
    <section id="statement" aria-labelledby="creator-about-heading" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <CreatorProfileBorder theme={theme}>
        <div className="creator-profile-copy">
          <div className="creator-profile-identity">
            <p lang="en" className="creator-profile-label">ABOUT ME</p>
            <h2 id="creator-about-heading" className="creator-profile-heading font-display">吴善正</h2>
            <p className="creator-profile-role">AI 视频创作 · 独立开发 · 游戏与社区策划</p>
            <p className="creator-profile-intent">求职意向 · AI 内容创作实习</p>
            <p className="creator-profile-description">
              我做过 AI 短片，也做过前后端开发，独立完成过微信小程序、Android 软件和网站。管理《我的世界》公会时，我做了一个启动器，方便成员使用同一套整合包，也为两个 Minecraft 服务器提供过策划参考。
            </p>
          </div>
          <CreatorPhilosophy />
        </div>
        <div className="creator-profile-sidebar">
          <div className="creator-id-card">
            <CreatorLanyard />
            <p className="creator-id-caption">
              <span><time dateTime="2008-01-07">2008 年 1 月 7 日</time>出生</span>
              <span>沈阳 · 在校就读</span>
            </p>
          </div>
          <div className="creator-toolkit">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">常用工具</h3>
            <ul className="creator-toolkit-list">
              {CREATOR_TOOLKIT.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <dl className="creator-toolkit-meta">
              <div><dt>开发语言</dt><dd>{CREATOR_TOOLKIT.language}</dd></div>
              <div><dt>正在学习</dt><dd>{CREATOR_TOOLKIT.learning}</dd></div>
            </dl>
          </div>
        </div>
      </CreatorProfileBorder>
      <div className="mt-10 sm:mt-14">
        <CreatorStatement theme={theme} />
      </div>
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
      {!hasEntered && <PortfolioEntry onEnter={enter} isRevealing={isRevealing} />}

      <div className="portfolio-content relative z-10" inert={!hasEntered} data-entered={hasEntered} data-revealing={isRevealing}>
        {isRevealing && <IntroCurtain />}
        {hasEntered && <Navbar />}

        <section className={hasEntered ? "portfolio-hero" : "portfolio-hero portfolio-hero-preview"}>
          <div className="portfolio-hero-art" aria-hidden="true" />
          <div className="portfolio-hero-title" key={theme}>
            <p className="portfolio-hero-categories">
              {theme === "crimson" ? "AI 视频 · 小程序 · 软件与网站" : theme === "archive" ? "复盘手记" : "暗夜画廊"}
            </p>
            <h1 ref={heroHeading} tabIndex={-1}>
              <span className="portfolio-heading-mask">
                <span className="portfolio-heading-motion">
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
                </span>
              </span>
            </h1>
            <p className="portfolio-hero-caption">{editionCopy.heroCaption}</p>
          </div>

          <div id="edition-bar" className="portfolio-hero-controls">
            <a href="#projects" className="portfolio-hero-link">
              {editionCopy.projectLink}
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            <div className="portfolio-editions" role="group" aria-label="作品集风格">
              {THEME_EDITIONS.map((edition) => (
                <button
                  key={edition.id}
                  type="button"
                  data-edition={edition.id}
                  aria-pressed={edition.id === theme}
                  onClick={() => setTheme(edition.id)}
                >
                  {edition.shortName}
                </button>
              ))}
            </div>
          </div>
        </section>
        {hasEntered && <>
        {introduction}
        {theme === "noir" ? (
          <NoirExhibition
            projects={filteredProjects}
            filters={projectFilters}
            showFullExhibition={activeFilter === "all"}
            onOpen={setSelectedProject}
          />
        ) : (
          <>
            <section
              id="projects"
              className="border-y py-16 sm:py-20"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="projects-heading">
                  <SectionReveal title={editionCopy.projectsDisplayTitle}>
                    <h2
                      className="portfolio-section-title font-display"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {editionCopy.projectsTitle}
                    </h2>
                  </SectionReveal>

                  {projectFilters}
                </div>

                {theme === "archive" ? (
                  <div className="archive-notebooks">
                    {filteredProjects.map((project) => (
                      <article
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className="theme-card archive-notebook group flex cursor-pointer flex-col p-5 sm:p-7"
                      >
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="archive-notebook-stamp font-mono-code">手记 · {project.code}</span>
                          <span className="text-xs text-[var(--text-muted)]">{project.durationOrScale}</span>
                        </div>
                        <h3 className="archive-notebook-title font-display">{project.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{project.whyCreated}</p>

                        <figure className="mt-5">
                          <div className="archive-notebook-art">
                            <ProjectVisualPreview project={project} compact />
                          </div>
                          <figcaption className="mt-2 text-xs leading-6 text-[var(--text-muted)]">{project.subtitle}</figcaption>
                        </figure>

                        <aside className="mt-4 border-l-2 border-[var(--border-strong)] pl-3 text-xs leading-6 text-[var(--text-secondary)]">
                          <p className="mb-1 font-semibold text-[var(--accent)]">下次想试</p>
                          <p>{project.tapNowAngle}</p>
                        </aside>
                        <button type="button" className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1 border-t border-[var(--border-subtle)] pt-3 text-xs font-semibold text-[var(--accent)]">
                          翻开详录 <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="iron-exhibition">
                    {filteredProjects.map((project) => (
                      <article
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className="iron-project group cursor-pointer"
                        data-project={project.id}
                      >
                        <div className="iron-visual">
                          <ProjectVisualPreview project={project} compact />
                        </div>

                        <div className="iron-project-copy">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-medium" style={{ color: "var(--accent)" }}>
                              {project.categoryLabel}
                            </span>
                            <span className="font-mono-code" style={{ color: "var(--text-muted)" }}>
                              {project.status}
                            </span>
                          </div>

                          <h3
                            className="iron-project-title font-display transition-colors group-hover:text-[var(--accent-hover)]"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {project.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                            {project.summary}
                          </p>

                          <div
                            className="mt-4 border-l-2 pl-3 text-xs leading-5"
                            style={{
                              borderColor: "var(--accent)",
                              color: "var(--text-muted)",
                            }}
                          >
                            <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                              制作细节
                            </span>
                            <p className="mt-1">{project.keyHighlights[0]}</p>
                          </div>

                          <div
                            className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
                            style={{ borderColor: "var(--border-subtle)" }}
                          >
                            <div className="flex flex-wrap gap-1.5">
                              {project.toolsOrStack.slice(0, 2).map((t) => (
                                <span
                                  key={t}
                                  className="font-mono-code px-2 py-0.5 text-[11px]"
                                  style={{
                                    backgroundColor: "var(--bg-surface-2)",
                                    color: "var(--text-secondary)",
                                    borderRadius: "var(--radius-btn)",
                                  }}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            <button
                              type="button"
                              className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-semibold"
                              style={{ color: "var(--accent)" }}
                            >
                              展开拆解
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* ============================================================
            03 / WEBSITE INSPIRATIONS & PLAYBOOK SECTION
           ============================================================ */}
        <section id="inspirations" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          {theme === "noir" && <div className="noir-notes-backplate" aria-hidden="true" />}
          <SectionReveal title={editionCopy.inspirationsDisplayTitle}>
            <h2 className="portfolio-section-title font-display">
              {editionCopy.inspirationsTitle}
            </h2>
          </SectionReveal>

          <div className="edition-inspirations mt-10 grid gap-6 md:grid-cols-2">
            {WEBSITE_INSPIRATIONS.map((entry, idx) => (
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
                    {theme === "archive"
                      ? `批注 · 第${CHINESE_ORDINALS[idx] ?? idx + 1}页`
                      : theme === "noir"
                        ? `STARLIGHT NOTE 0${idx + 1}`
                        : entry.index}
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
                      {editionCopy.inspirationLabels[0]}
                    </span>
                    <span style={{ color: "var(--text-secondary)" }}>{entry.whatInspiredMe}</span>
                  </div>
                  <div>
                    <span className="mr-2 font-semibold" style={{ color: "var(--accent)" }}>
                      {editionCopy.inspirationLabels[1]}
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
                      {editionCopy.inspirationLabels[2]}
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
              <div className="flex flex-wrap items-center gap-2">
                <span>切换风格版本：</span>
                {THEME_EDITIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className="cursor-pointer underline-offset-4 hover:underline"
                    style={{
                      color: theme === item.id ? "var(--accent)" : "var(--text-secondary)",
                      fontWeight: theme === item.id ? 600 : 400,
                    }}
                  >
                    {item.shortName}
                  </button>
                ))}
              </div>
            </div>
            <details className="mx-auto mt-7 w-fit max-w-full text-center text-xs text-[var(--text-muted)]">
              <summary className="mx-auto flex w-fit cursor-pointer items-center gap-2 rounded px-3 py-2 hover:text-[var(--accent-hover)]">
                <Headphones size={15} aria-hidden="true" />
                音乐彩蛋
              </summary>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">QQ 音乐 · 冷热交替处</p>
              <Image
                src={publicAsset("/projects/qq-music-profile.webp")}
                alt="QQ 音乐账号「冷热交替处」的主页截图"
                width={860}
                height={320}
                className="mt-3 h-auto w-full max-w-sm rounded"
              />
            </details>
          </div>
        </footer>
        </>}
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  );
}
