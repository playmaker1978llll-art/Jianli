import { ChevronDown } from "lucide-react";
import { CREATOR_PHILOSOPHY } from "@/data/portfolio";

export function CreatorPhilosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="creator-philosophy"
    >
      <h3 id="philosophy-title" className="font-display text-lg font-bold text-[var(--text-primary)]">
        个人理念
      </h3>
      <div className="creator-philosophy-summary">
        {CREATOR_PHILOSOPHY.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <details className="group mt-3">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 py-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">阅读完整理念</span>
          <span className="hidden group-open:inline">收起完整理念</span>
          <ChevronDown size={17} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="mt-2 space-y-4 pb-1 text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
          {CREATOR_PHILOSOPHY.full.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
    </section>
  );
}
