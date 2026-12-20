import ledgerManifest from "../../content/ledger.json";

import type { HubDomain } from "@/content/hybrid-hub";

export type LedgerEntry = {
  id: string;
  label: string;
  domain: HubDomain;
  pill: string;
  title: string;
  note: string;
  youtubeId: string | null;
  linkedinUrl: string | null;
  xUrl: string | null;
  eventUrl: string | null;
  executive: {
    scope: string;
    multiplier: string;
    decision: string;
  };
  failureModeNote: string;
};

export type PlannedSlot = {
  id: string;
  domain: HubDomain;
  pill: string;
  title: string;
  note: string;
  youtubeId: string | null;
};

export type LedgerManifest = {
  home: string;
  channels: {
    linkedin: string;
    x: string;
    youtube: string;
  };
  entries: LedgerEntry[];
  plannedSeries: {
    title: string;
    slots: PlannedSlot[];
  };
};

export const ledger = ledgerManifest as LedgerManifest;

export function ledgerEntriesFor(domain: HubDomain | "all"): LedgerEntry[] {
  if (domain === "all") {
    return ledger.entries;
  }
  return ledger.entries.filter((entry) => entry.domain === domain);
}

export function plannedSlotsFor(domain: HubDomain | "all"): PlannedSlot[] {
  if (domain === "all") {
    return ledger.plannedSeries.slots;
  }
  return ledger.plannedSeries.slots.filter((slot) => slot.domain === domain);
}
