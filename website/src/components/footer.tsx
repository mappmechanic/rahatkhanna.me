import Link from "next/link";

import { VideoLetterSignup } from "@/components/video-letter-signup";
import { showVideoLetter } from "@/content/pending";
import { linkedInProfileUrl } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070d] px-5 py-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold text-white">
            Rahat Khanna
          </Link>
          <p className="mt-2 text-sm text-slate-400">Human-supervised AI agents.</p>
          {showVideoLetter ? <VideoLetterSignup variant="compact" /> : null}
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-300">
          <Link href="/about" className="hover:text-white">
            About
          </Link>
          <Link href="/vision" className="hover:text-white">
            Vision
          </Link>
          <Link href="/mentoring" className="hover:text-white">
            Mentoring
          </Link>
          <Link href="/contact" className="hover:text-white">
            Contact
          </Link>
          <a href={linkedInProfileUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            LinkedIn
          </a>
          <a href="https://www.youtube.com/@rahat-khanna" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            YouTube
          </a>
          <a href="https://x.com/mappmechanic" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
