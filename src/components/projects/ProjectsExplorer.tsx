"use client";

import { useState } from "react";
import type { Project, ProjectGroup } from "@/types";
import { projectGroups } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsEmptyState } from "@/components/projects/ProjectsEmptyState";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

type Filter = ProjectGroup | "all";

/**
 * Filterable work index — supports 15+ entries across three tracks
 * (AI Projects / Workflows / AI Python) without redesigning anything.
 * Renders a premium empty state until real projects are added.
 */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  if (projects.length === 0) {
    return <ProjectsEmptyState />;
  }

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.group === filter);

  const countFor = (id: Filter) =>
    id === "all" ? projects.length : projects.filter((p) => p.group === id).length;

  return (
    <div>
      {/* Filter tabs */}
      <div
        aria-label="Filter projects by track"
        className="mb-10 flex flex-wrap gap-2"
      >
        {projectGroups.map((g) => {
          const active = filter === g.id;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(g.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-all duration-300",
                active
                  ? "border-accent/50 bg-accent/[0.08] text-accent-strong shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]"
                  : "border-line bg-white/[0.02] text-muted hover:border-line-strong hover:text-fg"
              )}
            >
              {g.label}
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-[10px] leading-none",
                  active ? "bg-accent/15 text-accent-strong" : "bg-white/[0.05] text-faint"
                )}
              >
                {countFor(g.id)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active track blurb */}
      <p className="mb-8 font-mono text-xs text-faint" aria-live="polite">
        {projectGroups.find((g) => g.id === filter)?.blurb}
      </p>

      {/* Grid */}
      <Stagger key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
        {visible.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>

      {visible.length === 0 && (
        <p className="rounded-xl border border-dashed border-line-strong p-10 text-center font-mono text-sm text-faint">
          Nothing published in this track yet.
        </p>
      )}
    </div>
  );
}
