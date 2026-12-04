import type { Metadata } from "next";
import Link from "next/link";

import { NorthStarCopy } from "@/components/brand/north-star-copy";
import { Placeholder, SectionShell } from "@/components/brand/primitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "I have built for the web since I was a teenager. I am a Staff Software Engineer at Apple, and I work on what a person needs to see when an agent acts.",
  alternates: { canonical: "/about" },
};

const story = [
  {
    id: "start",
    before: "I built my first websites as a teenager, starting with my school's.",
    placeholder: "age, first paid client or the name of the web design business",
  },
  {
    id: "path",
    before: "At 21 I was the CTO of a fintech payments startup.",
    placeholder: "one scene from that year that shows what it taught you about trust and money",
    after:
      "Then came Flipkart, and later Apple, where I am a Staff Software Engineer. At Apple I built web experiences with a team, including music.apple.com and classical.music.apple.com, the web experience for the launch of the Apple Music 100 Best Albums site, and work on apps.apple.com: App Store traffic, Top Charts and refactors.",
  },
  {
    id: "agents",
    before:
      "The thing using those interfaces is changing. More and more it is an agent, acting for a person. I now spend my time on what that person needs to see: the work, the question at the right moment, the undo, and the proof.",
  },
];

const timeline: { when: string; placeholder?: boolean; item: string; note?: string }[] = [
  { when: "year", placeholder: true, item: "Built my school's website" },
  { when: "2008 to 2012", item: "B.Tech in computer science, Amity" },
  { when: "years", placeholder: true, item: "Founder; CTO of a fintech payments startup" },
  { when: "2012", item: "Genpact: hybrid mobile apps", note: "confirm end year" },
  { when: "2016", item: "Wrote Getting Started with Ionic (Packt)" },
  { when: "years", placeholder: true, item: "Flipkart: Lead / Senior UI Engineer" },
  {
    when: "start year",
    placeholder: true,
    item: "Apple: web experiences for Apple Music and the App Store, built with a team",
  },
  {
    when: "2024",
    item: "First AI builds",
    note: "one sentence, e.g. the LinkedIn commentator Chrome extension, May 2024; confirm he wants it public",
  },
  { when: "2023 to now", item: "Agent reliability and evals" },
];

const beliefs = [
  "If you cannot say it simply, you do not own it yet.",
  "I would rather under-claim and be right.",
  "A user should be able to see what an agent did, and stop it.",
];

const primaryCta =
  "inline-flex items-center justify-center rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300";
const secondaryCta =
  "inline-flex items-center justify-center rounded-md border border-space-line/50 px-5 py-3 text-sm font-semibold text-white";

export default function AboutPage() {
  return (
    <div className="space-field min-h-screen">
      <SectionShell
        title="I have built things for the web since I was a teenager."
        titleAs="h1"
        className="pb-10 pt-32 md:pb-12 md:pt-36"
      >
        <div className="max-w-3xl space-y-6 text-base leading-8 text-slate-300">
          {story.map((paragraph) => (
            <p key={paragraph.id}>
              {paragraph.before}{" "}
              {paragraph.placeholder ? <Placeholder>{paragraph.placeholder}</Placeholder> : null}{" "}
              {paragraph.after}
            </p>
          ))}
        </div>
      </SectionShell>

      <SectionShell title="My story in two minutes" className="bg-black/20 py-16 md:py-20">
        <div className="max-w-3xl overflow-hidden rounded-md border border-space-line/30 bg-black">
          <div className="relative aspect-video">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/2RwvQwjTNhs"
              title="My story in two minutes"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
          An AI-animated version of my story, made in 2024. Some details have changed since.
        </p>
        <a
          href="https://www.youtube.com/watch?v=2RwvQwjTNhs"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex text-sm font-semibold text-space-signal"
        >
          Watch on YouTube
        </a>
      </SectionShell>

      <SectionShell title="Timeline">
        <div className="space-y-4">
          {timeline.map((entry) => (
            <div
              key={entry.item}
              className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5 backdrop-blur-sm"
            >
              <p className="font-mission text-xs text-space-signal">
                {entry.placeholder ? <Placeholder>{entry.when}</Placeholder> : entry.when}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">{entry.item}</h3>
              {entry.note ? (
                <p className="mt-2 text-sm leading-7">
                  <Placeholder>{entry.note}</Placeholder>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell title="Teaching and speaking" className="bg-black/20">
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          I learn things by signing up to teach them. I wrote <em>Getting Started with Ionic</em> (Packt, 2016), trained
          developers in India and Malaysia, and spoke at JS Remote Conf (2015) and GDG DevFest Bangalore (2016). I also
          mentor on ADPList. <Placeholder>confirm his profile is active</Placeholder>
        </p>
      </SectionShell>

      <SectionShell title="What I believe">
        <ol className="max-w-3xl space-y-4">
          {beliefs.map((belief) => (
            <li key={belief} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <p className="text-lg leading-8 text-white">{belief}</p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <section className="relative overflow-hidden bg-black/20 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <NorthStarCopy />
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 sm:flex-row sm:flex-wrap">
          <Link href="/contact" className={primaryCta}>
            Invite me to speak
          </Link>
          <div>
            <span className={secondaryCta}>Join a free mentoring chat (ADPList)</span>
            <p className="mt-2 text-sm">
              <Placeholder>ADPList profile URL</Placeholder>
            </p>
          </div>
          <Link href="/contact" className={secondaryCta}>
            Say hello
          </Link>
        </div>
      </section>
    </div>
  );
}
