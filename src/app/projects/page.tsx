import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "AI agents, RAG systems, and automation engineering — every project documented as a full engineering case study.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="container-site pt-36 pb-24 md:pt-44 md:pb-32">
      <header className="mb-14 max-w-3xl md:mb-16">
        <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">
          <span className="inline-block h-px w-8 bg-accent/50" aria-hidden />
          Work Index
        </p>
        <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          Projects &amp; <span className="text-gradient-accent">case studies.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">
          Every build opens into a full engineering write-up — problem,
          architecture, AI layer, automation layer, challenges, and lessons.
          Filter by track: flagship AI/Python projects or workflow automations.
        </p>
      </header>

      <ProjectsExplorer projects={projects} />
    </div>
  );
}
