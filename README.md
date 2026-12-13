# Jianli
监理

# 个人作品集网站（AI 视频 · 小程序 · 自建网站 · 玩法拆解）

专为创意与技术团队（如 TapNow 面试官）审阅打造的多风格作品集网站，内置三套可实时切换的视觉版本：
1. **赤铁 · 工业版** (`?theme=crimson`)
2. **复盘手记 · 社论版** (`?theme=archive`)
3. **暗夜画廊 · 影院版** (`?theme=noir`)

在线作品集发布在 [GitHub Pages](https://playmaker1978llll-art.github.io/Jianli/)。推送到 `main` 后，`Publish portfolio` 工作流会构建并部署网站。

## 如何替换成你自己的作品与内容

所有文字、项目卡片、灵感拆解与联系方式都集中在一个文件中：
- 编辑 `src/data/portfolio.ts`：
  - `CREATOR_PROFILE`：修改你的个人自述、邮箱、微信号、自媒体账号主页。
  - `PORTFOLIO_PROJECTS`：增删你的 AI 视频、小程序、自建网站，写明“为什么做”“灵感来源”和“如何用 TapNow 二创”。
  - `WEBSITE_INSPIRATIONS`：写下你看到的好网站/好玩法及拆解思路。

## 如何添加本地 AI 视频

1. 将 `.mp4` 视频文件放入 `public/videos/` 目录（例如 `public/videos/my-video.mp4`）。
2. 在 `src/data/portfolio.ts` 对应视频项目中填写：
   ```ts
   videoUrl: "/videos/my-video.mp4",
   ```
3. 点击作品卡片即可在详情弹窗中直接播放视频。

## 本地启动与构建

```bash
npm run dev     # 本地开发预览（默认 http://localhost:3000）
npm run build   # 生产环境构建检查
```
