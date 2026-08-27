import { Bot, BrainCircuit, Workflow, ServerCog, Building2, PlugZap } from "lucide-react";
import type { Capability } from "@/types";
import { capabilities } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";

const icons = {
  bot: Bot,
  brain: BrainCircuit,
  workflow: Workflow,
  server: ServerCog,
  building: Building2,
  plug: PlugZap,
} as const;

function CapabilityCard({ capability }: { capability: Capability }) {
  const Icon = icons[capability.icon];
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-elevated hover:shadow-card before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100">
      <span className="mb-5 grid size-11 place-items-center rounded-lg border border-line bg-background text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:shadow-glow">
        <Icon className="size-5" strokeWidth={1.6} aria-hidden />
      </span>
      <h3 className="text-lg font-semibold tracking-tight text-fg">{capability.title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{capability.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {capability.tags.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>
    </article>
  );
}

export function WhatIBuild() {
  return (
    <section id="expertise" className="container-site py-24 md:py-32">
      <SectionHeading
        eyebrow="01 · Expertise"
        title={
          <>
            Systems I build.
            <span className="block text-muted">Outcomes they produce.</span>
          </>
        }
        description="Every engagement is different, but the engineering foundations are the same: reasoning agents, grounded knowledge, reliable integrations, and workflows that hold up under real operational load."
      />
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.07}>
        {capabilities.map((c) => (
          <StaggerItem key={c.title} className="h-full">
            <CapabilityCard capability={c} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
