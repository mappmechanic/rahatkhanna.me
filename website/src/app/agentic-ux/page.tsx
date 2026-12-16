import { SectionShell } from "@/components/brand/primitives";
import { bridgeStoryText, showBridgeStory } from "@/content/pending";
import { descriptions, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Agentic UX",
  description: descriptions.agenticUx,
  path: "/agentic-ux",
});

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
        eyebrow="Draft definition"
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

      {showBridgeStory && bridgeStoryText ? (
        <SectionShell title="From large-scale UX to agentic UX" className="bg-black/20">
          <p className="max-w-3xl text-base leading-8 text-slate-300">{bridgeStoryText}</p>
        </SectionShell>
      ) : null}
    </div>
  );
}
