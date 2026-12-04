import type { Metadata } from "next";
import Link from "next/link";

import { Placeholder, SectionShell } from "@/components/brand/primitives";
import { internalTalkNote, speakingTopics } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Rahat Khanna speaks on agentic UX and agent reliability. Talks come with a working demo. Invite him to speak at your event.",
  alternates: { canonical: "/speaking" },
};

const pastTalks = [
  {
    year: "2015",
    event: "JS Remote Conf",
    title: "title",
    link: "recording link or none",
  },
  {
    year: "2016",
    event: "GDG DevFest Bangalore",
    title: "title",
    link: "link or none",
  },
];

const speakerBio =
  "Rahat Khanna is a Staff Software Engineer at Apple and an Agentic UX Builder. He works on how people direct, check and trust AI agents. Before that he was a founder and CTO of a fintech payments startup. He wrote Getting Started with Ionic (Packt, 2016) and has trained developers in India and Malaysia. Views are his own.";

export default function SpeakingPage() {
  return (
    <div className="space-field min-h-screen">
      <SectionShell
        title="Speaking"
        titleAs="h1"
        className="pt-32 md:pt-36"
        intro="I talk about agentic UX and agent reliability: how people direct, check and trust AI agents, and how to prove an agent did the job. I am a builder first, so my talks come with a working demo on public tools and a toy domain."
      >
        <div className="space-y-4">
          {speakingTopics.map((topic) => (
            <div key={topic.title} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <h2 className="text-2xl font-semibold text-white">{topic.title}</h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">{topic.body}</p>
              {topic.title.startsWith("From India Founder") ? (
                <p className="mt-3 text-sm leading-7">
                  <Placeholder>
                    2 to 3 sentence abstract in his words. Do not mention Apple in the abstract or title until Apple
                    approves.
                  </Placeholder>
                </p>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7">
          <Placeholder>talk titles for topics 1 to 4, or approve the topic names as titles</Placeholder>
        </p>
      </SectionShell>

      <SectionShell title="Formats" className="bg-black/20">
        <p className="max-w-3xl text-base leading-8">
          <Placeholder>
            lengths he offers, for example talk, workshop, panel. Not stated in any source, so none are listed.
          </Placeholder>
        </p>
      </SectionShell>

      <SectionShell title="Past talks">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm text-slate-300">
            <thead>
              <tr className="border-b border-space-line/30 text-xs uppercase tracking-normal text-space-signal">
                <th className="py-3 pr-4 font-medium">Year</th>
                <th className="py-3 pr-4 font-medium">Event</th>
                <th className="py-3 pr-4 font-medium">Talk title</th>
                <th className="py-3 font-medium">Link</th>
              </tr>
            </thead>
            <tbody>
              {pastTalks.map((talk) => (
                <tr key={talk.event} className="border-b border-space-line/20 align-top">
                  <td className="py-4 pr-4 text-white">{talk.year}</td>
                  <td className="py-4 pr-4">{talk.event}</td>
                  <td className="py-4 pr-4">
                    <Placeholder>{talk.title}</Placeholder>
                  </td>
                  <td className="py-4">
                    <Placeholder>{talk.link}</Placeholder>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-400">{internalTalkNote}</p>
      </SectionShell>

      <SectionShell title="Speaker kit" className="bg-black/20">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">One-liner</h2>
            <p className="mt-3 text-lg leading-8 text-white">Agent reliability, evals, and the UX of trust.</p>
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">Headshot</h2>
            <p className="mt-3 text-sm leading-7">
              <Placeholder>photo file from Rahat</Placeholder>
            </p>
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5 lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">Short bio</h2>
            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">{speakerBio}</p>
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5 lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-normal text-space-signal">Intro to read aloud</h2>
            <p className="mt-3 text-sm leading-7">
              <Placeholder>
                optional. Rahat&apos;s own wording, or approve using the one-liner plus the first two sentences of the
                bio.
              </Placeholder>
            </p>
          </div>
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
