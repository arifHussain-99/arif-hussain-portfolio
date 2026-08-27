import type { Service } from "@/types";

export const services: Service[] = [
  {
    title: "AI Agent Development",
    description:
      "Design and build AI agents that reason over your domain, use tools safely, and complete multi-step work without constant supervision.",
    deliverables: [
      "Agent architecture & state design",
      "Tool + API integrations",
      "Guardrails & escalation paths",
    ],
  },
  {
    title: "AI Workflow Automation",
    description:
      "Embed AI reasoning into the workflow tools your team already uses — automating repetitive business processes end-to-end.",
    deliverables: [
      "Process mapping & automation audit",
      "n8n / Make.com / Zapier implementation",
      "Human-in-the-loop checkpoints",
    ],
  },
  {
    title: "RAG & Knowledge Systems",
    description:
      "Turn scattered internal knowledge into systems that answer accurately — grounded in your documents, wikis, and data.",
    deliverables: [
      "Ingestion & chunking pipeline",
      "Vector search infrastructure",
      "Answer grounding & citations",
    ],
  },
  {
    title: "AI API & Backend Development",
    description:
      "Scalable Python backends that power AI products — built for reliability, streaming responses, and measurable quality.",
    deliverables: [
      "FastAPI service architecture",
      "LLM provider & API integrations",
      "Logging, tracing & evaluation",
    ],
  },
  {
    title: "Business Process Automation",
    description:
      "Connect your existing software, databases, and AI models into one intelligent system — so data flows between apps without manual copy-paste work.",
    deliverables: [
      "AI-to-tool integrations",
      "Data sync & enrichment pipelines",
      "Monitoring & failure alerts",
    ],
  },
  {
    title: "AI Integration Consulting",
    description:
      "Practical guidance on where AI creates real leverage in your operations — architecture reviews, feasibility, and roadmaps.",
    deliverables: [
      "Opportunity assessment",
      "System design review",
      "Build-vs-buy recommendations",
    ],
  },
];
