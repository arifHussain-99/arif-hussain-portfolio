import { cn } from "@/lib/utils";

/**
 * Abstract AI system topology: Input → Orchestrator → Agent → (RAG | Tools |
 * APIs) → Validation → Action. Pure SVG with lightweight SMIL packet motion;
 * all movement collapses to a static render under prefers-reduced-motion.
 */

type NodeDef = {
  cx: number;
  cy: number;
  w?: number;
  label: string;
  kind?: "io" | "core" | "agent" | "branch";
};

const NODES: Record<string, NodeDef> = {
  input: { cx: 280, cy: 48, w: 116, label: "Input", kind: "io" },
  orchestrator: { cx: 280, cy: 136, w: 148, label: "Orchestrator", kind: "core" },
  agent: { cx: 280, cy: 228, w: 108, label: "Agent", kind: "agent" },
  rag: { cx: 118, cy: 338, w: 92, label: "RAG", kind: "branch" },
  tools: { cx: 280, cy: 338, w: 92, label: "Tools", kind: "branch" },
  apis: { cx: 442, cy: 338, w: 92, label: "APIs", kind: "branch" },
  validation: { cx: 280, cy: 444, w: 132, label: "Validation", kind: "core" },
  action: { cx: 280, cy: 528, w: 112, label: "Action", kind: "io" },
};

const H = 38;

const PATHS = {
  inputToOrch: "M 280 67 L 280 115",
  orchToAgent: "M 280 155 L 280 207",
  agentToRag: "M 280 247 C 280 298, 118 288, 118 317",
  agentToTools: "M 280 247 L 280 317",
  agentToApis: "M 280 247 C 280 298, 442 288, 442 317",
  ragToValidation: "M 118 357 C 118 412, 280 398, 280 423",
  toolsToValidation: "M 280 357 L 280 423",
  apisToValidation: "M 442 357 C 442 412, 280 398, 280 423",
  validationToAction: "M 280 463 L 280 507",
} as const;

function nodeRect(id: keyof typeof NODES) {
  const n = NODES[id];
  const w = n.w ?? 100;
  return {
    x: n.cx - w / 2,
    y: n.cy - H / 2,
    width: w,
    height: H,
    rx: 10,
  };
}

