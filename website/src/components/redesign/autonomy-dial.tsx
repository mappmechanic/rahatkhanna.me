"use client";

import Link from "next/link";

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
}: {
  domain: HubDomain;
  level: AutonomyLevel;
  onLevelChange: (level: AutonomyLevel) => void;
}) {
  const spec = LEVELS[level];
  const index = LEVEL_ORDER.indexOf(level);

  return (
    <section id="autonomy" className="relative overflow-hidden bg-black/20 px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Autonomy dial</Eyebrow>
        <h2 className="max-w-4xl text-3xl font-semibold text-white md:text-5xl">
          Trust boundaries change with the operating model.
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Move from human-led work to a physical-digital loop. Each level names the decision scope, the escalation trigger, the failure mode, and how that boundary carries into each domain.
        </p>

        <div className="mt-8">
          <p id="autonomy-level-label" className="font-mission mb-3 text-xs uppercase tracking-normal text-space-signal">
            Operating model
          </p>
          <ChoiceGroup
            label="Operating model"
            labelledBy="autonomy-level-label"
            value={level}
            onChange={onLevelChange}
            options={LEVEL_ORDER.map((id) => ({
              value: id,
              label: `${LEVELS[id].shortLabel} ${LEVELS[id].name}`,
            }))}
          />
        </div>

        <div className="mt-6 flex gap-2" aria-hidden="true">
          {LEVEL_ORDER.map((id, step) => (
            <div
              key={id}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                step <= index ? "bg-space-signal" : "bg-space-line/25",
              )}
            />
          ))}
        </div>

        <div className="mt-8 telemetry-panel p-5">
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
                className="rounded-full border border-space-line/40 px-3 py-1.5 text-sm text-sky-100 transition hover:border-space-signal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
              >
                {item.label}
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Founder and CTO history, the Packt book, and past talks:{" "}
            <Link href="/about" className="text-sky-100 underline decoration-space-line/50 underline-offset-4 hover:text-white">
              About
            </Link>
            {" · "}
            <Link href="/speaking" className="text-sky-100 underline decoration-space-line/50 underline-offset-4 hover:text-white">
              Speaking
            </Link>
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <SurfaceCard>
            <p className="font-mission text-xs uppercase tracking-normal text-space-ember">
              {spec.label} · {spec.name}
            </p>
            <p className="mt-3 text-2xl font-semibold leading-snug text-white">{spec.thesis}</p>
            <Field label="Decision scope">{spec.scope}</Field>
            <Field label="Escalation trigger">{spec.boundary}</Field>
            <Field label="Failure mode">{spec.failure}</Field>
            <Field label="Public artifact">{spec.artifact}</Field>
          </SurfaceCard>

          <SurfaceCard>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mission text-xs uppercase tracking-normal text-space-signal">
                How this level carries into each domain
              </p>
              <StatusPill tone="ember">Direction</StatusPill>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              The domain chosen in the supervision lens is marked.
            </p>
            <div className="mt-5 space-y-4">
              {HUB_DOMAINS.map((item) => {
                const active = item.id === domain;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "border-t border-space-line/20 pt-4",
                      active && "rounded-md border border-space-signal/40 bg-space-signal/5 px-4 pb-4",
                    )}
                  >
                    <p className="font-mission text-xs uppercase tracking-normal text-space-ember">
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
