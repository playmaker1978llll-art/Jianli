import Image from "next/image";
import { ArrowDown, Play } from "lucide-react";
import type { ReactNode } from "react";
import { publicAsset } from "@/app/public-asset";
import { EDITION_COPY, type PortfolioProject } from "@/data/portfolio";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { SectionReveal } from "./SectionReveal";

type Frame = "arch" | "circle" | "portal" | "wide";
type OpenProject = (project: PortfolioProject) => void;

function Exhibit({
  project,
  frame,
  onOpen,
}: {
  project: PortfolioProject;
  frame: Frame;
  onOpen: OpenProject;
}) {
  const artwork = project.posterUrl ?? project.miniProgramCode;

  return (
    <article className={`gallery-project gallery-project--${frame}`} data-project={project.id}>
      <div className="gallery-visual" data-artwork={!project.posterUrl && artwork ? "code" : undefined}>
        {artwork ? (
          <Image
            src={publicAsset(artwork)}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 45vw"
            className={project.posterUrl ? "gallery-poster" : "gallery-program-code"}
          />
        ) : (
          <ProjectVisualPreview project={project} compact />
        )}
        {project.videoUrl && (
          <span className="gallery-play" aria-hidden="true">
            <Play size={15} fill="currentColor" />
          </span>
        )}
      </div>
      <div className="gallery-exhibit-label">
        <p className="gallery-exhibit-meta">
          {project.categoryLabel} <span aria-hidden="true">/</span> {project.durationOrScale}
        </p>
        <h3 className="font-display">
          <button className="gallery-exhibit-open" type="button" onClick={() => onOpen(project)}>
            {project.title}
          </button>
        </h3>
        <p className="gallery-exhibit-caption">{project.exhibitCaption}</p>
      </div>
    </article>
  );
}

export function NoirExhibition({
  projects,
  intro,
  filters,
  showFullExhibition,
  onOpen,
}: {
  projects: PortfolioProject[];
  intro: ReactNode;
  filters: ReactNode;
  showFullExhibition: boolean;
  onOpen: OpenProject;
}) {
  const opening = projects.slice(0, 2);
  const feature = projects[2];
  const bridge = showFullExhibition ? projects[3] : undefined;
  const paired = showFullExhibition ? projects.slice(4, 6) : [];
  const later = projects.slice(showFullExhibition ? 6 : 3);

  return (
    <section id="projects" className="noir-exhibition">
      <div className="noir-room-opening">
        <div className="noir-room-inner noir-opening-layout">
          <div className="noir-opening-copy">
            <SectionReveal title={EDITION_COPY.noir.projectsDisplayTitle}>
              <h2 className="noir-room-title font-display">{EDITION_COPY.noir.projectsTitle}</h2>
              <p className="noir-room-description">这里展出我做过的 AI 短片、社区网站和日常工具。点开展品，可以看原片或体验方式。</p>
            </SectionReveal>
            {filters}
          </div>
          <div className="noir-opening-works">
            {opening.map((project) => (
              <Exhibit key={project.id} project={project} frame="arch" onOpen={onOpen} />
            ))}
          </div>
        </div>
      </div>

      {feature && (
        <div className="noir-room-feature">
          <div className="noir-room-inner">
            <Exhibit project={feature} frame="circle" onOpen={onOpen} />
          </div>
        </div>
      )}

      {intro}

      {bridge && (
        <div className="noir-room-bridge">
          <div className="noir-room-inner">
            <Exhibit project={bridge} frame="portal" onOpen={onOpen} />
          </div>
        </div>
      )}

      {paired.length > 0 && (
        <div className="noir-room-workbench">
          <div className="noir-room-inner noir-workbench-layout">
            <div className="noir-paired-works">
              {paired.map((project) => (
                <Exhibit key={project.id} project={project} frame="arch" onOpen={onOpen} />
              ))}
            </div>
            <div className="noir-workbench-copy">
              <SectionReveal title="Small Worlds">
                <h2 className="noir-room-title font-display">屏幕里的小空间</h2>
                <p className="noir-room-description">一个网站留给社区里的讨论，一个小程序留给对自己好奇的人。</p>
              </SectionReveal>
            </div>
          </div>
        </div>
      )}

      {later.length > 0 && (
        <div className="noir-room-later">
          <div className="noir-room-inner">
            {later.map((project) => (
              <Exhibit key={project.id} project={project} frame="wide" onOpen={onOpen} />
            ))}
          </div>
        </div>
      )}

      {showFullExhibition && (
        <div className="noir-gallery-interlude">
          <div className="noir-interlude-copy">
            <SectionReveal title="The Backstory">
              <p className="noir-room-title font-display">作品的灵感从哪儿来？</p>
            </SectionReveal>
            <a href="#inspirations">阅读展览附记 <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
      )}
    </section>
  );
}
