import { CREATOR_PROFILE } from "@/data/portfolio";

export function CreatorStatement() {
  return (
    <div className="mx-auto max-w-xl py-3 text-center sm:py-7">
      <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-4xl">
        策展人手札
      </h2>
      <p className="mx-auto mt-5 max-w-prose text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
        展厅里有三支 AI 短片，也有我为了公会、备考和社区做的工具。我从游戏直播开始做内容。现在剪片时，还是喜欢找那个能让人停下来多看一眼的镜头。
      </p>
      <details className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">
        <summary className="mx-auto w-fit cursor-pointer text-[var(--accent)]">
          阅读完整自述
        </summary>
        <div className="mt-4 space-y-3 text-left">
          {CREATOR_PROFILE.statementParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <dl className="space-y-3 border-t border-[var(--border-subtle)] pt-3">
            {CREATOR_PROFILE.principles.map((principle) => (
              <div key={principle.title}>
                <dt className="font-semibold text-[var(--text-primary)]">{principle.title}</dt>
                <dd>{principle.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </details>
    </div>
  );
}
