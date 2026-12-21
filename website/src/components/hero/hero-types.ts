export type DomainId = "space" | "robotics" | "healthcare";
export type SupervisionState = "hold" | "approve";

export const DOMAINS: DomainId[] = ["space", "robotics", "healthcare"];

export const DOMAIN_LABEL: Record<DomainId, string> = {
  space: "Space",
  robotics: "Robotics",
  healthcare: "Healthcare",
};
