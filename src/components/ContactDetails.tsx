import { AtSign, Mail, MessageSquare } from "lucide-react";
import { CREATOR_PROFILE } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

export function ContactDetails() {
  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-6">
        <SectionReveal title="Contact">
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
        </SectionReveal>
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
  );
}
