import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { JetBrains_Mono, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { GALLERY_ARTWORK } from "@/data/portfolio";
import { publicAsset } from "./public-asset";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-sans-sc",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["600", "700"],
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
    "星空画廊收录我的 AI 短片、自研小程序、软件、网站与创作拆解。",
};

const artwork = {
  "--gallery-artwork": `url("${publicAsset(GALLERY_ARTWORK.src)}")`,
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
      data-theme="noir"
      className={`${notoSansSC.variable} ${notoSerifSC.variable} ${jetbrainsMono.variable}`}
    >
      <body style={artwork}>
        {children}
      </body>
    </html>
  );
}
