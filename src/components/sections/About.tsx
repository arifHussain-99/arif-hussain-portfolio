import { Compass, Workflow, Target, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { Reveal } from "@/components/animations/Reveal";

const FACTS = [
  { icon: Compass, label: "Focus", value: "AI agents · RAG · AI integration · workflow automation" },
  { icon: Workflow, label: "Approach", value: "AI as an engineering problem — not prompt writing" },
  { icon: Target, label: "Clients", value: "Founders, agencies, ops teams, CTOs" },
  { icon: MapPin, label: "Based", value: site.location },
];

export function About() {
  return (
    <section id="about" className="container-site py-24 md:py-32">
      <SectionHeading eyebrow="10 · About" title="The person behind the systems." />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <Reveal>
          <div className="space-y-5 text-pretty leading-relaxed text-muted md:text-lg">
            <p>
              I build <strong className="font-medium text-fg">practical AI systems</strong> that
              connect intelligence with real-world workflows — agents that reason over your
              domain, retrieval systems grounded in your knowledge, and automations that quietly
              remove hours of manual work every week.
            </p>
            <p>
              My background sits at the intersection of software engineering and applied AI:
              designing state machines for agent behavior, building FastAPI backends that serve
              LLM workloads reliably, and wiring everything into the tools a business already
              runs on.
            </p>
            <p>
              What separates useful AI from a demo is engineering discipline — validation,
              observability, and honest limits. That is the standard I hold my own systems to,
              and it is why clients trust them inside real operations.
            </p>
            <p className="border-l-2 border-accent/40 pl-5 font-medium text-fg">
              I don’t just build AI demos. I design and engineer intelligent systems that
              automate real business processes.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="group relative overflow-hidden rounded-xl border border-line bg-surface/70 p-7 shadow-card transition-colors duration-300 hover:border-accent/25 before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent">
            {/* identity header */}
            <div className="flex items-center gap-4 pb-6">
              <span className="relative shrink-0">
                <span
                  className="absolute -inset-1.5 rounded-2xl opacity-70 blur-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(34,211,238,0.35) 0%, transparent 55%, rgba(167,139,250,0.3) 100%)",
                  }}
                  aria-hidden
                />
                <span className="relative block">
                  <Avatar />
                </span>
              </span>
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold tracking-tight text-fg">{site.name}</p>
                <p className="mt-0.5 font-mono text-xs text-accent-strong/90">{site.role}</p>
              </div>
            </div>

            {/* facts */}
            <dl className="border-t border-line">
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className="flex items-start gap-4 border-b border-line py-4 last:border-b-0"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-background text-accent transition-colors duration-300 group-hover:border-accent/30">
                    <f.icon className="size-4" strokeWidth={1.6} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-snug text-fg/85">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
