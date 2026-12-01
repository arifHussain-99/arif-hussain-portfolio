import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Brain,
  Workflow,
  TriangleAlert,
  Target,
  GraduationCap,
} from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/animations/Reveal";
import { site } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Brain;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal as="section" className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 className="mb-5 flex items-center gap-3 text-lg font-semibold tracking-tight text-fg">
        <span className="grid size-8 place-items-center rounded-lg border border-line bg-surface text-accent">
          <Icon className="size-4" aria-hidden />
        </span>
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  return (
    <div className="container-site pt-36 pb-24 md:pt-44 md:pb-32">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent-strong"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden />
          All projects
        </Link>
      </nav>

      {/* Header */}
      <header className="max-w-3xl">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
            {project.category}
          </span>
        </div>
        <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted md:text-lg">
          {project.shortDescription}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {(project.githubUrl || project.liveUrl || project.workflowFile) && (
            <>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-accent px-4 text-sm font-medium text-[#03181d]"
                >
                  Live Demo <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong px-4 text-sm text-fg transition-colors hover:border-accent/40 hover:text-accent-strong"
                >
                  Source Code <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
              {project.workflowFile && (
                <a
                  href={project.workflowFile}
                  download
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong px-4 text-sm text-fg transition-colors hover:border-accent/40 hover:text-accent-strong"
                >
                  Download Workflow <Download className="size-4" aria-hidden />
                </a>
              )}
            </>
          )}
        </div>
        <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.technologies.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </ul>
      </header>

      {/* Case study body */}
      <article className="mt-16 md:mt-20">
        {project.problem && (
          <Section icon={Target} title="The Problem">
            <p className="max-w-3xl text-pretty leading-relaxed text-muted">{project.problem}</p>
          </Section>
        )}

        {project.solution && (
          <Section icon={Brain} title="The Solution">
            <p className="max-w-3xl text-pretty leading-relaxed text-muted">{project.solution}</p>
          </Section>
        )}

        {project.workflow && project.workflow.length > 0 && (
          <Section icon={Workflow} title="How the workflow runs">
            <ol className="grid gap-4 sm:grid-cols-2">
              {project.workflow.map((step, i) => (
                <li key={step.step} className="rounded-xl border border-line bg-surface/60 p-5">
                  <p className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")} · {step.step}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {project.aiComponents && project.aiComponents.length > 0 && (
          <Section icon={Brain} title="AI layer">
            <dl className="grid gap-4 sm:grid-cols-2">
              {project.aiComponents.map((c) => (
                <div key={c.label} className="rounded-xl border border-line bg-surface/60 p-5">
                  <dt className="font-mono text-xs uppercase tracking-[0.18em] text-accent-strong">{c.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{c.detail}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        {project.automationComponents && project.automationComponents.length > 0 && (
          <Section icon={Workflow} title="Automation layer">
            <dl className="grid gap-4 sm:grid-cols-2">
              {project.automationComponents.map((c) => (
                <div key={c.label} className="rounded-xl border border-line bg-surface/60 p-5">
                  <dt className="font-mono text-xs uppercase tracking-[0.18em] text-violet">{c.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{c.detail}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <Section icon={TriangleAlert} title="Technical challenges">
            <ul className="flex flex-col gap-4">
              {project.challenges.map((ch) => (
                <li key={ch.challenge} className="rounded-xl border border-line bg-surface/60 p-5">
                  <p className="text-sm font-medium text-fg">{ch.challenge}</p>
                  <p className="mt-2 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-muted">
                    {ch.resolution}
                  </p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.outcomes && project.outcomes.length > 0 && (
          <Section icon={Target} title="Outcome">
            <ul className="space-y-2.5">
              {project.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.lessons && project.lessons.length > 0 && (
          <Section icon={GraduationCap} title="Lessons learned">
            <ul className="space-y-3">
              {project.lessons.map((l) => (
                <li key={l} className="border-l-2 border-violet/40 pl-4 text-sm italic leading-relaxed text-muted">
                  “{l}”
                </li>
              ))}
            </ul>
          </Section>
        )}
      </article>

      {/* Prev / next pager */}
      <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group rounded-xl border border-line bg-surface/60 p-5 transition-all hover:border-accent/35 hover:bg-elevated"
          >
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden /> Previous
            </span>
            <span className="mt-2 block font-semibold tracking-tight text-fg group-hover:text-accent-strong">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span aria-hidden className="hidden sm:block" />
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-xl border border-line bg-surface/60 p-5 text-right transition-all hover:border-accent/35 hover:bg-elevated sm:col-start-2"
          >
            <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              Next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="mt-2 block font-semibold tracking-tight text-fg group-hover:text-accent-strong">
              {next.title}
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}
