import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { JetBrains_Mono, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
import { publicAsset } from "./public-asset";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-sans-sc",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-serif-sc",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "个人作品与灵感档案 · AI 视频 / 小程序 / 独立网站",
  description:
    "集中展示 AI 生成视频、自研小程序、自建网站与热点玩法拆解，支持赤铁、复盘手记、暗夜画廊三套视觉风格自由切换。",
};

const artwork = {
  "--sculpture-image": `url("${publicAsset("/portfolio-sculpture.webp")}")`,
  "--meadow-image": `url("${publicAsset("/projects/archive-meadow.webp")}")`,
  "--stardust-image": `url("${publicAsset("/projects/gallery-stardust.webp")}")`,
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      data-theme="crimson"
      className={`${notoSansSC.variable} ${notoSerifSC.variable} ${jetbrainsMono.variable}`}
    >
      <body style={artwork}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
