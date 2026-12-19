export type HubDomain = "agentic" | "robotics" | "health" | "space";
export type HubFilter = "all" | HubDomain;
export type HubGate = "waiting" | "approved" | "held";
export type AutonomyLevel = "l0" | "l1" | "l2" | "l3";
export type LedgerView = "executive" | "failure";

export type ProvenanceDiff = {
  was: string;
  now: string;
  why: string;
  source: string;
};

export type HubHero = {
  label: string;
  pill: string;
  question: string;
  sees: string;
  stops: string;
  proves: string;
  scenario: string;
  waiting: string;
  approved: string;
  held: string;
  approveLabel: string;
  approvedBadge: string;
  provenance: ProvenanceDiff;
};

export const HUB_DOMAINS: { id: HubDomain; label: string }[] = [
  { id: "agentic", label: "Agentic UX" },
  { id: "robotics", label: "Robotics" },
  { id: "health", label: "Healthcare" },
  { id: "space", label: "Space Exploration" },
];

export const HUB_FILTERS: { id: HubFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "agentic", label: "Agentic UX" },
  { id: "robotics", label: "Robotics" },
  { id: "health", label: "Healthcare" },
  { id: "space", label: "Space Exploration" },
];

export const HUB_HERO: Record<HubDomain, HubHero> = {
  agentic: {
    label: "Agentic UX",
    pill: "Core thesis",
    question: "What does a person need in order to supervise an agent and still trust the result?",
    sees: "The work while the agent runs, not only the final reply.",
    stops: "At the moment a person should decide, before an irreversible step.",
    proves: "The end state, checked, not the agent's claim that it finished.",
    scenario:
      "The agent proposes merging a dependency change after unit tests pass, while skipping the end-state eval.",
    waiting: "Waiting. The merge stays closed until a person inspects the missing end-state check.",
    approved:
      "Override logged. A person accepted the exception and took ownership; the missing check stays recorded in provenance.",
    held: "Held. The merge does not proceed. The missing end-state eval stays recorded in provenance.",
    approveLabel: "Approve override",
    approvedBadge: "Override logged",
    provenance: {
      was: "Unit tests passed, so the agent treats the change as ready to merge.",
      now: "The change stays unmerged until the end state is checked, not only the unit-test reply.",
      why: "Unit tests can pass while the end state the person cares about was never evaluated.",
      source: "Public Agentic UX thesis: verify the end state, not the reply.",
    },
  },
  robotics: {
    label: "Robotics",
    pill: "Direction",
    question: "When an agent's decision moves hardware, where does a person stay in the loop?",
    sees: "The planned motion or part, and the hardware limits the agent says it respects.",
    stops: "Before any motion outside tested limits, the agent waits for a person to approve.",
    proves: "The physical part or motion, inspected, compared with what was planned.",
    scenario:
      "The agent generated a bracket STL whose walls sit thinner than the tested print tolerance.",
    waiting: "Waiting. Slicing and actuation stay closed until a person reviews the planned part.",
    approved:
      "Override logged. A person accepted the exception and took ownership; the thin wall stays recorded in provenance.",
    held: "Held before slicing. The part does not reach the printer until a person reviews the wall thickness against the tested print tolerance.",
    approveLabel: "Approve override",
    approvedBadge: "Override logged",
    provenance: {
      was: "The model produced an STL, so the next step is to slice and print.",
      now: "Hold before slicing. Compare the planned walls with the tested print tolerance, then inspect the physical part.",
      why: "A thin wall can survive on screen and still fail on the printer. The check belongs before actuation.",
      source: "LAB-01 vibe-manufacturing note: print real parts and learn where the loop breaks first.",
    },
  },
  health: {
    label: "Healthcare",
    pill: "Direction",
    question: "When an agent's suggestion can affect a person's care, who signs off?",
    sees: "The evidence behind a suggestion, its sources, and what the agent is unsure about.",
    stops: "At every care-affecting step, the agent waits for a clinician to approve, change, or reject it.",
    proves: "Traceable evidence plus the clinician's recorded decision.",
    scenario: "The agent drafted a medication-interaction flag and marked the dosage as uncertain.",
    waiting: "Waiting. The flag stays with a clinician. The agent does not decide care.",
    approved:
      "Clinician sign-off recorded. Sources, dosage uncertainty, and the clinician's decision stay attached to the flag.",
    held: "Held. Routed to clinician sign-off with sources and uncertainty. The agent does not decide care.",
    approveLabel: "Clinician sign-off",
    approvedBadge: "Clinician sign-off",
    provenance: {
      was: "The agent issued a confident interaction flag and treated it as a care decision.",
      now: "The flag waits for a clinician, with sources and the uncertain dosage shown.",
      why: "A care-affecting suggestion needs a clinician who can see what the agent used and what it is unsure about.",
      source: "Public thesis: a person should be able to see what an agent did, and stop it.",
    },
  },
  space: {
    label: "Space Exploration",
    pill: "Direction",
    question: "When the round trip takes too long for a person to answer in time, what may the agent do alone?",
    sees: "The plan the agent intends to carry out, and the bounds a person set before contact was lost.",
    stops: "Outside those bounds, it holds in a safe state and waits for a person, however long the reply takes.",
    proves: "A recorded end state, checked against the bounds, reviewable once contact returns.",
    scenario:
      "During a communication blackout, the rover agent reached an unmapped slope outside the pre-agreed tilt bounds.",
    waiting: "Waiting. Outside the tilt bounds, the rover holds safe until a person can answer.",
    approved:
      "Override logged once contact returns. Ground control accepted the exception and took ownership; the out-of-bounds action stays recorded in provenance.",
    held: "Held in a safe state. Trajectory logged. Waiting for the ground link.",
    approveLabel: "Approve override",
    approvedBadge: "Override logged",
    provenance: {
      was: "The agent continued across the unmapped slope because no person was on the link to stop it.",
      now: "Hold safe, log the trajectory, and wait for the ground link. The tilt bounds travel with the action.",
      why: "A reply can arrive too late. Bounds agreed before contact is lost are what keep the agent inside a reviewable envelope.",
      source: "Public Agentic UX questions, applied to high-latency operations.",
    },
  },
};

