"use client";

import { useEffect, useRef } from "react";

import type { Domain, HeroStageHandle, Mode } from "@/components/landing/obsidian-hero-stage";

type Props = {
  domain: Domain;
  mode: Mode;
};

export function ObsidianHeroCanvas({ domain, mode }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HeroStageHandle | null>(null);
  const domainRef = useRef(domain);
  const modeRef = useRef(mode);

  domainRef.current = domain;
  modeRef.current = mode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const still = new URLSearchParams(window.location.search).get("still") === "1";
    const isMobile = window.innerWidth <= 768;

    ["/models/amazing-hand.glb", "/models/parker-solar-probe.glb", "/models/brain-allen.glb"].forEach((file) => {
      void fetch(file, { cache: "force-cache" });
    });

    void import("@/components/landing/obsidian-hero-stage").then(async (mod) => {
      if (cancelled || !containerRef.current) return;
      const stage = await mod.mountHeroStage({
        container: containerRef.current,
        domain: domainRef.current,
        mode: modeRef.current,
        isMobile,
        reducedMotion,
        still,
        getDomain: () => domainRef.current,
      });
      if (cancelled) {
        stage.dispose();
        return;
      }
      stageRef.current = stage;
      void stage.setDomain(domainRef.current);
      stage.setMode(modeRef.current);
    });

    const onResize = () => stageRef.current?.resize();
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, []);

  useEffect(() => {
    void stageRef.current?.setDomain(domain);
  }, [domain]);

  useEffect(() => {
    stageRef.current?.setMode(mode);
  }, [mode]);

  return <div ref={containerRef} className="obsidian-stage-canvas" aria-hidden="true" />;
}
