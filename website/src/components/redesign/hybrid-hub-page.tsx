"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AutonomyDial } from "@/components/redesign/autonomy-dial";
import { ProofLedger } from "@/components/redesign/proof-ledger";
import { SupervisionHero } from "@/components/redesign/supervision-hero";
import { CommandCTA } from "@/components/brand/mission-page";
import type { AutonomyLevel, HubDomain, HubGate } from "@/content/hybrid-hub";

export function HybridHubPage() {
  const [domain, setDomain] = useState<HubDomain>("agentic");
  const [gate, setGate] = useState<HubGate>("waiting");
  const [inspect, setInspect] = useState(false);
  const [level, setLevel] = useState<AutonomyLevel>("l1");

  const chooseDomain = (next: HubDomain) => {
    setDomain(next);
    setGate("waiting");
    setInspect(false);
  };

  return (
    <div className="space-field">
      <section className="relative overflow-hidden px-6 pb-10 pt-32 md:px-10 md:pb-12 md:pt-36">
        <div className="absolute inset-0 space-grid opacity-35" />
        <div className="absolute inset-0 star-noise opacity-25" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-5 inline-flex rounded-full border border-space-line/40 bg-space-panel/80 px-4 py-2 text-sm text-space-signal">
            2027 Hybrid + Social Hub prototype
          </p>
          <h1 className="max-w-5xl text-4xl font-semibold leading-tight text-white md:text-6xl">
            I design how humans direct, supervise, and verify AI agents.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Former founder/CTO, Staff Software Engineer at Apple. Building the trust layer for agentic UX—from software workflows today to robotics, healthcare, and space.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#supervision"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              Open the supervision lens <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-space-line/50 bg-space-panel/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-space-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              Invite me to speak
            </Link>
          </div>
        </div>
      </section>

      <SupervisionHero
        domain={domain}
        gate={gate}
        inspect={inspect}
        onDomainChange={chooseDomain}
        onGateChange={setGate}
        onInspectChange={setInspect}
      />
      <AutonomyDial domain={domain} level={level} onLevelChange={setLevel} />
      <ProofLedger />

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
