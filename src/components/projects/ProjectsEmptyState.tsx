import { FolderSearch } from "lucide-react";
import { cn } from "@/lib/utils";

/** Shown while the work index awaits real projects. */
export function ProjectsEmptyState({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface/30 px-6 py-16 text-center md:py-24",
        className
      )}
    >
      <span className="mb-5 grid size-12 place-items-center rounded-xl border border-line bg-background text-accent">
        <FolderSearch className="size-5" strokeWidth={1.5} aria-hidden />
      </span>
      <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">Work Index</p>
      <h3 className="mt-3 text-balance text-xl font-semibold tracking-tight text-fg md:text-2xl">
        Projects are being curated.
      </h3>
      <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-muted">
        Real-world AI and automation projects will appear here soon.
      </p>
    </div>
  );
}
