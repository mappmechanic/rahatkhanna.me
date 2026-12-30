"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { VideoLetterSignup } from "@/components/video-letter-signup";
import { showVideoLetter } from "@/content/pending";
import { footerLinks, publicSafetyNote } from "@/lib/site-data";

const linkClassName = "rounded-md border border-space-line/30 px-3 py-2 text-sm text-slate-300 transition hover:border-space-signal hover:text-white";

export function Footer() {
  const pathname = usePathname() ?? "";
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="border-t border-space-line/20 bg-space-void px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold text-white">Rahat Khanna</Link>
          <p className="mt-2 text-sm text-slate-400">Agentic UX, agent reliability, and evals.</p>
          <p className="mt-3 max-w-2xl text-xs leading-5 text-slate-400">{publicSafetyNote}</p>
          {showVideoLetter ? <VideoLetterSignup variant="compact" /> : null}
        </div>
        <div className="flex flex-wrap gap-3">
          {footerLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link key={link.href} href={link.href} className={linkClassName}>
                {link.label}
              </Link>
            ) : (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                {link.label}
              </a>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
