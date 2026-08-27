import { processSteps } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function Process() {
  return (
    <section id="process" className="relative border-y border-line bg-surface/30 py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="06 · Process"
          title="How projects run."
          description="A disciplined loop — because intelligent systems earn trust through verification, not vibes. Every phase produces something you can inspect."
        />

        <ol className="relative grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <li key={step.number}>
              <Reveal delay={i * 0.06} className="h-full bg-background/95 p-7 transition-colors duration-300 hover:bg-elevated md:p-8">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-3xl font-semibold text-white/[0.07] transition-colors duration-300 group-hover:text-accent/20">
                    {step.number}
                  </span>
                  <span className="h-px w-10 bg-gradient-to-r from-accent/40 to-transparent" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-fg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
