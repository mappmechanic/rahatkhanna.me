"use client";

import { useEffect, useRef, useState } from "react";

import { HeroFallback } from "@/components/hero/hero-fallback";
import { canCreateWebGL, HeroScene } from "@/components/hero/hero-scene";
import { DOMAIN_LABEL, DOMAINS, type DomainId, type SupervisionState } from "@/components/hero/hero-types";
import { cn } from "@/lib/utils";

export function HeroStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HeroScene | null>(null);
  const [domain, setDomain] = useState<DomainId>("space");
  const [supervision, setSupervision] = useState<SupervisionState>("approve");
  const [webgl, setWebgl] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canCreateWebGL()) {
      setWebgl(false);
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene: HeroScene;
    try {
      scene = new HeroScene(canvas, motionQuery.matches);
    } catch {
      setWebgl(false);
      return;
    }
    sceneRef.current = scene;
    setReady(true);

    const onMotion = () => scene.setReducedMotion(motionQuery.matches);
    motionQuery.addEventListener("change", onMotion);

    return () => {
      motionQuery.removeEventListener("change", onMotion);
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setDomain(domain);
  }, [domain]);

  useEffect(() => {
    sceneRef.current?.setSupervision(supervision);
  }, [supervision]);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#05070d]">
      {webgl ? (
        <canvas
          ref={canvasRef}
          className="hero-canvas absolute inset-0 h-full w-full touch-none"
          aria-label="Interactive 3D sculpture of Space, Robotics, and Healthcare"
        />
      ) : (
        <HeroFallback domain={domain} supervision={supervision} />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-56 bg-gradient-to-b from-[#05070d] via-[#05070d]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#05070d] via-[#05070d]/55 to-transparent" />

      <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-24 md:px-10 md:pb-10 md:pt-28">
        <div className="mx-auto w-full max-w-5xl text-center">
          <p className="font-mission text-[11px] uppercase tracking-[0.28em] text-slate-400">Rahat Khanna</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-balance text-3xl font-semibold leading-tight text-white md:text-[2.75rem] lg:text-5xl">
            I design how humans direct, supervise, and verify AI agents.
          </h1>
        </div>

        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3">
          <div
            className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            role="tablist"
            aria-label="Domain"
          >
            {DOMAINS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={domain === item}
                data-domain={item}
                onClick={() => setDomain(item)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  domain === item ? "bg-white text-slate-950" : "text-slate-200 hover:bg-white/10",
                )}
              >
                {DOMAIN_LABEL[item]}
              </button>
            ))}
          </div>

          <div
            className="pointer-events-auto inline-flex items-center rounded-full border border-white/10 bg-black/35 p-1 backdrop-blur-xl"
            role="group"
            aria-label="Supervision"
          >
            {(["hold", "approve"] as SupervisionState[]).map((state) => (
              <button
                key={state}
                type="button"
                data-supervision={state}
                aria-pressed={supervision === state}
                onClick={() => setSupervision(state)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium capitalize transition",
                  supervision === state
                    ? state === "hold"
                      ? "bg-amber-300 text-slate-950"
                      : "bg-cyan-300 text-slate-950"
                    : "text-slate-200 hover:bg-white/10",
                )}
              >
                {state === "hold" ? "Hold" : "Approve"}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {DOMAIN_LABEL[domain]} scene, {supervision === "hold" ? "Hold" : "Approve"}
            {ready || !webgl ? "" : " loading"}
          </p>
        </div>
      </div>
    </section>
  );
}
