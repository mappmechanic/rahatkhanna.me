import { SectionShell } from "@/components/brand/primitives";
import { adpListProfileUrl, mentorText } from "@/content/pending";
import { descriptions, pageMeta } from "@/lib/seo";
import { linkedInProfileUrl, mentoringFallback } from "@/lib/site-data";

export const metadata = pageMeta({
  title: "Mentoring",
  description: descriptions.mentoring,
  path: "/mentoring",
});

const topics = [
  "Moving from web or mobile engineering into agent evals",
  "Turning a messy agent failure into a test case",
  "Teaching what you are learning, in public",
];

export default function MentoringPage() {
  return (
    <div className="space-field min-h-screen">
      <SectionShell
        eyebrow="Free"
        title="Mentoring"
        titleAs="h1"
        className="pt-32 md:pt-36"
        intro="I mentor engineers moving into agents and evals, early-career technologists, and founders thinking about reliability. A session is 30 minutes. We start from your question and finish with a next step you can take this week."
      >
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
          <div className="space-y-4">
            {topics.map((topic) => (
              <div key={topic} className="trajectory-band border border-space-line/30 bg-black/25 px-5 py-5 sm:px-6">
                <h2 className="text-lg font-semibold leading-7 text-white sm:text-xl">{topic}</h2>
              </div>
            ))}
          </div>
          <div className="trajectory-band border border-space-line/30 bg-black/25 px-5 py-6 sm:px-6">
            <p className="text-base leading-7 text-white">{mentorText}</p>
            <a
              href={adpListProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-space-signal px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-sky-300 sm:w-auto"
            >
              Book a free chat on ADPList
            </a>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              <a href={linkedInProfileUrl} target="_blank" rel="noopener noreferrer" className="text-space-signal">
                {mentoringFallback}
              </a>
            </p>
          </div>
        </div>
        <p className="mt-10 text-sm text-slate-500">Views are my own.</p>
      </SectionShell>
    </div>
  );
}
