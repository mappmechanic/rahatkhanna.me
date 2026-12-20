import type { Metadata } from "next";
import Link from "next/link";

import { NorthStarCopy } from "@/components/brand/north-star-copy";
import { SectionShell } from "@/components/brand/primitives";
import {
  adpListProfileUrl,
  aiLine,
  book,
  fintechLabel,
  fintechSceneText,
  frameFoundryText,
  mentorText,
  openingLine,
  showFintechScene,
  showFrameFoundry,
  showTrainedDevelopersLine,
  showUnderClaimBelief,
  trainedDevelopersText,
  underClaimText,
} from "@/content/pending";
import { JsonLd } from "@/components/json-ld";
import { descriptions, pageMeta, siteUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: descriptions.about,
  path: "/about",
});

const timeline: { when: string; item: string; href?: string }[] = [
  { when: "", item: "Built my school's website" },
  { when: "2008 to 2012", item: "B.Tech in computer science, Amity" },
  { when: "", item: `Founder; CTO of ${fintechLabel}` },
  { when: "", item: "Genpact: hybrid mobile apps" },
  { when: book.year, item: `Wrote ${book.title} (${book.publisher})`, href: book.href },
  { when: "", item: "Flipkart" },
  { when: "", item: "Apple: web experiences for Apple Music and the App Store, built with a team" },
  { when: "", item: aiLine },
  { when: "", item: "Agent reliability and evals" },
];

const beliefs = [
  "If you cannot say it simply, you do not own it yet.",
  ...(showUnderClaimBelief && underClaimText ? [underClaimText] : []),
  "A user should be able to see what an agent did, and stop it.",
];

const primaryCta =
  "inline-flex items-center justify-center rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300";
const secondaryCta =
  "inline-flex items-center justify-center rounded-md border border-space-line/50 px-5 py-3 text-sm font-semibold text-white";

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: "About | Rahat Khanna",
          url: `${siteUrl}/about`,
          description: descriptions.about,
          mainEntity: {
            "@type": "Person",
            name: "Rahat Khanna",
            jobTitle: "Staff Software Engineer at Apple",
            url: siteUrl,
          },
        }}
      />
    <div className="space-field min-h-screen">
      <SectionShell
        title="I have built things for the web since I was a teenager."
        titleAs="h1"
        className="pb-10 pt-16 md:pb-12 md:pt-20"
      >
        <div className="max-w-3xl space-y-6 text-base leading-8 text-slate-300">
          <p>{openingLine}</p>
          <p>
            At 21 I was the CTO of {fintechLabel}.
            {showFintechScene && fintechSceneText ? ` ${fintechSceneText}` : ""} Then came Flipkart, and later Apple,
            where I am a Staff Software Engineer. At Apple I built web experiences with a team, including music.apple.com
            and classical.music.apple.com, the web experience for the launch of the Apple Music 100 Best Albums site, and
            work on apps.apple.com: App Store traffic, Top Charts and refactors.
          </p>
          <p>
            The thing using those interfaces is changing. More and more it is an agent, acting for a person. I now spend
            my time on what that person needs to see: the work, the question at the right moment, the undo, and the proof.
          </p>
        </div>
      </SectionShell>

      <SectionShell title="My story in two minutes" className="bg-black/20 py-16 md:py-20">
        <div className="max-w-3xl overflow-hidden rounded-md border border-space-line/30 bg-black">
          <div className="relative aspect-video">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube-nocookie.com/embed/2RwvQwjTNhs"
              title="How AI Created My Life Story"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
          An AI-animated version of my story. Some details have changed since it was recorded.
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
              {entry.when ? <p className="font-mission text-xs text-space-signal">{entry.when}</p> : null}
              <h3 className="mt-2 text-xl font-semibold text-white">
                {entry.href ? (
                  <a href={entry.href} target="_blank" rel="noopener noreferrer" className="hover:text-space-signal">
                    {entry.item}
                  </a>
                ) : (
                  entry.item
                )}
              </h3>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell title="Teaching and speaking" className="bg-black/20">
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          I learn things by signing up to teach them. I wrote{" "}
          <a href={book.href} target="_blank" rel="noopener noreferrer" className="text-space-signal">
            <em>{book.title}</em>
          </a>
          {` (${book.publisher}, ${book.year})${showTrainedDevelopersLine && trainedDevelopersText ? `, ${trainedDevelopersText},` : ""} and spoke at JS Remote Conf (2015) and GDG DevFest Bangalore (2016). `}
          <a href={adpListProfileUrl} target="_blank" rel="noopener noreferrer" className="text-space-signal">
            {mentorText}
          </a>
        </p>
      </SectionShell>

      {showFrameFoundry && frameFoundryText ? (
        <SectionShell title="A build I keep coming back to">
          <p className="max-w-3xl text-base leading-8 text-slate-300">{frameFoundryText}</p>
        </SectionShell>
      ) : null}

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
          <a href={adpListProfileUrl} target="_blank" rel="noopener noreferrer" className={secondaryCta}>
            Join a free mentoring chat (ADPList)
          </a>
          <Link href="/contact" className={secondaryCta}>
            Say hello
          </Link>
        </div>
      </section>
    </div>
    </>
  );
}
