import type { Metadata } from "next";

import { Placeholder, SectionShell } from "@/components/brand/primitives";

export const metadata: Metadata = {
  title: "Agentic UX",
  description:
    "I design the experience of delegating to, supervising, and verifying software that acts: what you see, when it asks, how you undo, and what proves it.",
  alternates: { canonical: "/agentic-ux" },
};

const pillars = [
  "Show the work",
  "Ask at the right moment",
  "Verify the end state, not the reply",
  "Reliability is a UX property",
];

export default function AgenticUxPage() {
  return (
    <div className="space-field min-h-screen">
      <SectionShell
        title="Agentic UX"
        titleAs="h1"
        className="pt-32 md:pt-36"
        intro="Designing the experience of delegating to, supervising, and verifying software that acts. The questions: what does the user see while the agent works, when does it ask, how do you undo, what proves it did what it said, and how does trust get calibrated over time."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div key={pillar} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <h2 className="text-2xl font-semibold text-white">{pillar}</h2>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell title="From large-scale UX to agentic UX" className="bg-black/20">
        <p className="max-w-3xl text-base leading-8">
          <Placeholder>
            400 words in his voice. Needs a 10-minute voice note from Rahat: what stayed (taste, scale, craft) and what
            changed (the user supervises instead of clicking). I will not write his reasons for him.
          </Placeholder>
        </p>
      </SectionShell>
    </div>
  );
}
