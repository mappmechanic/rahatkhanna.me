import { CommandCTA } from "@/components/brand/mission-page";
import { JsonLd } from "@/components/json-ld";
import { HomeHero } from "@/components/redesign/home-hero";
import { HybridHubPage } from "@/components/redesign/hybrid-hub-page";
import { confirmedHeadshotSrc } from "@/content/pending";
import { descriptions, homeTitle, pageMeta, siteUrl } from "@/lib/seo";

export const metadata = pageMeta({
  title: homeTitle,
  description: descriptions.home,
  path: "/",
});

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Rahat Khanna",
      url: siteUrl,
      jobTitle: "Staff Software Engineer at Apple",
      description: descriptions.home,
      ...(confirmedHeadshotSrc ? { image: `${siteUrl}${confirmedHeadshotSrc}` } : {}),
      sameAs: [
        "https://www.linkedin.com/in/rahatkh",
        "https://github.com/mappmechanic",
        "https://x.com/mappmechanic",
        "https://www.youtube.com/@rahat-khanna",
      ],
    },
    {
      "@type": "WebSite",
      name: "Rahat Khanna",
      url: siteUrl,
      description: descriptions.home,
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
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
