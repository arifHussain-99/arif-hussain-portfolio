import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] leading-none tracking-wide text-muted transition-colors",
        className
      )}
    >
      {children}
    </span>
  );
}

