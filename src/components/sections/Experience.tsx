import Link from "next/link";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/animations/Reveal";

function SampleBadge() {
  return (
    <span
      className="ml-2 inline-flex translate-y-[-1px] items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/[0.08] px-2.5 py-0.5 align-middle font-mono text-[9px] uppercase tracking-[0.2em] text-amber-300"
      title="Demo placeholder — not a real employer"
    >
      <span className="size-1 rounded-full bg-amber-300" aria-hidden />
      Sample
    </span>
  );
}

/**
 * Experience timeline. Renders entries from src/data/experience.ts,
 * most recent first. Demo entries are visibly but tastefully labeled.
 */
export function Experience() {
  const hasEntries = experience.length > 0;

  return (
    <section id="experience" className="container-site py-24 md:py-32">
      <SectionHeading
        eyebrow="07 · Experience"
        title="Where I've done the work."
        description={
          hasEntries
            ? "Roles focused on AI automation, intelligent workflows, and integrations."
            : undefined
        }
      />

      {!hasEntries ? (
        <Reveal>
          <div className="relative ml-2 border-l border-dashed border-line-strong pl-8">
            <span className="absolute -left-[7px] top-1 size-3.5 rounded-full border-2 border-accent bg-background shadow-glow" aria-hidden />
            <div className="pb-4">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                <Briefcase className="size-3.5" aria-hidden /> Now
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg">
                Open to select freelance &amp; consulting engagements
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {site.name} works directly with founders, agencies, and
                operations teams to design and ship AI automation systems.
              </p>
              <Link
                href="/#contact"
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong hover:underline"
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      ) : (
        <ol className="relative ml-2 border-l border-line pl-8">
          {experience.map((item) => (
            <Reveal as="li" key={`${item.organization}-${item.period}`} className="relative pb-12 last:pb-0">
              <span
                className={`absolute -left-[37px] top-1 size-3 rounded-full border-2 bg-background ${
                  item.demo ? "border-amber-400/60" : "border-accent"
                }`}
                aria-hidden
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
                {item.period}
                {item.location && <span className="text-faint/60"> · {item.location}</span>}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-fg">
                {item.role} <span className="text-muted">· {item.organization}</span>
                {item.demo && <SampleBadge />}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>
              {item.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-fg/80">
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent/60" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {item.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </ol>
      )}
    </section>
  );
}