function Node({
  id,
}: {
  id: keyof typeof NODES;
}) {
  const n = NODES[id];
  const r = nodeRect(id);
  const isAgent = n.kind === "agent";

  return (
    <g>
      {/* pulse halo behind the agent node */}
      {isAgent && (
        <circle
          cx={n.cx}
          cy={n.cy}
          r={34}
          fill="none"
          stroke="rgba(34,211,238,0.45)"
          strokeWidth={1}
          className="anim-block"
        >
          <animate attributeName="r" values="30;52" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0" dur="2.8s" repeatCount="indefinite" />
        </circle>
      )}
      <rect
        {...r}
        className={cn("drop-shadow-sm transition-all duration-500")}
        fill={isAgent ? "rgba(34,211,238,0.07)" : "rgba(14,18,26,0.85)"}
        stroke={
          isAgent ? "rgba(34,211,238,0.65)" : n.kind === "io" ? "rgba(148,163,184,0.28)" : "rgba(148,163,184,0.2)"
        }
        strokeWidth={1}
      />
      <text
        x={n.cx}
        y={n.cy + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-[#c7cdd9] font-mono"
        fontSize={11.5}
        letterSpacing={0.6}
      >
        {n.label}
      </text>
      {isAgent && (
        <>
          {/* reasoning loop indicator */}
          <path
            d={`M ${r.x - 14} ${n.cy} a 14 14 0 1 1 7 12`}
            fill="none"
            stroke="rgba(34,211,238,0.55)"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeDasharray="3 4"
            className="anim-block"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={`0 ${n.cx} ${n.cy}`}
              to={`360 ${n.cx} ${n.cy}`}
              dur="9s"
              repeatCount="indefinite"
            />
          </path>
          <text
            x={n.cx}
            y={r.y + H + 16}
            textAnchor="middle"
            className="fill-[#22d3ee]/70 font-mono anim-block"
            fontSize={9}
            letterSpacing={1.4}
          >
            REASONING LOOP
          </text>
        </>
      )}
    </g>
  );
}

function Edge({ d }: { d: string }) {
  return (
    <>
      <path d={d} fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth={1} />
      <path
        d={d}
        fill="none"
        stroke="rgba(34,211,238,0.4)"
        strokeWidth={1.2}
        strokeDasharray="4 10"
        strokeLinecap="round"
        className="anim-flow anim-block"
      />
    </>
  );
}

export function WorkflowVisual({ className }: { className?: string }) {
  return (
    <div className={cn("relative select-none", className)}>
      {/* soft radial glow behind the diagram */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(34,211,238,0.08) 0%, transparent 62%)",
        }}
      />
      <svg
        viewBox="0 0 560 566"
        fill="none"
        role="img"
        aria-label="Diagram of an AI system: input flows through an orchestrator and an agent that uses RAG, tools, and APIs, passing through validation before acting."
        className="h-auto w-full max-w-[520px]"
      >
        <defs>
          <path id="p-io" d={PATHS.inputToOrch} />
          <path id="p-oa" d={PATHS.orchToAgent} />
          <path id="p-ar" d={PATHS.agentToRag} />
          <path id="p-at" d={PATHS.agentToTools} />
          <path id="p-aa" d={PATHS.agentToApis} />
          <path id="p-rv" d={PATHS.ragToValidation} />
          <path id="p-tv" d={PATHS.toolsToValidation} />
          <path id="p-av" d={PATHS.apisToValidation} />
          <path id="p-va" d={PATHS.validationToAction} />
        </defs>

        {/* Edges */}
        <Edge d={PATHS.inputToOrch} />
        <Edge d={PATHS.orchToAgent} />
        <Edge d={PATHS.agentToRag} />
        <Edge d={PATHS.agentToTools} />
        <Edge d={PATHS.agentToApis} />
        <Edge d={PATHS.ragToValidation} />
        <Edge d={PATHS.toolsToValidation} />
        <Edge d={PATHS.apisToValidation} />
        <Edge d={PATHS.validationToAction} />

        {/* Data packets riding the edges */}
        <g className="anim-block">
          <circle r={2.6} fill="#67e8f9">
            <animateMotion dur="2.6s" repeatCount="indefinite" begin="0s">
              <mpath href="#p-io" />
            </animateMotion>
            <animate attributeName="opacity" values="0;.95;.95;0" keyTimes="0;.1;.85;1" dur="2.6s" repeatCount="indefinite" begin="0s" />
          </circle>
          <circle r={2.6} fill="#67e8f9">
            <animateMotion dur="2.6s" repeatCount="indefinite" begin="2.6s">
              <mpath href="#p-oa" />
            </animateMotion>
            <animate attributeName="opacity" values="0;.95;.95;0" keyTimes="0;.1;.85;1" dur="2.6s" repeatCount="indefinite" begin="2.6s" />
          </circle>
          <circle r={2.4} fill="#a78bfa" opacity={0.85}>
            <animateMotion dur="3.1s" repeatCount="indefinite" begin="1.2s">
              <mpath href="#p-ar" />
            </animateMotion>
            <animate attributeName="opacity" values="0;.85;.85;0" keyTimes="0;.1;.85;1" dur="3.1s" repeatCount="indefinite" begin="1.2s" />
          </circle>
          <circle r={2.4} fill="#a78bfa" opacity={0.85}>
            <animateMotion dur="3.1s" repeatCount="indefinite" begin="1.2s">
              <mpath href="#p-aa" />
            </animateMotion>
            <animate attributeName="opacity" values="0;.85;.85;0" keyTimes="0;.1;.85;1" dur="3.1s" repeatCount="indefinite" begin="1.2s" />
          </circle>
          <circle r={2.4} fill="#67e8f9">
            <animateMotion dur="2.4s" repeatCount="indefinite" begin="3.4s">
              <mpath href="#p-tv" />
            </animateMotion>
            <animate attributeName="opacity" values="0;.95;.95;0" keyTimes="0;.1;.85;1" dur="2.4s" repeatCount="indefinite" begin="3.4s" />
          </circle>
          <circle r={2.6} fill="#67e8f9">
            <animateMotion dur="2.2s" repeatCount="indefinite" begin="5.2s">
              <mpath href="#p-va" />
            </animateMotion>
            <animate attributeName="opacity" values="0;.95;.95;0" keyTimes="0;.1;.85;1" dur="2.2s" repeatCount="indefinite" begin="5.2s" />
          </circle>
        </g>

        {/* Nodes */}
        <Node id="input" />
        <Node id="orchestrator" />
        <Node id="agent" />
        <Node id="rag" />
        <Node id="tools" />
        <Node id="apis" />
        <Node id="validation" />
        <Node id="action" />

        {/* corner brackets framing the figure */}
        <g stroke="rgba(148,163,184,0.3)" strokeWidth={1}>
          <path d="M 8 24 V 8 H 24" fill="none" />
          <path d="M 536 8 H 552 V 24" fill="none" />
          <path d="M 552 542 V 558 H 536" fill="none" />
          <path d="M 24 558 H 8 V 542" fill="none" />
        </g>
      </svg>
    </div>
  );
}
