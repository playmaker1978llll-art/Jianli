import { lazy, Suspense } from "react";

const AnimatedContent = lazy(() => import("./AnimatedContent/AnimatedContent"));

export function SectionReveal({ title, children }) {
  const content = (
    <>
      <p lang="en" aria-hidden="true" className="section-display-title">{title}</p>
      {children}
    </>
  );

  return (
    <div className="section-reveal">
      <Suspense fallback={<div>{content}</div>}>
        <AnimatedContent
          distance={300}
          direction="horizontal"
          duration={1}
          ease="power3.out"
          animateOpacity={false}
          blur={12}
          wipe="right"
          stagger={0.08}
          threshold={0.1}
        >
          {content}
        </AnimatedContent>
      </Suspense>
    </div>
  );
}
