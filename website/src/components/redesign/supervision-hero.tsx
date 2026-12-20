"use client";

import { useRef } from "react";

import { ChoiceGroup } from "@/components/redesign/choice-group";
import { StatusPill } from "@/components/redesign/status-pill";
import { Eyebrow, SurfaceCard } from "@/components/brand/primitives";
import {
  HUB_DOMAINS,
  HUB_HERO,
  type HubDomain,
  type HubGate,
} from "@/content/hybrid-hub";
import { cn } from "@/lib/utils";

const gateTone: Record<HubGate, string> = {
  waiting: "border-space-ember/40 bg-space-ember/10 text-space-ember",
  approved: "border-space-mint/40 bg-space-mint/10 text-space-mint",
  held: "border-space-signal/40 bg-space-signal/10 text-sky-100",
};

const gateCardTone: Record<HubGate, string> = {
  waiting: "border-space-ember/55",
  held: "border-space-signal",
  approved: "border-space-mint",
};

const gateLabel: Record<HubGate, string> = {
  waiting: "Waiting for a person",
  approved: "Override logged",
  held: "Held",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none";

export function SupervisionHero({
  domain,
  gate,
  inspect,
  onDomainChange,
  onGateChange,
  onInspectChange,
  onLedgerJump,
}: {
  domain: HubDomain;
  gate: HubGate;
  inspect: boolean;
  onDomainChange: (domain: HubDomain) => void;
  onGateChange: (gate: HubGate) => void;
  onInspectChange: (inspect: boolean) => void;
  onLedgerJump: (domain: HubDomain) => void;
}) {
  const hero = HUB_HERO[domain];
  const holdRef = useRef<HTMLButtonElement | null>(null);
  const showProvenance = inspect;
  const statusBadge = gate === "approved" ? hero.approvedBadge : gateLabel[gate];

  const setGate = (next: HubGate) => {
    onGateChange(next);
    if (next === "held" || next === "approved") {
      onInspectChange(true);
    }
  };
  const liveStatus = `${hero.label} lens. ${statusBadge}. ${
    gate === "waiting" ? hero.waiting : gate === "approved" ? hero.approved : hero.held
  }`;

  return (
    <section id="supervision" className="relative scroll-mt-28 overflow-hidden px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Live supervision</Eyebrow>
        <h2 className="max-w-4xl text-3xl font-semibold text-white md:text-5xl">
          See the work, stop at the gate, and inspect what changed.
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg md:leading-8">
          Each lens keeps its own gate. Hold is the default catch. The secondary action records a human override or a clinician sign-off. Provenance stays inspectable.
        </p>
        <div className="mt-8">
          <p id="domain-lens-label" className="font-mission mb-3 text-xs uppercase tracking-normal text-space-signal">
            Domain lens
          </p>
          <ChoiceGroup
            label="Domain lens"
            labelledBy="domain-lens-label"
            value={domain}
            onChange={onDomainChange}
            options={HUB_DOMAINS.map((item) => ({ value: item.id, label: item.label }))}
          />
        </div>

        <div className="mt-10 grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
          <SurfaceCard className="border-space-line/45 p-4 sm:p-6 xl:min-h-[28rem]">
            <div
              data-hero-lens={hero.pill === "Direction" ? "direction" : "thesis"}
              className={cn(
                "space-y-6 border-l-2 pl-3 sm:pl-4",
                hero.pill === "Direction" ? "border-space-ember" : "border-[#38bdf8]",
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mission text-xs uppercase tracking-normal text-space-ember">{hero.label}</p>
                <StatusPill tone={hero.pill === "Direction" ? "ember" : "signal"}>{hero.pill}</StatusPill>
              </div>
              <p className="text-2xl font-semibold leading-snug text-white">{hero.question}</p>
              <Field label="What the person sees while the agent works">{hero.sees}</Field>
              <Field label="When it stops and asks">{hero.stops}</Field>
              <Field label="What proves it did the job">{hero.proves}</Field>
            </div>
          </SurfaceCard>

          <div className="space-y-6">
            <SurfaceCard className={cn("border p-4 sm:p-6", gateCardTone[gate])}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mission text-xs uppercase tracking-normal text-space-signal">Human escalation gate</p>
                  <StatusPill tone="ember">Illustrative pattern</StatusPill>
                </div>
                <span className={cn("rounded-full border px-3 py-1 text-xs font-medium", gateTone[gate])}>
                  {statusBadge}
                </span>
              </div>
              <p className="mt-4 text-base leading-7 text-slate-200">{hero.scenario}</p>
              <div className="mt-5 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                <button
                  ref={holdRef}
                  type="button"
                  aria-pressed={gate === "held"}
                  onClick={() => setGate("held")}
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition",
                    focusRing,
                    gate === "held"
                      ? "bg-space-signal text-slate-950 shadow-signal outline outline-2 outline-offset-2 outline-white"
                      : "bg-space-signal text-slate-950 hover:bg-sky-300",
                  )}
                >
                  Hold
                </button>
                <button
                  type="button"
                  aria-pressed={gate === "approved"}
                  onClick={() => setGate("approved")}
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold transition",
                    focusRing,
                    gate === "approved"
                      ? "border-space-mint bg-space-mint/20 text-space-mint shadow-[0_0_0_1px_hsl(var(--space-mint)/0.45)]"
                      : "border-space-line bg-space-panel/70 text-white hover:border-space-mint hover:bg-space-mint/10",
                  )}
                >
                  {hero.approveLabel}
                </button>
                <button
                  type="button"
                  aria-pressed={inspect}
                  aria-expanded={inspect}
                  aria-controls="provenance-diff"
                  onClick={() => onInspectChange(!inspect)}
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center rounded-md border px-4 py-2 text-sm font-medium transition",
                    focusRing,
                    inspect
                      ? "border-space-ember bg-space-ember/15 text-space-ember"
                      : "border-space-line text-slate-200 hover:border-space-signal hover:bg-space-signal/10 hover:text-white",
                  )}
                >
                  {inspect ? "Hide provenance" : "Inspect provenance"}
                </button>
                {gate !== "waiting" ? (
                  <button
                    type="button"
                    onClick={() => {
                      onGateChange("waiting");
                      onInspectChange(false);
                      holdRef.current?.focus();
                    }}
                    className={`inline-flex min-h-11 items-center justify-center rounded-md border border-space-line px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-space-signal hover:bg-space-signal/10 hover:text-white ${focusRing}`}
                  >
                    Return to waiting
                  </button>
                ) : null}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-300" role="status" aria-live="polite">
                {liveStatus}
              </p>
            </SurfaceCard>

            <SurfaceCard className={cn("border-space-line/45 p-4 sm:p-6", inspect && "border-space-signal/70")}>
              <div id="provenance-diff">
              <p className="font-mission text-xs uppercase tracking-normal text-space-signal">Provenance diff</p>
              <div className="mt-3 grid">
                <div
                  className={cn("col-start-1 row-start-1", !showProvenance && "invisible")}
                  aria-hidden={!showProvenance}
                >
                  <p className="text-sm leading-7 text-slate-300">
                    What changed, why it changed, and the source behind the held or released wording.
                  </p>
                  <div className="mt-5 grid gap-4">
                    <DiffRow label="Before" body={hero.provenance.was} />
                    <DiffRow label="After" body={hero.provenance.now} />
                    <DiffRow label="Why" body={hero.provenance.why} />
                    <DiffRow label="Source" body={hero.provenance.source} />
                  </div>
                </div>
                <div
                  className={cn("col-start-1 row-start-1", showProvenance && "invisible")}
                  aria-hidden={showProvenance}
                >
                  <p className="text-sm leading-7 text-slate-300">
                    Inspect provenance to see what changed, why, and the source. Hold and the secondary action also open this record.
                  </p>
                </div>
              </div>
              </div>
            </SurfaceCard>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#ledger-results"
            onClick={(event) => {
              event.preventDefault();
              onLedgerJump(domain);
            }}
            className={`inline-flex min-h-11 items-center text-sm text-sky-100 underline decoration-space-line/60 underline-offset-4 hover:text-white ${focusRing}`}
          >
            See matching proof in the ledger
          </a>
          <a
            href="#autonomy"
            className={`inline-flex min-h-11 items-center text-sm text-sky-100 underline decoration-space-line/60 underline-offset-4 hover:text-white ${focusRing}`}
          >
            See this lens on the autonomy dial
          </a>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: string }) {
  return (
    <div className="border-t border-space-line/20 pt-4">
      <p className="font-mission text-xs uppercase tracking-normal text-space-signal">{label}</p>
      <p className="mt-2 text-base leading-7 text-slate-200">{children}</p>
    </div>
  );
}

function DiffRow({ label, body }: { label: string; body: string }) {
  return (
    <div className="border-t border-space-line/35 pt-4">
      <p className="font-mission text-xs uppercase tracking-normal text-space-ember">{label}</p>
      <p className="mt-2 border-l-2 border-space-line/50 pl-3 text-sm leading-7 text-slate-200">{body}</p>
    </div>
  );
}
