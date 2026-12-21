import { HeroCanvas } from "@/components/hero/hero-canvas";
import { ProofStrip } from "@/components/hero/proof-strip";
import { VideoStrip } from "@/components/hero/video-strip";

export function HomeRedesign() {
  return (
    <div className="bg-[#05070d]">
      <HeroCanvas />
      <VideoStrip />
      <ProofStrip />
    </div>
  );
}
