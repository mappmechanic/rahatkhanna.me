import type { Metadata } from "next";

import { VideoLetterSignup } from "@/components/video-letter-signup";
import { linkedInProfileUrl, mentoringFallback } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Message me on LinkedIn about speaking, collaboration, or mentoring.",
  alternates: { canonical: "/contact" },
};

const contactLinks = [
  { label: "GitHub", href: "https://github.com/mappmechanic" },
  { label: "X", href: "https://x.com/mappmechanic" },
];

export default function ContactPage() {
  return (
    <div className="space-field min-h-screen">
      <section className="px-6 pb-24 pt-32 md:px-10 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold text-white md:text-6xl">Contact</h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            The best way to reach me is a message on LinkedIn.
          </p>
          <a
            href={linkedInProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Message me on LinkedIn
          </a>
          <p className="mt-4 text-sm text-slate-400">
            <a href={linkedInProfileUrl} target="_blank" rel="noopener noreferrer" className="text-space-signal">
              {mentoringFallback}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-space-line/30 px-3 py-2 text-sm text-slate-300 transition hover:border-space-signal hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <VideoLetterSignup />
          <p className="mt-10 text-sm text-slate-500">Views are my own.</p>
        </div>
      </section>
    </div>
  );
}
