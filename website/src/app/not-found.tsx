import type { Metadata } from "next";
import Link from "next/link";

import { homeTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
};

export default function NotFound() {
  return (
    <div className="space-field">
      <section className="px-4 pb-16 pt-16 sm:px-6 md:px-10 md:pb-20 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold text-white md:text-6xl">Rahat Khanna</h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            I design how humans direct, supervise, and verify AI agents.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              Rahat Khanna
            </Link>
            <Link
              href="/#ledger"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-space-line px-5 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              Living proof ledger
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