export type LevelSpec = {
  id: AutonomyLevel;
  shortLabel: string;
  label: string;
  name: string;
  thesis: string;
  scope: string;
  failure: string;
  boundary: string;
  artifact: string;
};

export const LEVEL_ORDER: AutonomyLevel[] = ["l0", "l1", "l2", "l3"];

export const LEVELS: Record<AutonomyLevel, LevelSpec> = {
  l0: {
    id: "l0",
    shortLabel: "L0",
    label: "L0",
    name: "Human-Led",
    thesis: "A person does the work. Trust comes from what that person can see, change, and undo.",
    scope: "People author, review, and ship every step; interfaces make state visible and reversible.",
    failure: "The person cannot tell what changed, or cannot reverse it.",
    boundary: "Nothing is delegated to an autonomous loop.",
    artifact:
      "Public web experiences for music.apple.com, classical.music.apple.com, and apps.apple.com, built with a team.",
  },
  l1: {
    id: "l1",
    shortLabel: "L1",
    label: "L1",
    name: "Copilot",
    thesis: "An agent drafts. A person decides before the draft becomes an action.",
    scope: "The agent may draft. A person owns every external or irreversible step.",
    failure: "The person is asked to approve a reply instead of the end state, or the agent asks too late.",
    boundary: "The agent stops before an external or irreversible step and waits for a person.",
    artifact:
      "The public Agentic UX questions: what the person sees while an agent works, when it stops to ask, and what proves it did the job.",
  },
  l2: {
    id: "l2",
    shortLabel: "L2",
    label: "L2",
    name: "Supervised Swarm",
    thesis: "Several agents work at once. A person supervises the exceptions, and every change stays attributable.",
    scope: "Agents may proceed inside agreed limits. A person owns the exceptions and the record of who changed what.",
    failure: "Work finishes, and nobody can say which agent changed what, or why.",
    boundary: "Agents proceed inside agreed limits and escalate when a claim cannot be proven.",
    artifact: "RFC-01 Agent Change Provenance Standard: a proposed record of who changed what, and why.",
  },
  l3: {
    id: "l3",
    shortLabel: "L3",
    label: "L3",
    name: "Physical-Digital Loop",
    thesis: "The loop leaves the screen. An agent designs a part, a printer makes it, and the first disagreement is written down.",
    scope: "The agent may design and prepare a physical result. A person inspects that result before the loop is trusted again.",
    failure: "The digital check passes and the printed part still fails, in a place the agent never saw.",
    boundary: "A person inspects the physical part before the loop is trusted for the next one.",
    artifact:
      "LAB-01 desk robot pen holder, designed with an agent and headed to a Bambu Lab printer.",
  },
};

export const TRACK_RECORD = [
  { label: "music.apple.com", href: "https://music.apple.com" },
  { label: "classical.music.apple.com", href: "https://classical.music.apple.com" },
  { label: "apps.apple.com", href: "https://apps.apple.com" },
] as const;

export const HUB_LEVEL_DOMAIN: Record<AutonomyLevel, Record<HubDomain, string>> = {
  l0: {
    agentic: "A person does the work. Trust comes from what that person can see, change, and undo.",
    robotics: "The operator commands the machine directly. Nothing is actuated by an agent.",
    health: "The clinician does the work and holds every decision. No agent acts.",
    space: "Ground operators issue each command. The vehicle does not decide.",
  },
  l1: {
    agentic: "An agent drafts. A person decides before the draft becomes an action.",
    robotics: "An agent proposes a motion or a part. A person approves before the machine moves or the print starts.",
    health: "An agent may prepare and summarize. A clinician signs off before anything that affects care.",
    space: "An agent proposes a plan. Operators review it while contact is available.",
  },
  l2: {
    agentic: "Several agents work at once. A person supervises the exceptions, and every change stays attributable.",
    robotics: "Agents coordinate planning and inspection. A person supervises exceptions before any physical actuation.",
    health: "Several agents may prepare records and checks. A clinician owns the sign-off, and each contribution stays attributable.",
    space: "Agents coordinate work between contacts. Each action stays inside bounds agreed in advance, and anything outside them waits.",
  },
  l3: {
    agentic: "The loop leaves the screen and reaches physical output. A person inspects the result before the loop is trusted again.",
    robotics: "Physical-digital actuation across 3D-printed and embodied hardware. The printed or moved result is the check.",
    health: "The loop touches a person, so clinical sign-off stays required before any care-affecting action.",
    space: "High-latency autonomous operations. The bounds and the proof travel with the action, because a reply can arrive too late.",
  },
};

export const DOMAIN_LABEL: Record<HubDomain, string> = {
  agentic: "Agentic UX",
  robotics: "Robotics",
  health: "Healthcare",
  space: "Space Exploration",
};
