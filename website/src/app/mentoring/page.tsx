import type { Metadata } from "next";

import { Placeholder, SectionShell } from "@/components/brand/primitives";
import { linkedInProfileUrl, mentoringFallback } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Mentoring",
  description:
    "I mentor engineers moving into agents and evals, early-career technologists, and founders thinking about reliability. We start from your question.",
  alternates: { canonical: "/mentoring" },
};

const topics = [
  "Moving from web or mobile engineering into agent evals",
  "Turning a messy agent failure into a test case",
  "Teaching what you are learning, in public",
];

export default function MentoringPage() {
  return (
    <div className="space-field min-h-screen">
      <SectionShell
        title="Mentoring"
        titleAs="h1"
        className="pt-32 md:pt-36"
        intro="I mentor engineers moving into agents and evals, early-career technologists, and founders thinking about reliability. A session is 30 minutes. We start from your question and finish with a next step you can take this week."
      >
        <div className="space-y-4">
          {topics.map((topic) => (
            <div key={topic} className="trajectory-band border border-space-line/30 bg-black/25 px-6 py-5">
              <h2 className="text-xl font-semibold text-white">{topic}</h2>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <span className="inline-flex items-center justify-center rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950">
            Book a free chat on ADPList
          </span>
          <p className="mt-3 text-sm">
            <Placeholder>ADPList profile URL</Placeholder>
          </p>
          <p className="mt-4 text-sm text-slate-400">
            <a href={linkedInProfileUrl} target="_blank" rel="noopener noreferrer" className="text-space-signal">
              {mentoringFallback}
            </a>
          </p>
        </div>
        <p className="mt-10 text-sm text-slate-500">Views are my own.</p>
      </SectionShell>
    </div>
  );
}
