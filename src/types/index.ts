export type ProjectStatus =
  | "Concept"
  | "In Development"
  | "Private Deployment"
  | "Live";

export type ArchNodeKind = "io" | "core" | "agent" | "tool" | "data" | "guard" | "action";

export type ArchNode = {
  label: string;
  kind?: ArchNodeKind;
  note?: string;
  children?: ArchNode[];
};

export type Challenge = {
  challenge: string;
  resolution: string;
};

/** Work tracks used for filtering on the /projects page. */
export type ProjectGroup = "projects" | "workflows";

export type Project = {
  title: string;
  slug: string;
  shortDescription: string;
  category: string;
  /** Which work track this belongs to — drives the /projects filter tabs. */
  group?: ProjectGroup;
  featured?: boolean;
  status: ProjectStatus;
  technologies: string[];
  problem?: string;
  solution?: string;
  architecture?: ArchNode;
  workflow?: { step: string; detail: string }[];
  aiComponents?: { label: string; detail: string }[];
  automationComponents?: { label: string; detail: string }[];
  challenges?: Challenge[];
  outcomes?: string[];
  lessons?: string[];
  githubUrl?: string;
  liveUrl?: string;
  workflowFile?: string;
  image?: string;
};

export type Capability = {
  icon: "bot" | "brain" | "workflow" | "server" | "building" | "plug";
  title: string;
  description: string;
  tags: string[];
};

export type Service = {
  title: string;
  description: string;
  deliverables: string[];
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type ExperienceItem = {
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  /** Marks a clearly-labeled demo/sample entry — not real employment. */
  demo?: boolean;
};

export type LeverageCase = {
  problem: string;
  system: string;
  outcome: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Short engagement tag, e.g. "Workflow Automation · CRM & Pipelines". */
  context: string;
};

export type SocialLink = {
  label: string;
  href: string;
  /** Optional short line shown under the label in the contact section. */
  display?: string;
};
