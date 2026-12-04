import type { ReactNode } from "react";

import { SectionShell } from "@/components/brand/primitives";
import {
  adpListProfileUrl,
  albumsHref,
  articles,
  book,
  mentorText,
  resolvedPastTalks,
  showPastTalkLinks,
  showVancouverDevTalks,
} from "@/content/pending";
import { descriptions, pageMeta } from "@/lib/seo";
import { publicSafetyNote } from "@/lib/site-data";

export const metadata = pageMeta({
  title: "Recognition",
  description: descriptions.recognition,
  path: "/recognition",
});

type Entry = {
  when: string;
  what: ReactNode;
  where: string;
  href?: string;
  linkLabel?: string;
};

const talks = [
  ...(showVancouverDevTalks ? [{ year: "2024", event: "Vancouver.dev DevTalks", href: undefined }] : []),
  ...[...resolvedPastTalks].reverse(),
];

const entries: Entry[] = [
  {
    when: "",
    what: mentorText,
    where: "ADPList",
    href: adpListProfileUrl,
    linkLabel: "ADPList profile",
  },
  ...articles.map((article) => ({
    when: article.date,
    what: article.title,
    where: "freeCodeCamp",
    href: article.href,
    linkLabel: "Read the article",
  })),
  {
    when: book.year,
    what: (
      <>
        Author, <em>{book.title}</em>
      </>
    ),
    where: book.publisher,
    href: book.href,
    linkLabel: book.publisher,
  },
  ...talks.map((talk) => ({
    when: talk.year,
    what: `Speaker, ${talk.event}`,
    where: talk.event,
    href: showPastTalkLinks ? talk.href : undefined,
    linkLabel: talk.href ? "Watch" : undefined,
  })),
];

const selectedWork: { title: string; href: string | null; linkLabel?: string }[] = [
  {
    title:
      "music.apple.com and classical.music.apple.com: web experience for Apple Music and Apple Music Classical. Built with a team.",
    href: "https://music.apple.com",
    linkLabel: "music.apple.com",
  },
  {
    title: "Apple Music 100 Best Albums site: my contribution to the public launch, with a team.",
    href: albumsHref,
  },
  {
    title: "apps.apple.com: App Store on the web: App Store traffic, Top Charts and refactors, with a team.",
    href: "https://apps.apple.com",
    linkLabel: "apps.apple.com",
  },
];

export default function RecognitionPage() {
  return (
    <div className="space-field min-h-screen">
      <SectionShell
        title="Recognition"
        titleAs="h1"
        className="pt-32 md:pt-36"
        intro="A short list of things I have delivered, in order, with links where they are public."
      >
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              key={`${entry.when}-${entry.where}-${typeof entry.what === "string" ? entry.what : entry.where}`}
              className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5"
            >
              <p className="font-mission text-xs text-space-signal">
                {entry.when ? `${entry.when} · ${entry.where}` : entry.where}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">{entry.what}</h2>
              {entry.href && entry.linkLabel ? (
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-space-signal"
                >
                  {entry.linkLabel}
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell title="Selected work" className="bg-black/20">
        <div className="space-y-4">
          {selectedWork.map((item) => (
            <div key={item.title} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              {item.href && item.linkLabel ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-space-signal"
                >
                  {item.linkLabel}
                </a>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-7 text-slate-500">{publicSafetyNote}</p>
      </SectionShell>
    </div>
  );
}
