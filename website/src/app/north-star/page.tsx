import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Where the stack goes",
  description: "I keep a short note on where inspectable autonomy could go after agents.",
  alternates: { canonical: "/north-star" },
};

export default function NorthStarPage() {
  return (
    <div className="space-field min-h-screen">
      <section className="px-6 pb-24 pt-32 md:px-10 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <p className="font-mission mb-4 text-sm text-space-signal">Direction</p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">Where the stack goes</h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Agents are the work in front of me: the interfaces and evals that let people supervise, verify, and trust autonomous software.
          </p>
          <h2 className="mt-12 text-2xl font-semibold text-white">Humanoids and space</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Agents, humanoids and space share one requirement: you can only trust autonomy you can inspect. Humanoids add a physical world. Space adds delayed feedback. Both need the same habit: a record of what happened, a way to check it, and a person who can intervene. This is a direction, not a shipped product.
          </p>
          <Link href="/vision" className="mt-8 inline-flex text-sm font-semibold text-space-signal">
            Back to vision
          </Link>
        </div>
      </section>
    </div>
  );
}
