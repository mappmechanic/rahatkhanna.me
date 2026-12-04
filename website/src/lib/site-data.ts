import {
  BrainCircuit,
  LineChart,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const sitePrinciples = [
  "AI agents must be observable before they can be trusted.",
  "Evaluation is the executive dashboard for autonomous work.",
  "People can only trust agents they can supervise, verify, and direct.",
  "Young technologists need proof that reinvention is possible.",
];

export const metrics = [
  { value: "Founder + CTO", label: "fintech payments startup" },
  { value: "Author", label: "Getting Started with Ionic, Packt, 2016" },
  { value: "Speaker", label: "JS Remote Conf 2015, GDG DevFest Bangalore 2016. [PLACEHOLDER: confirm each event and year]" },
  { value: "Staff", label: "Software Engineer at Apple" },
  { value: "Mentor", label: "ADPList. [PLACEHOLDER: confirm his profile is active]" },
];

export const linkedInProfileUrl = "https://www.linkedin.com/in/rahatkh";

export const mentoringFallback = "Or message me on LinkedIn.";

export const thesisCards = [
  {
    title: "Agents",
    icon: BrainCircuit,
    body: "Designing harnesses, memory, context engineering, orchestration, and runtime supervision for long-horizon autonomous work.",
  },
  {
    title: "Agentic UX",
    icon: Sparkles,
    body: "Interfaces for directing, supervising, and correcting agents so people can see what the system did and why.",
  },
  {
    title: "Evals",
    icon: LineChart,
    body: "Task success, tool precision, and review loops that turn autonomous work into something a person can trust.",
  },
];

export const careerArc = [
  {
    era: "Founder roots",
    years: "2008 - 2012",
    title: "Founder and CTO",
    body: "Built websites and enterprise apps for clients, then became CTO of a fintech payments startup.",
  },
  {
    era: "Platform builder",
    years: "2012 - 2017",
    title: "Genpact, Flipkart",
    body: "Moved from mobile and digital transformation into high-scale commerce systems.",
  },
  {
    era: "Apple",
    years: "[PLACEHOLDER: start year]",
    title: "Apple",
    body: "Staff Software Engineer. Web experiences for Apple Music and the App Store, built with a team.",
  },
  {
    era: "Post-AI world",
    years: "2023 - now",
    title: "AI Agent Infrastructure",
    body: "Architecting evaluation, observability, guardrails, memory, and supervision patterns for production AI agents.",
  },
];

export const profileHighlights = [
  {
    years: "2008 - 2012",
    label: "FOUNDER ROOTS",
    title: "Built websites and enterprise apps for clients.",
    body: "The early chapter was hands-on founder work: selling, designing, shipping, and learning how real customers judge software.",
    meta: "entrepreneurship",
  },
  {
    years: "2011 - 2012",
    label: "FINTECH / CTO",
    title: "Was CTO of a fintech payments startup.",
    body: "Set the technology foundation for a multi-service fintech platform where reliability, throughput, and operator trust mattered every day.",
    meta: "CTO experience",
  },
  {
    years: "2012 - 2017",
    label: "ENTERPRISE + COMMERCE / GENPACT, FLIPKART",
    title: "Built mobile, healthcare, and ecommerce systems.",
    body: "Moved from enterprise transformation into Flipkart commerce, including operator workflows and customer-facing post-order experiences.",
    meta: "platform builder",
  },
  {
    years: "[PLACEHOLDER: start year]",
    label: "APPLE",
    title: "Built web experiences for Apple Music and the App Store, with a team.",
    body: "Public web experiences for Apple Music, Apple Music Classical, the 100 Best Albums site, and the App Store, built with a team.",
    meta: "Apple",
  },
  {
    years: "2023 - now",
    label: "AI INFRASTRUCTURE / NOW",
    title: "Focused on agent observability, evaluation, guardrails, and enterprise-ready autonomy.",
    body: "The current chapter connects everything before it: systems thinking, product taste, scale, and the reliability stack for AI agents.",
    meta: "post-AI world",
  },
  {
    years: "2023 - now",
    label: "MENTORSHIP / HUMAN IMPACT",
    title: "Mentor on ADPList. [PLACEHOLDER: confirm his profile is active]",
    body: "The public mission is not only technical credibility. It is helping younger technologists see a bigger path for themselves.",
    meta: "impact",
  },
];

export const systems = [
  {
    title: "Agent Observability & Evaluation",
    href: "/projects/agent-observability",
    label: "Flagship case study",
    body: "A practical walkthrough of how to make agents measurable: traces, task success, hallucination checks, tool precision, and human escalation.",
    icon: LineChart,
    tags: ["LLM-as-Judge", "Tracing", "Reliability", "Governance"],
  },
  {
    title: "Deep Agent Runtime Patterns",
    href: "/vision",
    label: "Architecture thesis",
    body: "Planner, executor, reviewer loops, durable memory, tool sandboxes, policy admission, and replayable execution graphs.",
    icon: ShieldCheck,
    tags: ["Memory", "Policy", "Context", "Multi-agent"],
  },
  {
    title: "Large-scale web platforms",
    href: "/projects",
    label: "Before agents",
    body: "The product-scale foundation behind the agent work: consumer media, commerce and platform systems.",
    icon: Sparkles,
    tags: ["React", "TypeScript", "Platform", "Scale"],
  },
];

export const writingPosts = [
  {
    title: "FreeCodeCamp article",
    date: "Feb 10, 2018",
    summary: "Published Feb 10, 2018. [URL PLACEHOLDER]",
  },
  {
    title: "Packt article",
    date: "Jun 12, 2016",
    summary: "Published Jun 12, 2016. [URL PLACEHOLDER]",
  },
];

export const speakingTopics = [
  {
    title: "Proving the agent did it.",
    body: "Check the end state, not the agent's reply.",
  },
  {
    title: "Understanding agent swarms and software factories.",
    body: "What you need to see when many agents work at once.",
  },
  {
    title: "From large-scale UX to agentic UX.",
    body: "Trust, approvals, undo and handoff when the user supervises instead of clicks.",
  },
  {
    title: "From incident to test case.",
    body: "Turn one agent failure into a regression suite.",
  },
  {
    title: "From India Founder to Staff Software Engineer.",
    body: "Builder and teacher story, for community and career venues only.",
  },
];

export const northStar = {
  heading: "Building toward one product that touches billions of people.",
  statement: "Soon build a new, novel product that touches billions of people's lives, within my lifetime.",
  why: "I started with a school website. Everything since has been a bigger version of the same question: what does it take for people to use something and trust it?",
  how: "Agentic UX, then the reliability and evals that make agents trustworthy, then products people can hand real work to.",
};

export const publicAppearances = [
  {
    title: "Podcast with SinghInUSA",
    href: "https://youtu.be/rhsBMnU0ArU?si=xMOOmQxL-smh4DtN",
    label: "PODCAST",
    body: "A public podcast conversation about Rahat's journey, career, and technology perspective.",
  },
  {
    title: "Podcast with Marco Polo",
    href: "https://www.youtube.com/watch?v=xvK7NpzfAsI&t=2163s&pp=ygUMcmFoYXQga2hhbm5h0gcJCQQLAYcqIYzv",
    label: "PODCAST",
    body: "A public long-form conversation shared as part of Rahat's broader career and technology story.",
  },
  {
    title: "JSFoo Conference Talk",
    href: "https://www.youtube.com/watch?v=71JdaRofCgA&pp=ygUMcmFoYXQga2hhbm5h",
    label: "CONFERENCE TALK / PUBLIC ARCHIVE",
    body: "An earlier public conference talk from Rahat's JavaScript and web-platform chapter.",
  },
  {
    title: "AngularJS Talk",
    href: "https://www.youtube.com/watch?v=A7SUlXxZ0nc&pp=ygUMcmFoYXQga2hhbm5h",
    label: "TECH TALK / PUBLIC ARCHIVE",
    body: "An earlier public technical talk from Rahat's AngularJS and frontend engineering chapter.",
  },
  {
    title: "Hybrid Mobile App Talk",
    href: "https://www.youtube.com/watch?v=A7SUlXxZ0nc&pp=ygUMcmFoYXQga2hhbm5h",
    label: "TECH TALK / PUBLIC ARCHIVE",
    body: "An earlier public technical talk from Rahat's hybrid mobile and cross-platform engineering chapter.",
  },
];

export const internalTalkNote =
  "Conference talks while working for Apple were internal and are not available to post publicly.";

export const designTokens = [
  { name: "Void", value: "#05070D", usage: "Primary background" },
  { name: "Signal Blue", value: "#29B6FF", usage: "AI systems, CTAs, telemetry" },
  { name: "Warm Amber", value: "#F6B84B", usage: "Pre-AI roots and human story" },
  { name: "Orbit Violet", value: "#9A7CFF", usage: "Accent between agent surfaces and trust states" },
  { name: "Mint", value: "#55D991", usage: "Trust, safety, verified states" },
  { name: "Panel", value: "#111826", usage: "Cards and command surfaces" },
];

export const motionStates = [
  "Static poster",
  "Generated start frame",
  "Generated end frame",
  "Scroll-scrubbed transition video",
  "Reduced-motion fallback",
  "Mobile static summary",
];

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Agentic UX", href: "/agentic-ux" },
  { label: "Projects", href: "/projects" },
  { label: "Speaking", href: "/speaking" },
  { label: "Mentoring", href: "/mentoring" },
  { label: "Recognition", href: "/recognition" },
  { label: "Vision", href: "/vision" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  { label: "Contact", href: "/contact" },
  { label: "LinkedIn", href: linkedInProfileUrl },
  { label: "GitHub", href: "https://github.com/mappmechanic" },
  { label: "X", href: "https://x.com/mappmechanic" },
];

export const publicSafetyNote =
  "Views are my own. Public project references are selected context; proprietary details remain private.";

export const visionSignals = [
  { title: "Trustworthy agents", icon: ShieldCheck },
  { title: "Agentic UX", icon: Sparkles },
  { title: "Evaluation", icon: LineChart },
  { title: "Human leverage", icon: Users },
  { title: "Frontier ambition", icon: Rocket },
];
