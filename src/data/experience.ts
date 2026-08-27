import type { ExperienceItem, LeverageCase } from "@/types";

/**
 * EXPERIENCE TIMELINE
 * ───────────────────
 * Entries render most recent first. Real roles carry only the information
 * you provide — periods, stacks, and highlights are intentionally generic
 * and safe to edit. The third entry is a clearly-labeled demo placeholder.
 *
 * To add a role:
 * { organization, role, period, summary, highlights[], technologies[] }
 */
export const experience: ExperienceItem[] = [
  {
    organization: "Rigel Bytes",
    role: "AI Automation Engineer",
    period: "Ongoing",
    summary:
      "Engineered AI and automation solutions across client and internal software projects.",
    highlights: [
      "Developed LLM-based features and AI agent prototypes for software products",
      "Automated repetitive operational processes through scripted pipelines and workflow tooling",
      "Integrated AI services into existing applications via APIs and webhooks",
    ],
    technologies: ["Python", "AI APIs", "Automation Pipelines", "Integrations"],
  },
  {
    organization: "SEOClub Consulting",
    role: "AI & Automation Consultant",
    period: "Dates on request",
    summary:
      "Built AI-powered automations and integrations supporting the agency's SEO, content, and client-deliverable operations.",
    highlights: [
      "Designed AI-assisted workflows for content production, reporting, and research processes",
      "Built API integrations between internal tools and third-party platforms to remove manual handoffs",
      "Developed LLM-powered utilities for drafting, data extraction, and quality checks",
    ],
    technologies: ["Python", "LLM APIs", "Workflow Automation", "REST APIs"],
  },
];

/** Problems business owners recognize — rendered as Problem → System → Outcome rows. */
export const leverageCases: LeverageCase[] = [
  {
    problem: "Teams spend hours on repetitive manual processes every week",
    system: "Workflow agents that read, classify, and act on routine tasks automatically",
    outcome: "People focus on judgment work instead of copy-paste operations",
  },
  {
    problem: "Emails, documents, and requests pile up faster than they can be handled",
    system: "Document intelligence pipelines that extract, route, and draft responses",
    outcome: "Inboxes and queues get triaged in minutes, around the clock",
  },
  {
    problem: "Critical knowledge is scattered across drives, wikis, and inboxes",
    system: "RAG systems grounded in internal documents with cited answers",
    outcome: "Every team member gets expert-level answers instantly",
  },
  {
    problem: "Data is re-entered manually between disconnected tools",
    system: "AI-assisted integrations that sync, validate, and enrich records across systems",
    outcome: "Single source of truth with zero double entry",
  },
  {
    problem: "Approvals and handoffs stall because context lives in someone's inbox",
    system: "Orchestrated workflows that carry context and escalate when needed",
    outcome: "Processes move at software speed with clear accountability",
  },
  {
    problem: "Reports are rebuilt by hand every week from the same sources",
    system: "Scheduled pipelines that generate summaries and distribute them automatically",
    outcome: "Decision-makers receive fresh reports without anyone building them",
  },
];
