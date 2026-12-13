import { CREATOR_PROFILE, EDITION_COPY, ThemeId } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

const notebookNotes = ["选题", "选曲", "下次想试"];
const productionSteps = ["观察玩法", "剪辑与选曲", "记录版本"];

export function CreatorStatement({ theme }: { theme: ThemeId }) {
  const { statementParagraphs, principles } = CREATOR_PROFILE;
  const displayTitle = EDITION_COPY[theme].statementDisplayTitle;

  if (theme === "archive") {
    return (
      <div className="theme-card p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:border-r lg:border-[var(--border-subtle)] lg:pr-8">
            <SectionReveal title={displayTitle}>
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                从游戏直播写起
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-8 text-[var(--text-secondary)]">
                {statementParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </SectionReveal>
          </div>

          <aside aria-label="手记里的随笔" className="space-y-4 lg:col-span-5 lg:pl-2">
            {principles.map((item, index) => (
              <div key={item.title} className="border-b border-[var(--border-subtle)] pb-4 last:border-b-0 last:pb-0">
                <h3 className="font-display text-base font-bold text-[var(--accent)]">{notebookNotes[index]}</h3>
                <p className="mt-1.5 text-sm leading-7 text-[var(--text-secondary)]">{item.detail}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  if (theme === "noir") {
    return (
      <div className="mx-auto max-w-xl py-3 text-center sm:py-7">
        <SectionReveal title={displayTitle}>
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            策展人手札
          </h2>
          <p className="mx-auto mt-5 max-w-prose text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
            展厅里有三支 AI 短片，也有我为了公会、备考和社区做的工具。我从游戏直播开始做内容。现在剪片时，还是喜欢找那个能让人停下来多看一眼的镜头。
          </p>
        </SectionReveal>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <SectionReveal title={displayTitle}>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            从选题到成片
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
            我做 AI 短片，也做过抖音游戏直播和社区策划。管理《我的世界》公会时，我做了一个桌面启动器，方便成员使用同一套整合包。做视频也是同一个习惯，先找到具体问题，再做一版来试。
          </p>
        </SectionReveal>
      </div>
      <dl className="lg:col-span-7">
        {principles.map((item, index) => (
          <div key={item.title} className="grid gap-1 border-t border-[var(--border-subtle)] py-3 sm:grid-cols-[6rem_1fr] sm:gap-4">
            <dt className="text-sm font-semibold text-[var(--accent)]">{productionSteps[index]}</dt>
            <dd className="text-sm leading-6 text-[var(--text-secondary)]">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
