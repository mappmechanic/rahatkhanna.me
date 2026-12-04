import type { Metadata } from "next";

import { Placeholder, SectionShell } from "@/components/brand/primitives";
import { publicSafetyNote } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Recognition",
  description:
    "Talks, a book and mentoring from Rahat Khanna, a Staff Software Engineer at Apple working on agentic UX and agent reliability.",
  alternates: { canonical: "/recognition" },
};

const entries: { year: string; what: string; where: string; link?: string; placeholder: string }[] = [
  {
    year: "2026",
    what: "Mentor on ADPList, helping engineers move into ML/AI roles.",
    where: "ADPList",
    placeholder: "ADPList profile URL",
  },
  {
    year: "2016",
    what: "Author, Getting Started with Ionic",
    where: "Packt",
    placeholder: "Packt book URL",
  },
  {
    year: "2016",
    what: "Speaker, GDG DevFest Bangalore",
    where: "GDG",
    placeholder: "link",
  },
  {
    year: "2015",
    what: "Speaker, JS Remote Conf",
    where: "JS Remote Conf",
    placeholder: "link",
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
              key={`${entry.year}-${entry.what}`}
              className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5"
            >
              <p className="font-mission text-xs text-space-signal">
                {entry.year} · {entry.where}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">
                {entry.what.startsWith("Author, ") ? (
                  <>
                    Author, <em>Getting Started with Ionic</em>
                  </>
                ) : (
                  entry.what
                )}
              </h2>
              <p className="mt-3 text-sm leading-7">
                <Placeholder>{entry.placeholder}</Placeholder>
              </p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell title="Selected work" className="bg-black/20">
        <div className="space-y-4">
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">
              music.apple.com and classical.music.apple.com: web experience for Apple Music and Apple Music Classical.
              Built with a team.
            </h2>
            <a
              href="https://music.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-space-signal"
            >
              music.apple.com
            </a>
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">
              Apple Music 100 Best Albums site: my contribution to the public launch, with a team.
            </h2>
            <a
              href="https://100best.music.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-space-signal"
            >
              100best.music.apple.com
            </a>
            <p className="mt-2 text-sm leading-7">
              <Placeholder>confirm the public URL; the code has 100best.music.apple.com</Placeholder>
            </p>
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">
              apps.apple.com: App Store on the web: App Store traffic, Top Charts and refactors, with a team.
            </h2>
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-space-signal"
            >
              apps.apple.com
            </a>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-7 text-slate-500">{publicSafetyNote}</p>
      </SectionShell>
    </div>
  );
}
