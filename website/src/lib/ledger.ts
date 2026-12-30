import ledger from "../../content/ledger.json";

export type LedgerVideo = {
  id: string;
  domain: string;
  title: string;
  summary: string;
  youtubeId: string | null;
  thumbnail: string;
};

export type Ledger = {
  channelUrl: string;
  videos: LedgerVideo[];
};

export const videoLedger = ledger as Ledger;

export function videoHref(video: LedgerVideo, channelUrl = videoLedger.channelUrl): string {
  if (video.youtubeId) {
    return `https://www.youtube.com/watch?v=${video.youtubeId}`;
  }
  return channelUrl;
}
