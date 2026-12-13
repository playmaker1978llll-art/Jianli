export type ThemeId = "crimson" | "archive" | "noir";

export type ProjectCategory = "video" | "miniprogram" | "website" | "app";

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  shortName: string;
  englishTag: string;
  description: string;
  previewColors: [string, string, string];
}

export interface PortfolioProject {
  id: string;
  code: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  durationOrScale: string;
  status: string;
  summary: string;
  exhibitCaption: string;
  whyCreated: string;
  inspirationSource: string;
  tapNowAngle: string;
  toolsOrStack: string[];
  keyHighlights: string[];
  metricsOrReview?: string;
  /**
   * 将视频放入 public/videos/ 后填写如 "/videos/demo.mp4"，留空则展示交互式视觉封面
   */
  videoUrl?: string;
  posterUrl?: string;
  posterSize?: { width: number; height: number };
  screenshots?: { src: string; label: string; width: number; height: number }[];
  miniProgramCode?: string;
  liveUrl?: string;
  accessNote?: string;
  visualAccent: {
    primary: string;
    secondary: string;
    pattern: "cinema" | "grid" | "signal" | "dossier";
    badgeText: string;
  };
}

export interface InspirationEntry {
  id: string;
  index: string;
  title: string;
  sourceName: string;
  platformTag: string;
  whatInspiredMe: string;
  whyItSpread: string;
  howToRemixWithTapNow: string;
  tags: string[];
}

export interface CreatorProfile {
  name: string;
  roleTitle: string;
  badgeLabel: string;
  heroHeadline: string;
  heroSubheadline: string;
  statementTitle: string;
  statementParagraphs: string[];
  principles: {
    title: string;
    detail: string;
  }[];
  contact: {
    email: string;
    wechat: string;
    socialHandle: string;
    availability: string;
  };
}

export const THEME_EDITIONS: ThemeMeta[] = [
  {
    id: "crimson",
    name: "赤铁 · 工业版",
    shortName: "赤铁",
    englishTag: "IRONWORKS / GOTHIC",
    description: "锈红压在铁灰网格上，硬边与高反差突出网感、短片张力与核心观点。",
    previewColors: ["#09090B", "#E11D2E", "#FAFAFA"],
  },
  {
    id: "archive",
    name: "复盘手记 · 怀旧手稿",
    shortName: "复盘手记",
    englishTag: "HISTORICAL NOTEBOOK",
    description: "草地上错落摆放的纸质手册，保留套色印章、批注和旧纸纹理。",
    previewColors: ["#EFE8D8", "#8B261D", "#2B2118"],
  },
  {
    id: "noir",
    name: "暗夜画廊 · 星空展馆",
    shortName: "暗夜画廊",
    englishTag: "STARRY GALLERY",
    description: "近黑的展厅里，弧形星带徐徐闪烁，星尘散在各件作品周围。",
    previewColors: ["#05070E", "#E2B887", "#F8FAFC"],
  },
];

export const EDITION_COPY = {
  crimson: {
    heroCaption: "AI 短片、独立开发与社区项目。每件作品都有一份制作拆解。",
    projectLink: "查看项目",
    projectsTitle: "项目陈列",
    projectsDisplayTitle: "Selected Work",
    statementDisplayTitle: "Behind the Work",
    inspirationsTitle: "选题与制作拆解",
    inspirationsDisplayTitle: "Creative Process",
    inspirationsLink: "选题拆解",
    inspirationLabels: ["参考", "吸引力", "可复刻的做法"],
  },
  archive: {
    heroCaption: "这几本手记，记着我为什么动手，还有每一版试到了哪儿。",
    projectLink: "翻看手记",
    projectsTitle: "摊在草地上的手记",
    projectsDisplayTitle: "Project Notes",
    statementDisplayTitle: "Field Journal",
    inspirationsTitle: "留在页边的笔记",
    inspirationsDisplayTitle: "In the Margins",
    inspirationsLink: "页边笔记",
    inspirationLabels: ["当时看见的", "我记下来的原因", "下回可以这样试"],
  },
  noir: {
    heroCaption: "星空下陈列着三支短片和几件日常工具。可以从任何一件作品看起。",
    projectLink: "进入展厅",
    projectsTitle: "星空展厅",
    projectsDisplayTitle: "The Gallery",
    statementDisplayTitle: "Curator’s Note",
    inspirationsTitle: "展览附记",
    inspirationsDisplayTitle: "Exhibit Notes",
    inspirationsLink: "展览附记",
    inspirationLabels: ["参考作品", "观看线索", "延伸玩法"],
  },
} satisfies Record<ThemeId, {
  heroCaption: string;
  projectLink: string;
  projectsTitle: string;
  projectsDisplayTitle: string;
  statementDisplayTitle: string;
  inspirationsTitle: string;
  inspirationsDisplayTitle: string;
  inspirationsLink: string;
  inspirationLabels: [string, string, string];
}>;

