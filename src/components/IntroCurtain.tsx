import type { CSSProperties } from "react";

const BAND_COUNT = 6;

export function IntroCurtain() {
  return (
    <div className="intro-curtain" aria-hidden="true">
      {Array.from({ length: BAND_COUNT }, (_, index) => {
        const delay = Math.min(index, BAND_COUNT - 1 - index) * 36;

        return (
          <div
            key={index}
            className="intro-curtain-band"
            style={{ "--band-delay": `${delay}ms` } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
