import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Map the real process — inputs, edge cases, tools, and people involved. Identify where AI genuinely helps and where it does not.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Design the system: agent structure, retrieval strategy, integrations, failure handling, and human checkpoints.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop agents, APIs, workflows, and data pipelines in small verifiable increments.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Validate reliability against real cases — evaluation sets, adversarial inputs, and end-to-end behavior checks.",
  },
  {
    number: "05",
    title: "Deploy",
    description:
      "Ship into the live workflow with monitoring, alerting, and rollback paths configured from day one.",
  },
  {
    number: "06",
    title: "Improve",
    description:
      "Track quality over time, tune prompts and retrieval, and expand automation coverage as confidence grows.",
  },
];