export const CREATOR_PROFILE: CreatorProfile = {
  name: "个人作品集",
  roleTitle: "AI 视频创作 · 独立开发 · 社区策划",
  badgeLabel: "投递 TapNow",
  heroHeadline: "把刷到的点子、自己遇到的问题，做成能看、能用、能接着改的作品。",
  heroSubheadline: "AI 短片、微信小程序、Android 软件、社区网站和《我的世界》启动器。",
  statementTitle: "从游戏社区走到 AI 创作",
  statementParagraphs: [
    "我今年 18 岁，做内容是从游戏直播开始的。16 岁时，我在抖音直播《使命召唤》，曾有过官方签约机会，当时因年龄没有签约。我也管理过一个高峰期约 100 人的《我的世界》公会，为两个服务器提供过策划参考。为了让公会成员用同一套整合包开玩，我自己做了一个启动器。",
    "我做过前端和后端，也独立做过微信小程序和 Android 软件。我喜欢从手头的问题开始。比如备考时，我想随时接着背题，就做了一个刷题工具，并同步维护网页版本。",
    "我通过影视飓风的课程学习视频制作，也在自己的 AI 短片里练习选题和剪辑。我习惯先用少量关键镜头试节奏和反差，再补齐成片需要的镜头。看到 TapNow 的招聘，我想把平时看热点、找小众配乐和动手做工具的经验用到短片和模板里，让观众也能做出自己的版本。",
  ],
  principles: [
    {
      title: "我怎么判断一个梗值得跟",
      detail: "我常刷 B 站、X 和 TikTok，会留意小众内容里哪些梗正在被不同账号复刻。先看观众在讨论哪一拍，再判断它能不能变成自己的版本。",
    },
    {
      title: "我怎么找配乐",
      detail: "我喜欢翻小众音乐，找能配合转场、停顿和反差的那一拍。",
    },
    {
      title: "我在研究什么工作流",
      detail: "先用少量镜头试钩子，再决定值得为哪些镜头花生成额度。接下来想把选曲、提示词和不同版本的结果一起记录，方便下一条复用。",
    },
  ],
  contact: {
    email: "2111243505@qq.com",
    wechat: "yuenan-333",
    socialHandle: "B 站 LV6（小闪电） · 也使用 X、TikTok",
    availability: "可通过邮件或微信联系我，交流作品与制作过程。",
  },
};

export const CREATOR_TOOLKIT = {
  tools: [
    "Antigravity", "DeepSeek Harness", "TraeCodeCN", "WockBuddy",
    "Orca", "Codex", "TapNow", "DaVinci Resolve", "OpenFilm", "Descript", "天问Block",
  ],
  language: "Java",
  learning: "FL Studio",
};

