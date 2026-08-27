import type { Capability } from "@/types";

/** "What I Build" cards — edit freely; the grid reflows automatically. */
export const capabilities: Capability[] = [
  {
    icon: "bot",
    title: "AI Agents",
    description:
      "Autonomous systems capable of reasoning, using tools, calling APIs, and executing reliable multi-step workflows.",
    tags: ["LangGraph", "Tool Use", "State Machines"],
  },
  {
    icon: "brain",
    title: "RAG Systems",
    description:
      "Knowledge-grounded AI that retrieves the right context before generating — built on vector search and clean ingestion pipelines.",
    tags: ["Vector DBs", "Embeddings", "Retrieval"],
  },
  {
    icon: "workflow",
    title: "Intelligent Automation",
    description:
      "AI-powered workflows that embed models directly into the processes you already run — connecting apps, APIs, data, and human approval steps into one dependable system.",
    tags: ["n8n", "Make.com", "Zapier", "Webhooks"],
  },
  {
    icon: "server",
    title: "AI Backend Systems",
    description:
      "Production-oriented APIs and backend infrastructure for AI applications — LLM provider integrations, streaming, evaluation, and observability from day one.",
    tags: ["Python", "FastAPI", "REST"],
  },
  {
    icon: "building",
    title: "Enterprise AI Workflows",
    description:
      "Structured document, procurement, support, and approval workflows where AI assists decisions under clear guardrails.",
    tags: ["Approvals", "Documents", "Ops"],
  },
  {
    icon: "plug",
    title: "AI Integrations",
    description:
      "Connecting LLMs and AI agents with the CRMs, ERPs, databases, and messaging platforms your team already uses — so intelligence reaches everyday workflows.",
    tags: ["APIs", "CRMs", "Webhooks"],
  },
];
