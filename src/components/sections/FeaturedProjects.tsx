import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, featuredProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsEmptyState } from "@/components/projects/ProjectsEmptyState";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";

/**
 * Selected Work — a clean preview of the full portfolio.
 * Featured projects lead, then the rest in existing order; capped at 6.
 * Uses the exact same ProjectCard system as the Work page.
 */
export function FeaturedProjects() {
  const selected = [
    ...featuredProjects,
    ...projects.filter((p) => !p.featured),
  ].slice(0, 6);

  if (projects.length === 0) {
    return (
      <section id="work" className="container-site py-24 md:py-32">
        <SectionHeading
          eyebrow="03 · Selected Work"
          title={
            <>
              Selected work,
              <span className="block text-muted">documented properly.</span>
            </>
          }
        />
        <Reveal>
          <ProjectsEmptyState />
        </Reveal>
      </section>
    );
  }

  return (
    <section id="work" className="container-site py-24 md:py-32">
      <SectionHeading
        eyebrow="03 · Selected Work"
        title={
          <>
            Selected work,
            <span className="block text-muted">documented properly.</span>
          </>
        }
        description="A selection of AI and automation projects — each one opens into a full engineering case study."
      />

      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {selected.map((p) => (
          <StaggerItem key={p.slug} className="h-full">
            <ProjectCard project={p} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-14 flex justify-center">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-fg transition-all duration-300 hover:border-accent/45 hover:text-accent-strong"
        >
          Browse All Work
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </Reveal>
    </section>
  );
}
