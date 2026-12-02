import { ExecutiveLandingPage } from "@/components/landing/executive-landing-page";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rahat Khanna",
  url: "https://rahatkhanna.me",
  jobTitle: "Staff Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Apple",
  },
  sameAs: [
    "https://www.linkedin.com/in/rahatkh",
    "https://github.com/mappmechanic",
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
      <ExecutiveLandingPage />
    </>
  );
}
