"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { publicAsset } from "@/app/public-asset";
import { useTheme } from "./ThemeContext";

const ReflectiveCard = dynamic(() => import("./ReflectiveCard"), { ssr: false });

const finishes = {
  crimson: { tint: "#e1a298", radius: 2, material: "dark" },
  archive: { tint: "#dfc6a1", radius: 4, material: "light" },
  noir: { tint: "#edcb97", radius: 12, material: "dark" },
};

const reflectionClip = publicAsset("/videos/reflection.mp4");

export function ContactCard({ children, className = "" }) {
  const { theme } = useTheme();
  const finish = finishes[theme];
  const respondsToPointer = theme !== "noir";
  const frame = useRef(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [isReflecting, setIsReflecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearViewport(true);
      observer.disconnect();
    }, { rootMargin: "120px 0px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      className={`contact-card ${className}`.trim()}
      onPointerEnter={(event) => {
        if (respondsToPointer && event.pointerType !== "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setIsReflecting(true);
        }
      }}
      onPointerLeave={() => setIsReflecting(false)}
    >
      {nearViewport && (
        <div className="contact-card-metal" aria-hidden="true">
          <ReflectiveCard
            width="100%"
            height="100%"
            radius={finish.radius}
            theme={finish.material}
            tint={finish.tint}
            videoSrc={respondsToPointer && isReflecting ? reflectionClip : undefined}
            webcam={false}
            metalness={1}
            roughness={0.3}
            blurStrength={6}
            shine={1}
            glare={0.5}
            enableTilt={respondsToPointer}
            tiltStrength={2}
            intro={false}
            style={{ "--rc-base": "transparent", "--rc-shadow": "none" }}
          >
            <span />
          </ReflectiveCard>
        </div>
      )}
      <div className="contact-card-content">{children}</div>
    </div>
  );
}