export const CREATOR_PHILOSOPHY = {
  summary: [
    "我认为，设计的本质是对人类感知、认知、情绪与行为之间关系的理解，以及对这种关系的有意识构建。",
    "视觉是感知的入口，认知是理解的过程，情绪是体验的反馈，行为是设计作用的结果。",
    "真正决定体验质量的，往往并非宏观层面的功能差异，而是那些能够潜移默化地影响注意力分配、心理预期、认知成本与行为决策的微观设计变量。",
    "我致力于通过对人类心理机制的持续探索，将抽象的认知规律转化为具体的视觉语言、交互机制、动态表达与技术逻辑，实现从感知到认知、从情绪到行为的完整体验闭环。",
  ],
  full: [
    "曾参与两个大型 Minecraft 服务器的策划工作，在项目实践中逐步建立了以认知心理学、行为科学、视觉感知及人机交互为基础的跨领域设计思维。",
    "关注人类在不同情境下的感知加工、选择性注意、认知建构、情绪唤醒、行为动机、奖赏预期、决策偏差及反馈强化等心理活动，善于通过用户视角模拟与行为路径推演，分析外部刺激、环境变量及交互机制对个体认知、情绪与决策行为产生的潜在影响。",
    "具备独立的审美体系与设计判断能力，重视格式塔知觉原理、视觉显著性、信息层级、认知负荷、心理预期及情感化设计在实际场景中的应用。对设计细节具有较高的敏感度，关注微观设计变量如何影响宏观体验，以及细微的视觉与交互差异如何改变用户的感知、判断与行为选择。",
    "在游戏策划中，能够通过 NPC 空间布局、玩家视域、环境叙事、交互触发机制及反馈闭环，推演玩家的注意力分配、空间认知、探索动机、心理预期与沉浸体验。",
    "在产品设计与开发中，注重用户心智模型、信息架构、视觉动线、操作可供性、交互成本、认知摩擦及行为反馈机制，通过对用户行为路径的系统化分析，降低认知负荷与决策成本，提升操作效率、系统易用性与体验连贯性。",
    "在动画与动态视觉设计方面，关注视觉注意力引导、运动知觉、时间感知、情绪唤醒、叙事节奏及心理预期，通过镜头语言、构图、动态反馈与视觉节奏的协同，强化信息传达与情绪表达。",
    "持续探索人类感知、认知、情绪、动机与行为决策之间的内在关联，致力于将心理机制、审美逻辑、交互策略与技术实现相结合，使设计不仅满足功能需求，更能够顺应人类认知规律，实现具有行为引导价值、情感表现力与系统效率的综合体验。",
  ],
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "counselor-parody",
    code: "AI-01",
    category: "video",
    categoryLabel: "AI 短片",
    title: "导员驾驶机甲",
    subtitle: "校园熟人梗 × 机甲电影",
    durationOrScale: "20 秒 · 横屏",
    status: "恶搞版本",
    summary: "把自己的导员放进一段机甲电影式的恶搞短片。画面从夜间城市和飞行器切进驾驶舱，再到街道上的机甲交战。",
    exhibitCaption: "夜色里的城市把画面让给驾驶舱。头盔揭晓的那一刻，科幻片忽然变成了熟人玩笑。",
    whyCreated: "想试试一个校园熟人梗，进了拍得很严肃的科幻场景后，能不能只靠人物和场景的反差逗到人。",
    inspirationSource: "校园熟人之间的玩笑，以及科幻电影用远景、头盔特写和驾驶舱交代驾驶员身份的方式。",
    tapNowAngle: "如果继续做这个玩法，可以把夜景、头盔特写和机甲登场固定成三个镜头，请参与者换上自己的头像。",
    toolsOrStack: ["AI 视频生成", "剪辑"],
    keyHighlights: ["用冷色夜景和头盔特写先建立严肃语气，再揭晓驾驶员。"],
    videoUrl: "/videos/counselor-parody.mp4",
    posterUrl: "/projects/counselor-parody.webp",
    visualAccent: { primary: "#38a5ba", secondary: "#0f2232", pattern: "cinema", badgeText: "导员版" },
  },
  {
    id: "mecha-demo",
    code: "AI-02",
    category: "video",
    categoryLabel: "AI 短片",
    title: "机甲降临 Demo",
    subtitle: "积分有限时留下的镜头样片",
    durationOrScale: "20 秒 · 横屏",
    status: "Demo",
    summary: "用机甲入场、驾驶舱、雨夜街道和落地镜头搭出一段机甲短片的骨架。生成积分不够，这版停在样片阶段。",
    exhibitCaption: "雨夜中的街道给了机甲一个尺度。留意它落地时，画面怎样从远处拉回地面。",
    whyCreated: "先试清楚机甲的体量、驾驶舱的氛围和落地的节奏，再决定哪些镜头值得继续花积分打磨。",
    inspirationSource: "科幻机甲片里的入场镜头，尤其是用城市尺度和地面视角让观众感到机甲有多大。",
    tapNowAngle: "可以先固定这几个关键镜头，逐个比较同一镜头的版本，等风格和节奏确定后再生成衔接镜头。",
    toolsOrStack: ["AI 视频生成", "剪辑"],
    keyHighlights: ["用机甲和雨夜街景的比例建立体量感。", "保留预算约束下的 Demo，记录实际试到哪一步。"],
    videoUrl: "/videos/mecha-demo.mp4",
    posterUrl: "/projects/mecha-demo.webp",
    visualAccent: { primary: "#678ecb", secondary: "#111725", pattern: "cinema", badgeText: "机甲样片" },
  },
  {
    id: "personality-promo",
    code: "AI-03",
    category: "video",
    categoryLabel: "AI 短片",
    title: "《性格人格探究殿》宣传片",
    subtitle: "给自己的微信小程序做一条竖屏短片",
    durationOrScale: "18.5 秒 · 竖屏",
    status: "成片",
    summary: "从一个人拿起手机拍到选择题，再切到测试结果页。用 18.5 秒让观众看到这个小程序怎么用。",
    exhibitCaption: "从拿起手机到看见测试结果，一段十几秒的日常。",
    whyCreated: "想用一条短片把小程序讲清楚，让观众看完知道从哪里开始答题、做完会看到什么。",
    inspirationSource: "把短视频里的生活场景和产品实录放在一起，让界面直接承担功能说明。",
    tapNowAngle: "可把生活场景、答题过程、结果揭晓拆成三个片段，同一个结构可以替换成不同测试的宣传片。",
    toolsOrStack: ["AI 视频", "微信小程序", "竖屏剪辑"],
    keyHighlights: ["用手机页面展示答题与结果。", "竖屏源片按原比例播放。"],
    videoUrl: "/videos/personality-promo.mp4",
    posterUrl: "/projects/personality-promo.webp",
    miniProgramCode: "/projects/personality-code.png",
    accessNote: "微信扫描小程序码，或搜索「性格人格探究殿」体验。",
    visualAccent: { primary: "#9189dc", secondary: "#1b2040", pattern: "cinema", badgeText: "产品宣传" },
  },
  {
    id: "sanqiuye-launcher",
    code: "APP-01",
    category: "app",
    categoryLabel: "桌面软件",
    title: "三秋叶 · Minecraft 启动器",
    subtitle: "给公会同步整合包的自研启动器",
    durationOrScale: "Minecraft 公会项目",
    status: "界面展示",
    summary: "PCL 当时关闭后，我决定自己做启动器。作为公会会长，我最想解决的是用同一份整合包把约百人的公会拉到同一个版本上。",
    exhibitCaption: "从「我的工作台」进入同一套整合包。这件桌面作品来自一个《我的世界》公会。",
    whyCreated: "公会高峰期约 100 人，清理长期不活跃成员后仍有 80 多人。我希望从启动器入口统一管理成员需要用到的游戏版本和整合包。",
    inspirationSource: "来自管理 Minecraft 公会的日常。我也曾为两个服务器提供策划参考，对玩家端和管理端各自需要的操作有实际体会。",
    tapNowAngle: "可以做一条具体场景的功能演示，从选实例、确认对的版本，到开游戏，把同步整合包的缘由讲明白。",
    toolsOrStack: ["桌面客户端", "Minecraft 整合包"],
    keyHighlights: ["界面包括版本中心、模组中心、整合包、资源包和实例启动。"],
    posterUrl: "/projects/sanqiuye-launcher.webp",
    visualAccent: { primary: "#66a884", secondary: "#192e2d", pattern: "grid", badgeText: "玩家端" },
  },
  {
    id: "community-demo",
    code: "WEB-01",
    category: "website",
    categoryLabel: "自建网站",
    title: "安域社区 · 网站 Demo",
    subtitle: "论坛、聊天室与管理后台",
    durationOrScale: "网站原型",
    status: "Demo",
    summary: "自己搭建的社区网站 Demo。访客端有论坛、聊天室和公告，管理后台能看到浏览、注册、活跃与内容统计。录屏展示了早期「星海社区」原型中的论坛、聊天和组织入口。",
    exhibitCaption: "论坛、聊天室和公告是访客看到的三扇门。另一侧的后台记录着社区里发生的事。",
    whyCreated: "想把社区网站做成一个可以迭代的原型，边搭边看哪些社区需求值得先做。",
    inspirationSource: "自己管理游戏公会，以及参与服务器策划参考的经历。",
    tapNowAngle: "如果继续做，可以挑一个具体社区活动做成短视频邀请，让成员替换素材生成自己的活动预告。",
    toolsOrStack: ["前端开发", "后端开发"],
    keyHighlights: ["论坛支持按主题浏览与搜索帖子。", "管理端可以查看访问趋势、页面排行和内容统计。"],
    videoUrl: "/videos/anyu-community-demo.mp4",
    posterUrl: "/projects/anyu-forum.webp",
    screenshots: [
      { src: "/projects/anyu-admin.webp", label: "管理后台 · 浏览趋势与内容统计", width: 1440, height: 595 },
      { src: "/projects/anyu-forum.webp", label: "访客端 · 论坛与频道导航", width: 1440, height: 640 },
    ],
    visualAccent: { primary: "#d89e66", secondary: "#2e2220", pattern: "grid", badgeText: "社区原型" },
  },
  {
    id: "personality-mini-program",
    code: "MP-01",
    category: "miniprogram",
    categoryLabel: "微信小程序",
    title: "性格人格探究殿",
    subtitle: "在微信里体验不同的人格与性格测试",
    durationOrScale: "自研微信小程序",
    status: "可在微信搜索",
    summary: "自己做的微信小程序，里面有不同的性格和人格测试，答完可以查看自己的测试结果。",
    exhibitCaption: "一道道选择题通向自己的测试结果。展品档案里可以找到微信体验码。",
    whyCreated: "想做一个在微信里点开就能尝试的测试工具，再用短片把答题和查看结果的体验拍出来。",
    inspirationSource: "人格测试里让人想问朋友「你测出来是什么」的分享习惯。",
    tapNowAngle: "可以围绕一组测试结果设计同款竖屏模板，让用户换成自己的结果，做成轻量分享视频。",
    toolsOrStack: ["微信小程序"],
    keyHighlights: ["可以选择不同测试并查看结果。", "为小程序独立制作了一支 18.5 秒宣传片。"],
    miniProgramCode: "/projects/personality-code.png",
    accessNote: "微信扫描小程序码，或搜索「性格人格探究殿」。",
    visualAccent: { primary: "#9189dc", secondary: "#242449", pattern: "signal", badgeText: "微信体验" },
  },
  {
    id: "tiku-android",
    code: "APP-02",
    category: "app",
    categoryLabel: "Android 软件",
    title: "自用背题软件",
    subtitle: "Android APK 为主，网页端同步更新",
    durationOrScale: "Android 与网页端",
    status: "提供网页入口",
    summary: "为了自己背题做的刷题软件。日常主要用 Android APK，配套的网页端会同步更新。",
    exhibitCaption: "进度条、错题和「继续做题」按钮，拼出一个人在备考间隙打开的页面。",
    whyCreated: "备考时我想有一个随时打开、能按自己的节奏背题的工具，于是先给自己做了一版。",
    inspirationSource: "来自自己的备考过程和反复刷题的实际需求。",
    tapNowAngle: "如果做产品演示，可以从一次碎片时间背题开始，把打开手机、找到题目和完成一轮练习剪成一条短片。",
    toolsOrStack: ["Android APK", "Web"],
    keyHighlights: ["支持继续做题、考试、背题和重练错题。", "科目卡片展示练习进度和正确率，Android 与网页端同步更新。"],
    posterUrl: "/projects/tiku-android.webp",
    posterSize: { width: 768, height: 1706 },
    liveUrl: "https://playmaker1978llll-art.github.io/-Tiku/",
    accessNote: "点击「打开在线演示」体验网页端，APK 可联系我了解。",
    visualAccent: { primary: "#5f90a2", secondary: "#1b3035", pattern: "dossier", badgeText: "背题工具" },
  },
];

