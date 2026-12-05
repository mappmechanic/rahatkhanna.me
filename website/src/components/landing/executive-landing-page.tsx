"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { CommandCTA, MissionRail, SignalMatrix } from "@/components/brand/mission-page";
import { SectionShell } from "@/components/brand/primitives";
import { SpaceMotionScene } from "@/components/brand/space-motion-scene";
import { showHomeBelowThesis } from "@/content/pending";
import { careerArc, metrics, profileHighlights, speakingTopics, systems, writingPosts } from "@/lib/site-data";

const thesisQuestions = [
  "What does the person see while an agent works?",
  "When should it stop and ask?",
  "What proves it did what it said?",
];

export function ExecutiveLandingPage() {
  return (
    <div className="space-field">
      <SpaceMotionScene mode="hero" />

      <SectionShell
        id="thesis"
        title="Agents are useful when you can see what they did and why."
        intro="I work on three questions. What does the person see while an agent works? When should it stop and ask? What proves it did what it said?"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {thesisQuestions.map((question) => (
            <div key={question} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <p className="text-lg leading-8 text-white">{question}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {showHomeBelowThesis ? (
        <>
          <SectionShell
            id="arc"
            eyebrow="The arc"
            title="Founder roots, large-scale web platforms, then the post-AI world."
            intro="My journey connects founder speed, platform-scale engineering, and the technical pattern that matters now: making autonomous work reliable at scale."
            className="bg-black/20"
          >
            <MissionRail
              items={careerArc.map((item, index) => ({
                label: item.years ? `ARC-0${index + 1} / ${item.years}` : `ARC-0${index + 1}`,
                title: item.title,
                body: item.body,
                meta: item.era,
              }))}
            />
          </SectionShell>

          <SectionShell
            id="profile"
            eyebrow="Profile highlights"
            title="Real proof points behind the AI systems thesis."
            intro="The public story should not feel abstract. It comes from founder execution, a fintech payments startup, enterprise systems, Flipkart commerce, large-scale web platforms, agent infrastructure, and mentorship."
          >
            <MissionRail items={profileHighlights} />
          </SectionShell>
        </>
      ) : null}

      <SectionShell
        id="build"
        eyebrow="What I build"
        title="A selected portfolio of systems thinking."
        intro="The work is framed around transferable architecture patterns: traces, evals, supervision, memory, policy, and high-scale product engineering."
      >
        <SignalMatrix
          items={systems.map((system) => ({
            label: system.label ?? "system",
            value: system.title,
            detail: system.body,
            icon: system.icon,
            tone: system.title.includes("Apple") ? "ember" : "signal",
          }))}
        />
      </SectionShell>

      {showHomeBelowThesis ? (
        <>
          <SectionShell
            id="speaking"
            eyebrow="Speaking"
            title="Conference-ready talks for the agent infrastructure era."
            intro="These topics are designed for AI agent conferences, labs, startup summits, universities, and engineering leadership communities."
          >
            <MissionRail
              items={speakingTopics.map((topic, index) => ({
                label: `TALK-0${index + 1}`,
                title: topic.title,
                body: topic.body,
              }))}
            />
            <Link href="/speaking" className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100">
              View speaker profile <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionShell>

          <SectionShell
            id="writing"
            eyebrow="Thought leadership"
            title="Writing."
            intro="Older pieces are listed here. New field notes will be added as they are published."
          >
            <MissionRail
              items={writingPosts.map((post) => ({
                label: post.date,
                title: post.title,
                body: post.summary,
                href: post.href,
                external: true,
              }))}
            />
            <Link href="/vision#writing" className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100">
              Read the writing <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionShell>

          <SectionShell
            id="impact"
            eyebrow="Impact"
            title="A few things I have done."
            intro="Founder, author, speaker and engineer, in the order it happened."
            className="bg-black/20"
          >
            <SignalMatrix
              items={metrics.map((metric) => ({
                label: metric.label,
                value: metric.value,
                detail: "Public credibility signal",
                tone: metric.value === "Staff" ? "mint" : "signal",
              }))}
            />
          </SectionShell>
        </>
      ) : null}

      <CommandCTA
        label="SPEAKING, PEER REVIEW, COLLABORATION, MENTORING"
        title="Bring me into the room where reliable autonomy is being shaped."
        body="Invite me to speak, to review, or to work on something in the open. I also do free mentoring chats."
        href="/contact"
        action="Start a conversation"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {["Conference and podcast speaking", "Peer review and judging", "Collaboration on open projects", "Free mentoring (ADPList)"].map((item) => (
            <div key={item} className="hud-cell flex gap-3 border border-space-line/25 bg-black/20 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-space-mint" />
              <span className="text-sm leading-6 text-slate-200">{item}</span>
            </div>
          ))}
        </div>
      </CommandCTA>
    </div>
  );
}
