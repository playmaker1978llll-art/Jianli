import { publicAsset } from "@/app/public-asset";
import ReflectiveCard from "./ReflectiveCard";

export function NoirNotesBackplate() {
  return (
    <div className="noir-notes-backplate" aria-hidden="true">
      <div className="noir-notes-reflection">
        <ReflectiveCard
          videoSrc={publicAsset("/videos/reflection.mp4")}
          webcam={false}
          tint="#bdb8c8"
          metalness={1}
          roughness={0.3}
          blurStrength={6}
          shine={1.1}
          glare={0.5}
          width="100%"
          height="100%"
          radius={0}
          intro={false}
          enableTilt={false}
          style={{ "--rc-base": "transparent", "--rc-shadow": "none" }}
        >
          <span />
        </ReflectiveCard>
      </div>
    </div>
  );
}
