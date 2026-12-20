import type { Metadata } from "next";

export const siteUrl = "https://rahatkhanna.me";

export const ogImagePath = "/og.png";

export const ogImage = {
  url: ogImagePath,
  width: 1200,
  height: 630,
  alt: "Rahat Khanna. Agent reliability, evals, and the UX of trust. Agentic UX Builder.",
} as const;

const pageImages: Record<string, { url: string; alt: string }> = {
  "/": {
    url: "/og/home.png",
    alt: "Rahat Khanna. I design how humans direct, supervise, and verify AI agents.",
  },
  "/about": {
    url: "/og/about.png",
    alt: "Rahat Khanna. I have built things for the web since I was a teenager.",
  },
  "/agentic-ux": {
    url: "/og/agentic-ux.png",
    alt: "Rahat Khanna. Agentic UX. Direct, check, and trust agents.",
  },
  "/north-star": {
    url: "/og/north-star.png",
    alt: "Rahat Khanna. North Star. One product people can trust.",
  },
  "/speaking": {
    url: "/og/speaking.png",
    alt: "Rahat Khanna. Speaking. Agentic UX and agent reliability.",
  },
  "/recognition": {
    url: "/og/recognition.png",
    alt: "Rahat Khanna. Recognition. Talks, the book, and mentoring.",
  },
  "/mentoring": {
    url: "/og/mentoring.png",
    alt: "Rahat Khanna. Mentoring. Free mentoring for engineers.",
  },
  "/contact": {
    url: "/og/contact.png",
    alt: "Rahat Khanna. Contact. Reach me on LinkedIn.",
  },
  "/vision": {
    url: "/og/vision.png",
    alt: "Rahat Khanna. Agentic UX, and a reliability stack people can inspect.",
  },
};

export const descriptions = {
  home: "Former founder/CTO, Staff Software Engineer at Apple. Building the trust layer for agentic UX—from software workflows today to robotics, healthcare, and space.",
  about:
    "I have built for the web since I was a teenager. I am a Staff Software Engineer at Apple, and I work on what a person needs to see when an agent acts.",
  agenticUx:
    "I design the experience of delegating to, supervising, and verifying software that acts: what you see, when it asks, how you undo, and what proves it.",
  contact: "I read messages on LinkedIn about speaking, collaboration, and mentoring.",
  mentoring:
    "I mentor engineers moving into agents and evals, early-career technologists, and founders thinking about reliability. We start from your question.",
  northStar:
    "I am building toward one product people can trust. Agentic UX, then the reliability and evals that make agents worth handing work to.",
  projects: "I show selected public work: agent reliability, large-scale web platforms, commerce, and fintech.",
  agentObservability:
    "I explain how I make agents inspectable, with traces, evaluation, supervision, and guardrails.",
  recognition: "I list the talks, the book, the articles, and the mentoring I have already delivered in public.",
  speaking:
    "I speak on agentic UX and agent reliability. Talks come with a working demo. Invite me to speak at your event.",
  vision: "I write about agentic UX, agent reliability, and the interfaces people use to trust agents.",
  designSystem: "I keep this design-system review private. It is not part of the public site.",
  landingPrototype: "I keep this motion prototype private. It is not part of the public site.",
} as const;

export const homeTitle = "Rahat Khanna — Human-Supervised AI Agents & Agentic UX";

const privateRobots: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};

export function pageMeta({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const canonical = `${siteUrl}${path === "/" ? "" : path}`;
  const fullTitle = path === "/" ? title : `${title} | Rahat Khanna`;
  const image = pageImages[path] ?? { url: ogImagePath, alt: ogImage.alt };
  const shareImage = { url: image.url, width: 1200, height: 630, alt: image.alt };

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: "Rahat Khanna",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    ...(noindex ? { robots: privateRobots } : {}),
  };
}
