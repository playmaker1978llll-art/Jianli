"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { publicAsset } from "@/app/public-asset";

const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });
const frontImage = publicAsset("/lanyard/card-front.webp");
const backImage = publicAsset("/lanyard/card-back.png");
const strapImage = publicAsset("/lanyard/band.png");

export function CreatorLanyard() {
  const stage = useRef(null);
  const [isNear, setIsNear] = useState(false);
  const [allowMotion, setAllowMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setAllowMotion(!preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsNear(true);
      observer.disconnect();
    }, { rootMargin: "160px 0px" });
    observer.observe(stage.current);

    return () => {
      preference.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);

  return (
    <figure ref={stage} className="creator-lanyard">
      <div className="creator-lanyard-still">
        <Image src={frontImage} width={760} height={760} alt="吴善正的工牌照片" />
      </div>
      {isNear && allowMotion && (
        <div className="creator-lanyard-scene" aria-hidden="true">
          <Lanyard
            frontImage={frontImage}
            backImage={backImage}
            strapImage={strapImage}
            imageFit="contain"
            cardColor="#ddd5c7"
            finish="matte"
            cornerRadius={0.2}
            size={0.59}
            strapLength={0.47}
            strapWidth={0.5}
            damping={0.62}
            breeze={0}
            intro={false}
          />
        </div>
      )}
    </figure>
  );
}
