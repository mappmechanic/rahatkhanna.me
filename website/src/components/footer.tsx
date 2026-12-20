import Link from "next/link";

import { VideoLetterSignup } from "@/components/video-letter-signup";
import { showVideoLetter } from "@/content/pending";
import { footerLinks, publicSafetyNote } from "@/lib/site-data";

const linkClassName =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-space-line px-3 py-2 text-sm text-slate-200 transition hover:border-space-signal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none";

export function Footer() {
  return (
    <footer aria-label="Site" className="border-t border-space-line/20 bg-space-void pt-10 pb-[max(2.5rem,calc(2.5rem+env(safe-area-inset-bottom,0px)))] pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))] sm:pl-[max(1.5rem,env(safe-area-inset-left,0px))] sm:pr-[max(1.5rem,env(safe-area-inset-right,0px))] md:pl-[max(2.5rem,env(safe-area-inset-left,0px))] md:pr-[max(2.5rem,env(safe-area-inset-right,0px))]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal">Rahat Khanna</Link>
          <p className="mt-2 text-sm text-slate-300">Agentic UX, agent reliability, and evals.</p>
          <p className="mt-3 max-w-2xl text-xs leading-5 text-slate-300">{publicSafetyNote}</p>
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
                <span className="sr-only">opens in a new tab</span>
              </a>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
