"use client";

import dynamic from "next/dynamic";

const HeroStage = dynamic(() => import("@/components/hero/hero-stage").then((mod) => mod.HeroStage), {
  ssr: false,
  loading: () => <div className="min-h-[100svh] bg-[#05070d]" />,
});

export function HeroCanvas() {
  return <HeroStage />;
}
