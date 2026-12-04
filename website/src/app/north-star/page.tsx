import type { Metadata } from "next";
import Link from "next/link";

import { NorthStarCopy } from "@/components/brand/north-star-copy";

export const metadata: Metadata = {
  title: "North Star",
  description:
    "I am building toward one product that touches billions of people. Agentic UX, then the reliability and evals that make agents trustworthy.",
  alternates: { canonical: "/north-star" },
};

export default function NorthStarPage() {
  return (
    <div className="space-field min-h-screen">
      <section className="px-6 pb-24 pt-32 md:px-10 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <NorthStarCopy headingAs="h1" />
          <Link href="/vision" className="mt-8 inline-flex text-sm font-semibold text-space-signal">
            Back to vision
          </Link>
        </div>
      </section>
    </div>
  );
}
