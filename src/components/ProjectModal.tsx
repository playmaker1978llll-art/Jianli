"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { publicAsset } from "@/app/public-asset";
import { PortfolioProject } from "@/data/portfolio";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import {
  BarChart3,
  CheckCircle2,
  ExternalLink,
  FileText,
  Lightbulb,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border p-5 sm:p-8"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-strong)",
          borderRadius: "var(--radius-card)",
          boxShadow: "0 25px 60px -15px rgba(0,0,0,0.7)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: "var(--bg-surface-2)",
            borderColor: "var(--border-subtle)",
            borderRadius: "var(--radius-btn)",
            color: "var(--text-primary)",
          }}
          aria-label="关闭详情"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header metadata */}
        <div className="mb-4 flex flex-wrap items-center gap-2 pr-10">
          <span
            className="font-mono-code px-2.5 py-0.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--text-on-accent)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            {project.code}
          </span>
          <span
            className="border px-2.5 py-0.5 text-xs"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            {project.categoryLabel}
          </span>
          <span className="font-mono-code text-xs" style={{ color: "var(--text-muted)" }}>
            {[project.durationOrScale, project.status].join(" · ")}
          </span>
        </div>

        <h2
          id="modal-project-title"
          className="font-display text-2xl font-bold leading-snug sm:text-3xl"
          style={{ color: "var(--text-primary)" }}
        >
          {project.title}
        </h2>
        <p className="mt-1.5 text-sm" style={{ color: "var(--text-muted)" }}>
          {project.subtitle}
        </p>

        {/* Visual or Video Player */}
        <div className="mt-6">
          <ProjectVisualPreview project={project} compact={false} />
        </div>

        {/* Summary */}
        <p className="mt-6 text-sm leading-7 sm:text-base" style={{ color: "var(--text-secondary)" }}>
          {project.summary}
        </p>

        {project.screenshots && (
          <div className="mt-6 grid gap-5">
            {project.screenshots.map(({ src, label, width, height }) => (
              <figure key={src}>
                <Image src={publicAsset(src)} alt={label} width={width} height={height} className="h-auto w-full rounded border border-[var(--border-subtle)]" />
                <figcaption className="mt-2 text-xs text-[var(--text-muted)]">{label}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {project.miniProgramCode && (
          <div className="mt-5 flex flex-wrap items-center gap-4 border border-[var(--border-subtle)] p-3">
            <Image
              src={publicAsset(project.miniProgramCode)}
              alt="性格人格探究殿微信小程序码"
              width={715}
              height={581}
              className="h-auto w-36 rounded bg-white"
            />
            <p className="max-w-xs text-sm leading-6 text-[var(--text-secondary)]">{project.accessNote}</p>
          </div>
        )}

        {/* Structured Review Blocks */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div
            className="border p-4"
            style={{
              backgroundColor: "var(--bg-surface-2)",
              borderColor: "var(--border-subtle)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--accent)" }}>
              <FileText className="h-4 w-4" />
              为什么值得做（立项原因）
            </div>
            <p className="text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
              {project.whyCreated}
            </p>
          </div>

          <div
            className="border p-4"
            style={{
              backgroundColor: "var(--bg-surface-2)",
              borderColor: "var(--border-subtle)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--accent)" }}>
              <Lightbulb className="h-4 w-4" />
              灵感来源与网感观察
            </div>
            <p className="text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
              {project.inspirationSource}
            </p>
          </div>
        </div>

        {/* TapNow / Template Remix Angle */}
        <div
          className="mt-4 border p-4"
          style={{
            backgroundColor: "var(--accent-soft)",
            borderColor: "var(--accent-border)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--accent)" }}>
            <Sparkles className="h-4 w-4" />
            如果用 TapNow 二创 / 模板化思路
          </div>
          <p className="text-sm leading-6" style={{ color: "var(--text-primary)" }}>
            {project.tapNowAngle}
          </p>
        </div>

        {/* Key Highlights & Metrics */}
        <div
          className="mt-4 border p-4"
          style={{
            borderColor: "var(--border-subtle)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            <CheckCircle2 className="h-4 w-4" style={{ color: "var(--accent)" }} />
            执行细节与方法论沉淀
          </div>
          <ul className="space-y-2">
            {project.keyHighlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-sm leading-6"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {project.metricsOrReview && (
            <div
              className="mt-4 flex items-start gap-2 border-t pt-3 text-xs leading-6"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
            >
              <BarChart3 className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent)" }} />
              <span>{project.metricsOrReview}</span>
            </div>
          )}
        </div>

        {/* Stack / Tools & Links */}
        <div
          className="mt-5 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: "var(--text-muted)" }}>
              <Wrench className="h-3.5 w-3.5" />
              工具/技术栈：
            </span>
            {project.toolsOrStack.map((tool) => (
              <span
                key={tool}
                className="font-mono-code border px-2 py-0.5 text-xs"
                style={{
                  backgroundColor: "var(--bg-surface-2)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target={project.liveUrl.startsWith("#") ? undefined : "_blank"}
                rel={project.liveUrl.startsWith("#") ? undefined : "noreferrer"}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--text-on-accent)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                打开在线演示
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {project.accessNote && !project.miniProgramCode && (
          <p
            className="mt-4 border px-3 py-2 text-xs"
            style={{
              backgroundColor: "var(--bg-surface-2)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            体验与演示说明：{project.accessNote}
          </p>
        )}
      </div>
    </div>
  );
}
