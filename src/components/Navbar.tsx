"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { GALLERY_COPY } from "@/data/portfolio";

export function Navbar({ hero }: { hero: RefObject<HTMLElement | null> }) {
  const [isDocked, setIsDocked] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const cover = hero.current;
    const nav = header.current;
    if (!cover || !nav) return;

    const threshold = nav.offsetHeight + 1;
    const observer = new IntersectionObserver(
      ([entry]) => setIsDocked(entry.boundingClientRect.bottom <= threshold),
      { rootMargin: `-${threshold}px 0px 0px` },
    );
    observer.observe(cover);
    return () => observer.disconnect();
  }, [hero]);

  return (
    <header ref={header} className="portfolio-nav" data-docked={isDocked}>
      <div className="portfolio-nav-inner">
        <nav aria-label="作品集导航" className="portfolio-nav-links">
          <a href="#statement">{GALLERY_COPY.statementLink}</a>
          <a href="#projects">{GALLERY_COPY.projectsTitle}</a>
          <a href="#inspirations">{GALLERY_COPY.inspirationsTitle}</a>
        </nav>
        <a href="#top" className="portfolio-nav-brand">个人档案</a>
        <a href="#intro-contact" className="portfolio-nav-contact">联系</a>
      </div>
    </header>
  );
}
