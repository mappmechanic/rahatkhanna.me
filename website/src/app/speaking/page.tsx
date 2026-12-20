import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SectionShell } from "@/components/brand/primitives";
import {
  book,
  confirmedHeadshotSrc,
  fintechLabel,
  headshot,
  readAloudText,
  showHeadshot,
  resolvedPastTalks,
  showPastTalkLinks,
  showReadAloudIntro,
  showSpeakingFormats,
  showTopicFiveAbstract,
  showTrainedDevelopersLine,
  showUpcomingTalks,
  showVancouverDevTalks,
  speakingFormatsText,
  topicFiveAbstractText,
  trainedDevelopersText,
  upcomingTalkText,
} from "@/content/pending";
import { JsonLd } from "@/components/json-ld";
import { descriptions, pageMeta, siteUrl } from "@/lib/seo";
import { internalTalkNote, speakingTopics } from "@/lib/site-data";

export const metadata: Metadata = pageMeta({
  title: "Speaking",
  description: descriptions.speaking,
  path: "/speaking",
});

const pastTalks = [
  ...resolvedPastTalks,
  ...(showVancouverDevTalks ? [{ year: "2024", event: "Vancouver.dev DevTalks" }] : []),
];

export default function SpeakingPage() {
  return (
    <div className="space-field min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Speaking | Rahat Khanna",
          url: `${siteUrl}/speaking`,
          description: descriptions.speaking,
        }}
      />
      <SectionShell
        title="Speaking"
        titleAs="h1"
        className="pt-16 md:pt-20"
        intro="I talk about agentic UX and agent reliability: how people direct, check and trust AI agents, and how to prove an agent did the job. I am a builder first, so my talks come with a working demo on public tools and a toy domain."
      >
        <div className="space-y-4">
          {speakingTopics.map((topic) => (
            <div key={topic.title} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <h2 className="text-2xl font-semibold text-white">{topic.title}</h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">{topic.body}</p>
              {showTopicFiveAbstract && topicFiveAbstractText && topic.title.startsWith("Builder and teacher") ? (
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{topicFiveAbstractText}</p>
              ) : null}
            </div>
          ))}
        </div>
      </SectionShell>

      {showSpeakingFormats && speakingFormatsText ? (
        <SectionShell title="Formats" className="bg-black/20">
          <p className="max-w-3xl text-base leading-8 text-slate-300">{speakingFormatsText}</p>
        </SectionShell>
      ) : null}

      <SectionShell title="Past talks" className={showSpeakingFormats ? undefined : "bg-black/20"}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] text-left text-sm text-slate-300">
            <thead>
              <tr className="border-b border-space-line/30 text-xs uppercase tracking-normal text-space-signal">
                <th className="py-3 pr-4 font-medium">Year</th>
                <th className="py-3 pr-4 font-medium">Event</th>
                {showPastTalkLinks ? <th className="py-3 font-medium">Link</th> : null}
              </tr>
            </thead>
            <tbody>
              {pastTalks.map((talk) => (
                <tr key={talk.event} className="border-b border-space-line/20 align-top">
                  <td className="py-4 pr-4 text-white">{talk.year}</td>
                  <td className="py-4 pr-4">{talk.event}</td>
                  {showPastTalkLinks ? (
                    <td className="py-4">
                      {"href" in talk && talk.href ? (
                        <a href={talk.href} target="_blank" rel="noopener noreferrer" className="text-space-signal">
                          Watch
                        </a>
                      ) : null}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-400">{internalTalkNote}</p>
      </SectionShell>

      {showUpcomingTalks && upcomingTalkText ? (
        <SectionShell title="Upcoming">
          <p className="max-w-3xl text-base leading-8 text-slate-300">{upcomingTalkText}</p>
        </SectionShell>
      ) : null}

      <SectionShell title="Speaker kit" className="bg-black/20">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">One-liner</h2>
            <p className="mt-3 text-lg leading-8 text-white">Agent reliability, evals, and the UX of trust.</p>
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">Headshot</h2>
            {showHeadshot ? (
              <>
                <Image
                  src={confirmedHeadshotSrc ?? headshot}
                  alt={confirmedHeadshotSrc ? "Rahat Khanna" : "RK monogram placeholder"}
                  width={180}
                  height={180}
                  sizes="160px"
                  className="mt-4 h-40 w-40 rounded-md border border-space-line/40 object-cover"
                />
                {confirmedHeadshotSrc ? (
                  <a href={confirmedHeadshotSrc} download className="mt-4 inline-flex text-sm font-semibold text-space-signal">
                    Download headshot
                  </a>
                ) : null}
              </>
            ) : (
              <p className="mt-3 text-sm leading-7 text-slate-400">A portrait will be added here.</p>
            )}
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5 lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">Short bio</h2>
            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">
              Rahat Khanna is a Staff Software Engineer at Apple and an Agentic UX Builder. He works on how people
              direct, check and trust AI agents. Before that he was a founder and CTO of {fintechLabel}. He wrote{" "}
              <a href={book.href} target="_blank" rel="noopener noreferrer" className="text-space-signal">
                <em>{book.title}</em>
              </a>
              {` (${book.publisher})${showTrainedDevelopersLine && trainedDevelopersText ? ` and has ${trainedDevelopersText}` : ""}. Views are his own.`}
            </p>
          </div>
          {showReadAloudIntro && readAloudText ? (
            <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5 lg:col-span-2">
              <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">Intro to read aloud</h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">{readAloudText}</p>
            </div>
          ) : null}
        </div>
      </SectionShell>

      <SectionShell title="Invite me to speak">
        <p className="max-w-3xl text-base leading-8 text-slate-300">
          Tell me the audience, the date and the format you have in mind. I read everything and reply to speaking
          invitations.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          Invite me to speak
        </Link>
      </SectionShell>
    </div>
  );
}
