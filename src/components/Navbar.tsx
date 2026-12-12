"use client";

import { useTheme } from "./ThemeContext";

export function Navbar() {
  const { theme } = useTheme();
  const statementLabel =
    theme === "archive" ? "手记序言" : theme === "noir" ? "策展前言" : "创作自述";
  const projectsLabel =
    theme === "archive" ? "手稿条目" : theme === "noir" ? "星空展厅" : "作品陈列";

  return (
    <header className="portfolio-nav">
      <div className="portfolio-nav-inner">
        <nav aria-label="作品集导航" className="portfolio-nav-links">
          <a href="#statement">{statementLabel}</a>
          <a href="#projects">{projectsLabel}</a>
          <a href="#inspirations">灵感与原因</a>
        </nav>
        <a href="#top" className="portfolio-nav-brand">个人档案</a>
        <a href="#contact" className="portfolio-nav-contact">联系</a>
      </div>
    </header>
  );
}
