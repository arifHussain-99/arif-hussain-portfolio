import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import type { Project } from "@/types";
import { shorten } from "@/lib/utils";

/**
 * The single project-card system — used on the homepage Selected Work
 * grid and the Work index alike. Category → title → short description →
 * key technologies → Case Study / GitHub.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/35 hover:bg-elevated">
      <p className="max-w-full font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-faint sm:text-[10px] sm:tracking-[0.14em]">
        {project.category}
      </p>

      <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg">
        <Link
          href={`/projects/${project.slug}`}
          className="transition-colors duration-300 group-hover:text-accent-strong"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {shorten(project.shortDescription, 150)}
      </p>

      <span className="mb-4 mt-5 block h-px w-10 bg-gradient-to-r from-accent/50 to-transparent" aria-hidden />

      <p className="font-mono text-[11px] leading-relaxed text-fg/70">
        {project.technologies.slice(0, 4).join(" · ")}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <Link
          href={`/projects/${project.slug}`}
          className="group/cta inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-300 hover:text-accent-strong"
        >
          Case Study
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
            aria-hidden
          />
        </Link>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} — GitHub repository`}
            className="grid size-8 place-items-center rounded-lg border border-line text-muted transition-colors duration-300 hover:border-accent/40 hover:text-accent-strong"
          >
            <Github className="size-4" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
