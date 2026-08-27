import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-14 flex flex-col gap-4 md:mb-20",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">
        <span className="inline-block h-px w-8 bg-accent/50" aria-hidden />
        {eyebrow}
        {align === "center" && (
          <span className="inline-block h-px w-8 bg-accent/50" aria-hidden />
        )}
      </p>
      <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-fg sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-pretty text-base leading-relaxed text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
