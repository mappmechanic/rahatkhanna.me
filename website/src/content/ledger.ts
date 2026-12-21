import ledgerManifest from "../../content/ledger.json";

export type DomainId = "space" | "robotics" | "healthcare";

export type PlannedSlot = {
  id: string;
  domain: DomainId;
  pill: string;
  title: string;
  youtubeId: string | null;
};

export type ProofItem = {
  id: string;
  title: string;
  line: string;
  href?: string;
  hrefs?: string[];
};

export type LedgerManifest = {
  home: string;
  channels: {
    linkedin: string;
    x: string;
    youtube: string;
  };
  plannedSeries: {
    title: string;
    slots: PlannedSlot[];
  };
  proof: ProofItem[];
};

export const ledger = ledgerManifest as LedgerManifest;

export function shortVideoHref(youtubeId: string | null): string {
  if (youtubeId) {
    return `https://www.youtube.com/shorts/${youtubeId}`;
  }
  return ledger.channels.youtube;
}