export const WEBSITE_INSPIRATIONS: InspirationEntry[] = [
  {
    id: "ins-visual",
    index: "01",
    title: "从展厅式网页借来的开场",
    sourceName: "雕塑展厅网页与录屏",
    platformTag: "网站灵感",
    whatInspiredMe: "大画面、少量文字和点击后才触发的开场，适合给作品集立一个第一眼就能记住的入口。",
    whyItSpread: "先让访客看到一个清楚的主视觉，再提供浏览作品的入口，访客能快速知道站里有什么。",
    howToRemixWithTapNow: "如果改成一条短片，可以把雕塑背景替换为不同作品画面，保留横纹揭幕和固定标题。",
    tags: ["展厅构图", "横纹揭幕"],
  },
  {
    id: "ins-content",
    index: "02",
    title: "从熟人梗找到可复刻的反差",
    sourceName: "导员机甲恶搞",
    platformTag: "选题观察",
    whatInspiredMe: "观众越熟悉原本的人物身份，看到他出现在完全意外的场景里，反差越容易成立。",
    whyItSpread: "熟人可以共享同一个笑点。要走出熟人圈，得让不认识主角的人也能看懂这种身份错位。",
    howToRemixWithTapNow: "先固定做成「日常身份 → 电影场景揭晓」的结构，再让参与者替换自己的照片。",
    tags: ["内容钩子", "用户参与"],
  },
  {
    id: "ins-workflow",
    index: "03",
    title: "把有限积分花在关键镜头上",
    sourceName: "机甲 Demo 的试做经历",
    platformTag: "工作流研究",
    whatInspiredMe: "生成积分不够时，我更需要先判断哪些镜头能撑起成片，再决定接下来做什么。",
    whyItSpread: "先把观众第一眼看到的画面和反差镜头做清楚，才有依据判断这条短片能不能留住人。",
    howToRemixWithTapNow: "我想试着用固定镜头表记录参考、提示词和输出版本，先验核心镜头，最后才补过渡画面。",
    tags: ["预算约束", "镜头验证"],
  },
];
