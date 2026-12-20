"use client";

import { useRef, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ChoiceGroup } from "@/components/redesign/choice-group";
import { StatusPill } from "@/components/redesign/status-pill";
import { Eyebrow, SurfaceCard } from "@/components/brand/primitives";
import {
  DOMAIN_LABEL,
  HUB_DOMAINS,
  HUB_LEVEL_DOMAIN,
  LEVEL_ORDER,
  LEVELS,
  TRACK_RECORD,
  type AutonomyLevel,
  type HubDomain,
} from "@/content/hybrid-hub";
import { cn } from "@/lib/utils";

export function AutonomyDial({
  domain,
  level,
  onLevelChange,
  onDomainChange,
  onLedgerJump,
}: {
  domain: HubDomain;
  level: AutonomyLevel;
  onLevelChange: (level: AutonomyLevel) => void;
  onDomainChange: (domain: HubDomain) => void;
  onLedgerJump: (domain: HubDomain) => void;
}) {
  const spec = LEVELS[level];
  const index = LEVEL_ORDER.indexOf(level);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const moveLevel = (nextIndex: number) => {
    const next = LEVEL_ORDER[nextIndex];
    if (!next) return;
    onLevelChange(next);
    stepRefs.current[nextIndex]?.focus();
  };

  const onTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const focusedIndex = stepRefs.current.findIndex((node) => node === document.activeElement);
    const currentIndex = focusedIndex >= 0 ? focusedIndex : index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveLevel((currentIndex + 1) % LEVEL_ORDER.length);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveLevel((currentIndex - 1 + LEVEL_ORDER.length) % LEVEL_ORDER.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      moveLevel(0);
    } else if (event.key === "End") {
      event.preventDefault();
      moveLevel(LEVEL_ORDER.length - 1);
    }
  };

  return (
    <section id="autonomy" className="relative scroll-mt-28 overflow-hidden bg-black/20 px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Autonomy dial</Eyebrow>
        <h2 className="max-w-4xl text-3xl font-semibold text-white md:text-5xl">
          Trust boundaries change with the operating model.
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 md:text-lg md:leading-8">
          Move from human-led work to a physical-digital loop. Each level names scope, boundary, failure mode, and how that boundary carries into the current lens.
        </p>

        <div className="mt-8">
          <p id="autonomy-level-label" className="font-mission mb-3 text-xs uppercase tracking-normal text-space-signal">
            Operating model
          </p>
          <div
            role="radiogroup"
            aria-labelledby="autonomy-level-label"
            onKeyDown={onTrackKeyDown}
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {LEVEL_ORDER.map((id, step) => {
              const selected = id === level;
              return (
                <button
                  key={id}
                  ref={(node) => {
                    stepRefs.current[step] = node;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onLevelChange(id)}
                  className={cn(
                    "relative min-h-11 rounded-md border px-3 py-3 text-left",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal",
                    selected
                      ? "border-[#38bdf8] bg-[#38bdf8] text-[#05070d]"
                      : "border-space-line bg-[#0b1220] text-[#f8fafc] hover:border-[#38bdf8]",
                  )}
                >
                  <span className={cn("font-mission text-xs uppercase tracking-normal", selected ? "text-[#05070d]" : "text-[#f8fafc]")}>{LEVELS[id].shortLabel}</span>
                  <span className={cn("mt-1 block text-sm font-semibold", selected ? "text-[#05070d]" : "text-[#f8fafc]")}>{LEVELS[id].name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          {LEVEL_ORDER.map((id, step) => (
            <div key={id} className="flex flex-1 items-center gap-2">
              <div
                className={cn(
                  "shrink-0 rounded-full border",
                  step === index
                    ? "h-3.5 w-3.5 border-space-signal bg-space-signal outline outline-2 outline-offset-2 outline-space-signal/50"
                    : step < index
                      ? "h-2.5 w-2.5 border-space-signal bg-space-signal"
                      : "h-2.5 w-2.5 border-space-line/70 bg-transparent",
                )}
              />
              {step < LEVEL_ORDER.length - 1 ? (
                <div className={cn("h-1 flex-1 rounded-full", step < index ? "bg-space-signal" : "bg-space-line/55")} />
              ) : null}
            </div>
          ))}
        </div>

        <div id="autonomy-readout" className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
          <SurfaceCard className="border-space-line/45 p-4 sm:p-6">
            <p className="font-mission text-xs uppercase tracking-normal text-space-ember">
              {spec.label} · {spec.name}
            </p>
            <p className="mt-3 text-2xl font-semibold leading-snug text-white">{spec.thesis}</p>
            <Field label="Scope">{spec.scope}</Field>
            <Field label="Boundary">{spec.boundary}</Field>
            <Field label="Failure mode">{spec.failure}</Field>
            <Field label="Public artifact">{spec.artifact}</Field>
          </SurfaceCard>

          <SurfaceCard className="border-space-line/45 p-4 sm:p-6">
            <div className="border-l-2 border-[#38bdf8] pl-3 sm:pl-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mission text-xs uppercase tracking-normal text-space-signal">
                  Current lens at {spec.shortLabel}
                </p>
                <StatusPill tone="ember">Direction</StatusPill>
              </div>
              <p className="mt-3 text-lg font-semibold text-white">{DOMAIN_LABEL[domain]}</p>
              <p className="mt-2 text-sm leading-7 text-slate-200">{HUB_LEVEL_DOMAIN[level][domain]}</p>
              <a
                href="#ledger-results"
                onClick={(event) => {
                  event.preventDefault();
                  onLedgerJump(domain);
                }}
                className="mt-4 inline-flex min-h-11 items-center text-sm text-sky-100 underline decoration-space-line/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
              >
                See matching proof in the ledger
              </a>
            </div>

            <div className="mt-6">
              <p className="font-mission mb-3 text-xs uppercase tracking-normal text-space-signal">Cross-read domains</p>
              <ChoiceGroup
                label="Cross-read domains"
                value={domain}
                onChange={onDomainChange}
                options={HUB_DOMAINS.map((item) => ({ value: item.id, label: item.label }))}
              />
            </div>

            <div className="mt-5 space-y-0">
              {HUB_DOMAINS.map((item) => {
                const active = item.id === domain;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "border-t border-space-line/20 border-l-2 py-4 pl-3 sm:pl-4",
                      active ? "border-l-[#38bdf8] bg-space-signal/10" : "border-l-transparent",
                    )}
                  >
                    <p className={cn("font-mission text-xs uppercase tracking-normal", active ? "text-[#7dd3fc]" : "text-space-ember")}>
                      {DOMAIN_LABEL[item.id]}
                      {active ? " · current lens" : ""}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-200">{HUB_LEVEL_DOMAIN[level][item.id]}</p>
                  </div>
                );
              })}
            </div>
          </SurfaceCard>
        </div>

        <div className="mt-6 telemetry-panel border-space-line/45 p-4 sm:p-5">
          <p className="font-mission text-xs uppercase tracking-normal text-space-signal">Track record</p>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            Public web experiences for music.apple.com, classical.music.apple.com, and apps.apple.com, built with a team.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TRACK_RECORD.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-space-line px-3 py-2 text-sm text-sky-100 transition hover:border-space-signal hover:bg-space-signal/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">opens in a new tab</span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Founder and CTO history, the Packt book, and past talks:{" "}
            <Link
              href="/about"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sky-100 underline decoration-space-line/50 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              About
            </Link>
            {" · "}
            <Link
              href="/speaking"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sky-100 underline decoration-space-line/50 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              Speaking
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: string }) {
  return (
    <div className="mt-5 border-t border-space-line/20 pt-4">
      <p className="font-mission text-xs uppercase tracking-normal text-space-signal">{label}</p>
      <p className="mt-2 text-sm leading-7 text-slate-200">{children}</p>
    </div>
  );
}
