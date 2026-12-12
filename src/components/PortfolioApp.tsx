"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { publicAsset } from "@/app/public-asset";
import {
  CREATOR_PROFILE,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  THEME_EDITIONS,
  WEBSITE_INSPIRATIONS,
} from "@/data/portfolio";
import { useTheme } from "./ThemeContext";
import { Navbar } from "./Navbar";
import { ThemeBackdrop } from "./ThemeBackdrop";
import { IntroCurtain } from "./IntroCurtain";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { ProjectModal } from "./ProjectModal";
import {
  ArrowDown,
  ArrowUpRight,
  AtSign,
  Feather,
  Headphones,
  Mail,
  MessageSquare,
} from "lucide-react";

type FilterKey = "all" | ProjectCategory;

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
    if (hasEntered) heroHeading.current?.focus({ preventScroll: true });
  }, [hasEntered]);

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
        <Navbar />

        <section className={hasEntered ? "portfolio-hero" : "portfolio-hero portfolio-hero-preview"}>
          <div className="portfolio-hero-art" aria-hidden="true" />
          <div className="portfolio-hero-title">
            <p className="portfolio-hero-categories">AI 视频 · 小程序 · 软件与网站</p>
            <h1 ref={heroHeading} tabIndex={-1}>个人作品集</h1>
            <p className="portfolio-hero-caption">{CREATOR_PROFILE.heroHeadline}</p>
          </div>

          <div id="edition-bar" className="portfolio-hero-controls">
            <a href="#projects" className="portfolio-hero-link">
              浏览作品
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
        {/* ============================================================
            01 / STATEMENT SECTION
           ============================================================ */}
        <section id="statement" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          {theme === "archive" ? (
            /* Open Two-Page Notebook Spread */
            <div className="theme-card p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6 lg:border-r lg:pr-8" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-widest" style={{ color: "var(--accent)" }}>
                    <Feather className="h-3.5 w-3.5" />
                    手记序言 · PREFACE
                  </div>
                  <h2 className="font-display mt-2 text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                    {CREATOR_PROFILE.statementTitle}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-8" style={{ color: "var(--text-secondary)" }}>
                    {CREATOR_PROFILE.statementParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 lg:pl-2">
                  <div className="font-mono-code text-xs tracking-widest" style={{ color: "var(--accent)" }}>
                    MARGINALIA · 随记三则原则
                  </div>
                  <div className="mt-4 space-y-4">
                    {CREATOR_PROFILE.principles.map((item, idx) => (
                      <div
                        key={item.title}
                        className="border-b pb-4 last:border-b-0 last:pb-0"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-display text-base font-bold" style={{ color: "var(--accent)" }}>
                            {CHINESE_ORDINALS[idx]}、
                          </span>
                          <h3 className="font-display text-base font-bold" style={{ color: "var(--text-primary)" }}>
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 pl-6 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-mono-code text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  {theme === "noir" ? "01 / CURATORIAL FOREWORD" : "01 / CREATOR STATEMENT"}
                </div>
                <h2
                  className="font-display mt-2 text-2xl font-bold sm:text-3xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  {CREATOR_PROFILE.statementTitle}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-7 sm:text-base" style={{ color: "var(--text-secondary)" }}>
                  {CREATOR_PROFILE.statementParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
                {CREATOR_PROFILE.principles.map((item, idx) => (
                  <div key={item.title} className="theme-card flex flex-col justify-between p-5">
                    <div className="flex items-start gap-4">
                      <span
                        className="font-mono-code flex h-8 w-8 shrink-0 items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                          border: "1px solid var(--accent-border)",
                          borderRadius: "var(--radius-btn)",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ============================================================
            02 / PROJECTS SECTION
           ============================================================ */}
        <section
          id="projects"
          className="border-y py-16 sm:py-20"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="projects-heading">
              <div>
                <h2
                  className="portfolio-section-title font-display"
                  style={{ color: "var(--text-primary)" }}
                >
                  {theme === "archive"
                    ? "创作手记总录"
                    : theme === "noir"
                      ? "星空下的数字作品展廊"
                      : "作品陈列"}
                </h2>
              </div>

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
            </div>

            {theme === "archive" ? (
              <div className="archive-notebooks">
                {filteredProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="theme-card archive-notebook group flex cursor-pointer flex-col p-5 sm:p-7"
                  >
                    <div className="flex flex-col justify-between">
                      <div>
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <span className="archive-notebook-stamp font-mono-code">
                            手记 第{CHINESE_ORDINALS[idx] ?? idx + 1}则 · {project.code}
                          </span>
                          <span className="font-mono-code text-xs" style={{ color: "var(--text-muted)" }}>
                            {project.categoryLabel}
                          </span>
                        </div>
                        <div className="archive-notebook-art">
                          <ProjectVisualPreview project={project} compact />
                        </div>
                      </div>
                      <div className="mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
                        状态：{project.status} · {project.durationOrScale}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="text-xs font-semibold tracking-wider" style={{ color: "var(--accent)" }}>
                          [{project.categoryLabel}] · {project.subtitle}
                        </div>
                        <h3
                          className="archive-notebook-title font-display"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                          {project.summary}
                        </p>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div
                            className="border-l-2 pl-3 text-xs leading-6"
                            style={{ borderColor: "var(--accent)", color: "var(--text-secondary)" }}
                          >
                            <div className="font-semibold" style={{ color: "var(--text-primary)" }}>
                              缘起与思考：
                            </div>
                            {project.whyCreated}
                          </div>
                          <div
                            className="border-l-2 pl-3 text-xs leading-6"
                            style={{ borderColor: "var(--border-strong)", color: "var(--text-secondary)" }}
                          >
                            <div className="font-semibold" style={{ color: "var(--accent)" }}>
                              二创/模板批注：
                            </div>
                            {project.tapNowAngle}
                          </div>
                        </div>
                      </div>

                      <div
                        className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {project.toolsOrStack.map((t) => (
                            <span
                              key={t}
                              className="font-mono-code border px-2 py-0.5 text-[11px]"
                              style={{
                                borderColor: "var(--border-subtle)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <button type="button" className="inline-flex cursor-pointer items-center gap-1 font-semibold" style={{ color: "var(--accent)" }}>
                          翻开详录 <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : theme === "noir" ? (
              <div className="noir-exhibition">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="gallery-project group flex cursor-pointer flex-col"
                  >
                    <div className="gallery-visual">
                      <ProjectVisualPreview project={project} compact />
                    </div>

                    <div className="mt-5 flex flex-1 flex-col">
                      <h3
                        className="font-display text-xl font-bold leading-snug transition-colors group-hover:text-[var(--accent)]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono-code text-[11px]" style={{ color: "var(--text-muted)" }}>
                        {project.categoryLabel} · {project.durationOrScale} · {project.status}
                      </p>

                      <p className="mt-3 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                        {project.summary}
                      </p>

                      <div className="mt-3 text-xs leading-6 text-[var(--text-secondary)]">
                        <span className="font-semibold" style={{ color: "var(--accent)" }}>
                          策展短评（为何而作）：
                        </span>
                        {project.whyCreated}
                      </div>

                      <div
                        className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6 text-xs"
                      >
                        <span className="font-mono-code text-[11px]" style={{ color: "var(--text-muted)" }}>
                          {project.toolsOrStack.slice(0, 3).join(" / ")}
                        </span>
                        <button type="button" className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-semibold" style={{ color: "var(--accent)" }}>
                          进入展品档案 <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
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
                          为什么做：
                        </span>
                        <span className="line-clamp-2">{project.whyCreated}</span>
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

        {/* ============================================================
            03 / WEBSITE INSPIRATIONS & PLAYBOOK SECTION
           ============================================================ */}
        <section id="inspirations" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div>
              <h2
                className="portfolio-section-title font-display"
                style={{ color: "var(--text-primary)" }}
              >
                灵感与创作笔记
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
                记录做这个网站与日常刷 IG / TikTok / X 时积攒的判断：它为什么能传播、哪里打动了我、以及怎样转化成别人也能用的玩法。
              </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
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
                    <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                      我看到了什么：
                    </span>
                    <span style={{ color: "var(--text-secondary)" }}>{entry.whatInspiredMe}</span>
                  </div>
                  <div>
                    <span className="font-semibold" style={{ color: "var(--accent)" }}>
                      为什么它能吸引人/成立：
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
                    <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                      如何落地 / 用 TapNow 改得更有意思：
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
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <h2
                  className="font-display mt-2 text-2xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  期待和 TapNow 团队聊一聊
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
                  如果你对我的视频、小程序、启动器或工作流研究感兴趣，欢迎联系我聊聊。
                </p>
                <p className="mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
                  {CREATOR_PROFILE.contact.availability}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:col-span-6">
                <div
                  className="flex items-center gap-3 border p-3.5 text-sm"
                  style={{
                    backgroundColor: "var(--bg-surface-2)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <Mail className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <div className="min-w-0">
                    <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                      个人邮箱
                    </div>
                    <a href={`mailto:${CREATOR_PROFILE.contact.email}`} className="font-mono-code break-all font-medium hover:underline" style={{ color: "var(--text-primary)" }}>
                      {CREATOR_PROFILE.contact.email}
                    </a>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3 border p-3.5 text-sm"
                  style={{
                    backgroundColor: "var(--bg-surface-2)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <MessageSquare className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <div className="min-w-0">
                    <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                      微信联系
                    </div>
                    <div className="font-mono-code truncate font-medium" style={{ color: "var(--text-primary)" }}>
                      {CREATOR_PROFILE.contact.wechat}
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3 border p-3.5 text-sm sm:col-span-2"
                  style={{
                    backgroundColor: "var(--bg-surface-2)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <AtSign className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <div className="min-w-0">
                    <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>常用平台</div>
                    <div className="font-medium" style={{ color: "var(--text-primary)" }}>
                      {CREATOR_PROFILE.contact.socialHandle}
                    </div>
                  </div>
                </div>
              </div>
            </div>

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
