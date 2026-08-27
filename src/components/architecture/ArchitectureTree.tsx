import type { ArchNode } from "@/types";
import { cn } from "@/lib/utils";

const KIND_STYLES: Record<string, string> = {
  io: "border-dashed border-faint/60 text-muted",
  core: "border-line-strong text-fg",
  agent: "border-accent/55 text-accent-strong shadow-[0_0_18px_-6px_rgba(34,211,238,0.45)]",
  tool: "border-violet/45 text-violet",
  data: "border-sky-400/35 text-sky-300",
  guard: "border-amber-400/40 text-amber-300",
  action: "border-emerald-400/40 text-emerald-300",
};

function NodeBox({ node }: { node: ArchNode }) {
  return (
    <div
      title={node.note ?? node.label}
      className={cn(
        "diagram-box grid min-h-9 place-items-center rounded-lg border bg-background/90 px-2 py-1.5 text-center font-mono text-[10px] leading-tight tracking-wide sm:min-h-10 sm:px-3 sm:py-2 sm:text-[11px]",
        KIND_STYLES[node.kind ?? "core"]
      )}
    >
      <span className="min-w-0 break-words">{node.label}</span>
    </div>
  );
}

function Branch({ node }: { node: ArchNode }) {
  const children = node.children ?? [];
  return (
    <div className="flex flex-col items-center">
      <NodeBox node={node} />
      {children.length > 0 && (
        <>
          {/* stem down from this node to the child row */}
          <span className="h-2 w-px bg-line-strong sm:h-4" aria-hidden />
          {/* children row — columns touch (spacing via padding) so the
              per-child half-segments form one continuous rail that always
              terminates exactly at the outermost child centers */}
          <div className="flex flex-wrap justify-center gap-y-2 sm:flex-nowrap sm:gap-y-0">
            {children.map((child, i) => {
              const first = i === 0;
              const last = i === children.length - 1;
              return (
                <div key={`${child.label}-${i}`} className="relative flex w-[112px] flex-col items-center px-2.5 sm:w-auto sm:first:pl-0 sm:last:pr-0">
                  {/* rail halves at this child's top */}
                  {!first && <span className="absolute left-0 top-0 hidden h-px w-1/2 bg-line-strong sm:block" aria-hidden />}
                  {!last && <span className="absolute right-0 top-0 hidden h-px w-1/2 bg-line-strong sm:block" aria-hidden />}
                  {/* stub from rail into this child */}
                  <span className="absolute left-1/2 top-0 hidden h-4 w-px -translate-x-1/2 bg-line-strong sm:block" aria-hidden />
                  <div className="pt-2 sm:pt-4">
                    <Branch node={child} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export function ArchitectureTree({ root, caption }: { root: ArchNode; caption?: string }) {
  return (
    <figure className="diagram-scroll overflow-x-auto pb-2">
      {/* w-max + mx-auto: centered when narrow, fully scrollable (no clipped
          left edge) when the tree is wider than the viewport */}
      <div className="mx-auto w-full px-4 py-8 sm:w-max">
        <Branch node={root} />
      </div>
      {caption && (
        <figcaption className="pb-4 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
