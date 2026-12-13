import AnimatedContent from "./AnimatedContent/AnimatedContent";

export function SectionReveal({ title, children }) {
  return (
    <div className="section-reveal">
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
        <p lang="en" aria-hidden="true" className="section-display-title">{title}</p>
        {children}
      </AnimatedContent>
    </div>
  );
}
