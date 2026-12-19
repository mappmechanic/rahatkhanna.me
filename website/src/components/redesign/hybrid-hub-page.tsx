"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AutonomyDial } from "@/components/redesign/autonomy-dial";
import { ProofLedger } from "@/components/redesign/proof-ledger";
import { SupervisionHero } from "@/components/redesign/supervision-hero";
import { CommandCTA } from "@/components/brand/mission-page";
import type { AutonomyLevel, HubDomain, HubFilter, HubGate } from "@/content/hybrid-hub";

const emptyGates: Record<HubDomain, HubGate> = {
  agentic: "waiting",
  robotics: "waiting",
  health: "waiting",
  space: "waiting",
};

const emptyInspect: Record<HubDomain, boolean> = {
  agentic: false,
  robotics: false,
  health: false,
  space: false,
};

export function HybridHubPage() {
  const [domain, setDomain] = useState<HubDomain>("agentic");
  const [gates, setGates] = useState<Record<HubDomain, HubGate>>(emptyGates);
  const [inspects, setInspects] = useState<Record<HubDomain, boolean>>(emptyInspect);
  const [level, setLevel] = useState<AutonomyLevel>("l1");
  const [ledgerFilter, setLedgerFilter] = useState<HubFilter>("all");

  const chooseDomain = (next: HubDomain) => {
    setDomain(next);
  };

  const jumpToLedger = (next: HubDomain) => {
    setDomain(next);
    setLedgerFilter(next);
  };

  return (
    <div className="space-field">
      <section className="relative overflow-hidden px-6 pb-8 pt-28 md:px-10 md:pb-12 md:pt-36">
        <div className="absolute inset-0 space-grid opacity-35" />
        <div className="absolute inset-0 star-noise opacity-25" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-4 inline-flex rounded-full border border-space-line/40 bg-space-panel/80 px-4 py-2 text-sm text-space-signal md:mb-5">
            2027 Hybrid + Social Hub prototype
          </p>
          <h1 className="max-w-5xl text-[2rem] font-semibold leading-tight text-white sm:text-4xl md:text-6xl">
            I design how humans direct, supervise, and verify AI agents.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 md:mt-6 md:text-lg md:leading-8">
            Former founder/CTO, Staff Software Engineer at Apple. Building the trust layer for agentic UX—from software workflows today to robotics, healthcare, and space.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-8">
            <a
              href="#supervision"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none"
            >
              Try the supervision lens <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-space-line/55 bg-space-panel/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-space-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none"
            >
              Invite me to speak
            </Link>
          </div>
        </div>
      </section>

      <SupervisionHero
        domain={domain}
        gate={gates[domain]}
        inspect={inspects[domain]}
        onDomainChange={chooseDomain}
        onGateChange={(gate) => setGates((current) => ({ ...current, [domain]: gate }))}
        onInspectChange={(inspect) => setInspects((current) => ({ ...current, [domain]: inspect }))}
        onLedgerJump={jumpToLedger}
      />
      <AutonomyDial
        domain={domain}
        level={level}
        onLevelChange={setLevel}
        onDomainChange={chooseDomain}
        onLedgerJump={jumpToLedger}
      />
      <ProofLedger filter={ledgerFilter} onFilterChange={setLedgerFilter} />

      <CommandCTA
        label="CONTACT"
        title="The best way to reach me is LinkedIn."
        body="I read every message."
        href="/contact"
        action="Start a conversation"
      />
    </div>
  );
}
