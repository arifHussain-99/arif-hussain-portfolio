import type { SocialLink } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SITE IDENTITY — single source of truth for the whole website.
 * Replace the placeholder values below with real information.
 * Every section (hero, contact, footer, SEO) reads from this file.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const site = {
  // TODO: replace with your real name / brand
  name: "Arif Hussain",
  initials: "AH",
  role: "AI & Automation Engineer",
  tagline: "Engineering intelligent systems for real-world workflows.",
  positioning:
    "I design and build AI agents, LLM applications, and automation pipelines that plug directly into the tools, workflows, and processes your business already runs on — eliminating repetitive work end to end.",

  // Contact
  email: "arifhussain.aidev@gmail.com",

  // WhatsApp — shown in the contact section and footer
  whatsappNumber: "923049965522",
  whatsappDisplay: "+92 304 9965522",

  // TODO: point at your real deployment URL before launch
  url: "https://arifhussain.dev",

  location: "Remote · Available worldwide",
  availability: "Open to select freelance & consulting engagements",
} as const;

export const socials: SocialLink[] = [
  { label: "WhatsApp", href: `https://wa.me/${site.whatsappNumber}?text=Hi%20Arif%2C%20I%27d%20like%20to%20discuss%20an%20AI%20automation%20project.`, display: site.whatsappDisplay },
  { label: "GitHub", href: "https://github.com/arifhussain-dev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arif-hussain-ai-dev" },
];

/** Primary navigation — anchors resolve on the home page. */
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
] as const;

/** Credibility keywords shown in the marquee under the hero. */
export const credibilityKeywords = [
  "AI Engineering",
  "Agentic Systems",
  "LLM Applications",
  "RAG Pipelines",
  "AI Automation",
  "Python",
  "LangGraph",
  "n8n",
  "Make.com",
  "Zapier",
] as const;

/** Stack strip shown under the hero headline. */
export const heroStackLine =
  "Python · LangGraph · LLM Agents · RAG · FastAPI · n8n · AI Integrations";
