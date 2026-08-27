import type { Testimonial } from "@/types";

/**
 * CLIENT TESTIMONIALS
 * ───────────────────
 * Rendered in the Evidence section. Replace/edit entries here —
 * each card shows the quote, name, role, and an engagement-context tag.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Arif transformed our agency's efficiency by building seamless automated workflows. His solutions run quietly in the background, eliminating hours of repetitive manual work and giving our team their bandwidth back — without disrupting daily operations.",
    name: "Marcus Vance",
    role: "Agency Owner",
    context: "Workflow Automation · Internal Operations",
  },
  {
    quote:
      "We needed a reliable way to manage lead routing and client onboarding. Arif designed a custom workflow automation that streamlined our entire pipeline — his practical approach eliminated manual data entry and accelerated the process end to end.",
    name: "Elena Rostova",
    role: "Head of Operations",
    context: "Workflow Automation · CRM & Pipelines",
  },
  {
    quote:
      "Arif bridged the gap between our initial prototype and a production-ready AI agent. His deep understanding of the underlying architecture and edge-case behavior resulted in a highly reliable product. An exceptional technical partner.",
    name: "Sarah Jenkins",
    role: "Founder & CEO",
    context: "AI Agent Development",
  },
  {
    quote:
      "Arif's practical expertise in LLM integration is outstanding. He delivered clean, maintainable code that handled API latency and output variability gracefully — making adoption effortless for our internal engineering team.",
    name: "David Chen",
    role: "Technical Lead",
    context: "AI / LLM Integration",
  },
];
