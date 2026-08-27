import { Check } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";

export function Services() {
  return (
    <section id="services" className="container-site py-24 md:py-32">
      <SectionHeading
        eyebrow="05 · Services"
        title={
          <>
            Engagements designed around
            <span className="block text-muted">outcomes, not hours.</span>
          </>
        }
        description="Whether you need a full system built or an honest assessment of what is worth automating — every engagement starts with the same question: what should stop being manual?"
      />

      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.07}>
        {services.map((s, i) => (
          <StaggerItem key={s.title} className="h-full">
            <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-elevated hover:shadow-card before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100">
              <span className="font-mono text-xs text-accent/70">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-fg">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.description}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-[13px] leading-snug text-fg/75">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2.5} aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
