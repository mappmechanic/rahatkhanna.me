import { showVideoLetter } from "@/content/pending";
import { descriptions, pageMeta } from "@/lib/seo";
import { linkedInProfileUrl } from "@/lib/site-data";
import { VideoLetterSignup } from "@/components/video-letter-signup";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: descriptions.contact,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="space-field min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Contact | Rahat Khanna",
          url: `${siteUrl}/contact`,
          description: descriptions.contact,
        }}
      />
      <section className="px-6 pb-24 pt-16 md:px-10 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold text-white md:text-6xl">Contact</h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            <a
              href={linkedInProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-space-signal/70 underline-offset-4 hover:text-space-signal"
            >
              The best way to reach me is LinkedIn. I read every message.
            </a>
          </p>
          {showVideoLetter ? <VideoLetterSignup /> : null}
          <p className="mt-10 text-sm text-slate-500">Views are my own.</p>
        </div>
      </section>
    </div>
  );
}
