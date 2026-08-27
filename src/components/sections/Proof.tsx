import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";

/** Credibility section — real client feedback, no invented praise. */
export function Proof() {
  return (
    <section id="proof" className="container-site py-24 md:py-32">
      <SectionHeading
        eyebrow="09 · Credibility"
        title={
          <>
            Evidence over exaggeration.
            <span className="block text-muted">Real feedback, real work.</span>
          </>
        }
        description="No invented praise and no inflated numbers — just what clients say after working with me, and builds you can inspect in the project index."
      />

      <Stagger className="grid gap-5 md:grid-cols-2" gap={0.08}>
        {testimonials.map((t) => (
          <StaggerItem key={t.name} className="h-full">
            <figure className="group relative flex h-full flex-col rounded-xl border border-line bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-elevated before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 md:p-7">
              <Quote className="size-4 shrink-0 text-accent/60" aria-hidden />
              <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-fg/85">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
                <div>
                  <p className="text-sm font-medium tracking-tight text-fg">{t.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{t.role}</p>
                </div>
                <span className="text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-faint">
                  {t.context}
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
