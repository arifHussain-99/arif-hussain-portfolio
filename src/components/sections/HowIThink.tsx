import { ArrowDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemBlueprint } from "@/components/architecture/SystemBlueprint";
import { Reveal } from "@/components/animations/Reveal";
import { Chip } from "@/components/ui/Chip";

const PRINCIPLES = [
  "Architecture",
  "State management",
  "Tool orchestration",
  "Retrieval",
  "Reliability",
  "Evaluation",
  "Security",
  "Observability",
  "APIs",
  "Integrations",
  "Automation",
  "Human-in-the-loop",
];

export function HowIThink() {
  return (
    <section className="relative border-y border-line bg-surface/30 py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="02 · Engineering Philosophy"
          title={
            <>
              Beyond prompts.
              <span className="block text-gradient-accent">I engineer systems.</span>
            </>
          }
          description="Anyone can call an LLM. Real AI engineering lives in the layers around the model — how state flows, when tools fire, what happens on failure, and who validates the output. That difference is the entire product."
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Principles */}
          <Reveal>
            <ul className="flex flex-wrap gap-2.5" aria-label="Engineering concerns I design for">
              {PRINCIPLES.map((p) => (
                <li key={p}>
                  <Chip className="px-3 py-1.5 text-[11px]">{p}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-4 border-l-2 border-accent/30 pl-5">
              <p className="text-sm leading-relaxed text-muted">
                A wrapper around ChatGPT is a demo. A system has an architecture:
                explicit state, bounded tools, retrieval with access control,
                evaluation sets, tracing, and escalation paths for the cases the
                model should never decide alone.
              </p>
              <p className="text-sm leading-relaxed text-muted">
                I design for the unglamorous parts first — because in production,
                they are the product.
              </p>
            </div>
          </Reveal>

          {/* Reference topology */}
          <Reveal delay={0.15} className="rounded-xl border border-line bg-background/70 p-4 shadow-card md:p-6">
            <SystemBlueprint />
            <p className="mt-2 flex items-center justify-center gap-2 pb-2 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              Engineering around the model is the product
              <ArrowDown className="size-3 text-accent/60" aria-hidden />
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
