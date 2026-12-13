"use client";

import { EDITION_COPY } from "@/data/portfolio";
import { useTheme } from "./ThemeContext";

export function Navbar() {
  const { theme } = useTheme();
  const copy = EDITION_COPY[theme];

  return (
    <header className="portfolio-nav">
      <div className="portfolio-nav-inner">
        <nav aria-label="作品集导航" className="portfolio-nav-links">
          <a href="#statement">{copy.statementLink}</a>
          <a href="#projects">{copy.projectsTitle}</a>
          <a href="#inspirations">{copy.inspirationsLink}</a>
        </nav>
        <a href="#top" className="portfolio-nav-brand">个人档案</a>
        <a href="#intro-contact" className="portfolio-nav-contact">联系</a>
      </div>
    </header>
  );
}
