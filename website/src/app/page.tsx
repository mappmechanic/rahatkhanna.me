import { CommandCTA } from "@/components/brand/mission-page";
import { HomeHero } from "@/components/redesign/home-hero";
import { HybridHubPage } from "@/components/redesign/hybrid-hub-page";
import { adpListProfileUrl, confirmedHeadshotSrc } from "@/content/pending";
import { descriptions, homeTitle, pageMeta, siteUrl } from "@/lib/seo";

export const metadata = pageMeta({
  title: homeTitle,
  description: descriptions.home,
  path: "/",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rahat Khanna",
  url: siteUrl,
  jobTitle: "Staff Software Engineer",
  ...(confirmedHeadshotSrc ? { image: `${siteUrl}${confirmedHeadshotSrc}` } : {}),
  worksFor: {
    "@type": "Organization",
    name: "Apple",
  },
  sameAs: [
    "https://www.linkedin.com/in/rahatkh",
    "https://github.com/mappmechanic",
    adpListProfileUrl,
    "https://x.com/mappmechanic",
    "https://www.youtube.com/@rahat-khanna",
  ],
  knowsAbout: ["Agentic UX", "AI Agent Evaluation", "Agent Observability"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="space-field">
        <HomeHero />
        <HybridHubPage />
        <CommandCTA
          label="CONTACT"
          title="The best way to reach me is LinkedIn."
          body="I read every message."
          href="/contact"
          action="Start a conversation"
        />
      </div>
    </>
  );
}
