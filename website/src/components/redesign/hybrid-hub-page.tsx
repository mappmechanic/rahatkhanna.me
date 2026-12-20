"use client";

import { useEffect, useRef, useState } from "react";

import { AutonomyDial } from "@/components/redesign/autonomy-dial";
import { ProofLedger } from "@/components/redesign/proof-ledger";
import { SupervisionHero } from "@/components/redesign/supervision-hero";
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
  const pendingLedgerJump = useRef(false);
  const arrivalTimer = useRef<number | null>(null);

  const chooseDomain = (next: HubDomain) => {
    setDomain(next);
  };

  const jumpToLedger = (next: HubDomain) => {
    pendingLedgerJump.current = true;
    setDomain(next);
    setLedgerFilter(next);
  };

  useEffect(() => {
    if (!pendingLedgerJump.current) return;
    pendingLedgerJump.current = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetId = ledgerFilter === "health" || ledgerFilter === "space" ? "ledger-planned" : "ledger-results";
    const target = document.getElementById(targetId);
    const activeFilter = document.querySelector<HTMLElement>('#ledger [role="radio"][aria-checked="true"]');
    activeFilter?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
    target?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    target?.focus({ preventScroll: true });
    if (target) {
      if (arrivalTimer.current) window.clearTimeout(arrivalTimer.current);
      document.getElementById("ledger-results")?.classList.remove("ledger-arrival");
      document.getElementById("ledger-planned")?.classList.remove("ledger-arrival");
      target.classList.add("ledger-arrival");
      arrivalTimer.current = window.setTimeout(() => target.classList.remove("ledger-arrival"), reduceMotion ? 900 : 1600);
    }
  }, [ledgerFilter]);

  return (
    <>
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
    </>
  );
}
