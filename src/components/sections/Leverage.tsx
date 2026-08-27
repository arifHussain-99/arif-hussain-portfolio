import { ArrowRight } from "lucide-react";
import { leverageCases } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";

/**
 * Problem → Intelligent System → Outcome rows.
 * Written so business owners recognize their own operations.
 */
export function Leverage() {
  return (
    <section className="relative border-y border-line bg-surface/30 py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="04 · Where AI Actually Creates Leverage"
          title={
            <>
              Sound familiar?
              <span className="block text-muted">This is where intelligent systems pay for themselves.</span>
            </>
          }
          description="AI creates leverage when it removes real operational friction — not when it decorates a landing page. These are the patterns worth automating."
        />

        <Stagger className="flex flex-col" gap={0.06}>
          {leverageCases.map((row) => (
            <StaggerItem key={row.problem}>
              <div className="group grid grid-cols-1 items-center gap-3 border-t border-line px-2 py-6 transition-colors duration-300 last:border-b hover:bg-white/[0.02] md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-5 md:px-4">
                <p className="text-sm leading-relaxed text-muted md:text-right">{row.problem}</p>
                <ArrowRight className="mx-auto size-4 shrink-0 text-accent/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent max-md:hidden md:-rotate-45" aria-hidden />
                <p className="rounded-lg border border-accent/25 bg-accent/[0.05] px-4 py-2.5 font-mono text-xs leading-relaxed text-accent-strong/90 md:text-center">
                  {row.system}
                </p>
                <ArrowRight className="mx-auto size-4 shrink-0 text-accent/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent max-md:hidden md:-rotate-45" aria-hidden />
                <p className="text-sm font-medium leading-relaxed text-fg md:text-left">{row.outcome}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-8 text-center font-mono text-xs tracking-wide text-faint">
          If any row describes your team — that conversation is worth having.
        </p>
      </div>
    </section>
  );
}
