type LayerKind = "plain" | "accent" | "model" | "trust";

type Layer = {
  index: string;
  title: string;
  sub: string;
  y: number;
  kind: LayerKind;
};

const BAR_X = 84;
const BAR_W = 324;
const BAR_H = 46;
const CENTER = BAR_X + BAR_W / 2;

const LAYERS: Layer[] = [
  { index: "01", title: "Interfaces & Experience", sub: "CHAT · DASHBOARDS · WORKFLOW UI", y: 20, kind: "plain" },
  { index: "02", title: "Orchestration", sub: "STATE · PLANNING · ROUTING", y: 82, kind: "accent" },
  { index: "03", title: "LLM — The Model", sub: "ONE LAYER OF MANY", y: 144, kind: "model" },
  { index: "04", title: "Knowledge & Retrieval", sub: "RAG · VECTOR SEARCH · ACCESS CONTROL", y: 206, kind: "plain" },
  { index: "05", title: "Integration", sub: "APIS · TOOLS · WEBHOOKS · CRMS", y: 268, kind: "plain" },
  { index: "06", title: "Trust & Operations", sub: "VALIDATION · EVALS · OBSERVABILITY · HITL", y: 330, kind: "trust" },
];

const STYLES: Record<LayerKind, { stroke: string; fill: string; title: string; sub: string; notch: string }> = {
  plain: { stroke: "rgba(148,163,184,0.22)", fill: "rgba(14,18,26,0.92)", title: "#c7cdd9", sub: "#8b95a7", notch: "rgba(148,163,184,0.5)" },
  accent: { stroke: "rgba(34,211,238,0.55)", fill: "rgba(34,211,238,0.05)", title: "#a5f3fc", sub: "#67e8f9", notch: "#22d3ee" },
  model: { stroke: "rgba(167,139,250,0.65)", fill: "rgba(167,139,250,0.08)", title: "#ddd6fe", sub: "#b7a6f5", notch: "#a78bfa" },
  trust: { stroke: "rgba(52,211,153,0.5)", fill: "rgba(52,211,153,0.05)", title: "#6ee7b7", sub: "#6ee7b7", notch: "#34d399" },
};

function LayerBar({ layer }: { layer: Layer }) {
  const s = STYLES[layer.kind];
  const cy = layer.y + BAR_H / 2;
  return (
    <g>
      {/* violet glow behind the model layer */}
      {layer.kind === "model" && (
        <rect
          x={BAR_X}
          y={layer.y}
          width={BAR_W}
          height={BAR_H}
          rx={10}
          fill="rgba(167,139,250,0.3)"
          filter="url(#bp-blur)"
          className="anim-block"
        />
      )}
      <rect
        x={BAR_X}
        y={layer.y}
        width={BAR_W}
        height={BAR_H}
        rx={10}
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth={1}
      >
        {layer.kind === "model" && (
          <animate attributeName="stroke-opacity" values="0.45;1;0.45" dur="3.2s" repeatCount="indefinite" />
        )}
      </rect>
      {/* accent notch */}
      <rect x={BAR_X} y={layer.y + 10} width={3} height={BAR_H - 20} rx={1.5} fill={s.notch} opacity={0.85} />
      <text x={BAR_X + 22} y={cy - 4} textAnchor="start" dominantBaseline="middle" fill={s.title} fontSize={11.5} letterSpacing={0.6} className="font-mono">
        {layer.title}
      </text>
      <text x={BAR_X + 22} y={cy + 12} textAnchor="start" dominantBaseline="middle" fill={s.sub} fontSize={8} letterSpacing={1.5} opacity={0.9} className="font-mono">
        {layer.sub}
      </text>
      {/* rail index */}
      <text x={56} y={cy} textAnchor="end" dominantBaseline="middle" fill="#5c6575" fontSize={9} letterSpacing={1} className="font-mono">
        {layer.index}
      </text>
      <circle cx={64} cy={cy} r={2.2} fill={s.notch} opacity={0.9} />
    </g>
  );
}

/**
 * Layered system blueprint for the "How I Think" section —
 * deliberately distinct from the hero topology: it shows the engineering
 * surface around the model, not a request flow.
 */
export function SystemBlueprint() {
  return (
    <svg
      viewBox="0 0 440 396"
      fill="none"
      role="img"
      aria-label="Layered AI system blueprint: interfaces, orchestration, the LLM as one layer among many, knowledge and retrieval, integration, and trust operations."
      className="mx-auto h-auto w-full max-w-[400px]"
    >
      <defs>
        <filter id="bp-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* left schematic rail */}
      <path d={`M 64 43 V ${330 + BAR_H / 2}`} stroke="rgba(148,163,184,0.18)" strokeWidth={1} />

      {/* center connectors between layers */}
      {LAYERS.slice(0, -1).map((l, i) => {
        const y1 = l.y + BAR_H;
        const y2 = LAYERS[i + 1].y;
        const isModelLink = i === 1;
        return (
          <g key={l.index}>
            <path d={`M ${CENTER} ${y1} V ${y2}`} stroke="rgba(148,163,184,0.18)" strokeWidth={1} />
            <path
              d={`M ${CENTER} ${y1} V ${y2}`}
              stroke={isModelLink ? "rgba(167,139,250,0.55)" : "rgba(34,211,238,0.35)"}
              strokeWidth={1.2}
              strokeDasharray="3 5"
              strokeLinecap="round"
              className="anim-flow anim-block"
            />
            <circle cx={CENTER} cy={(y1 + y2) / 2} r={2} fill={isModelLink ? "#a78bfa" : "#22d3ee"} opacity={0.7} />
          </g>
        );
      })}

      {LAYERS.map((l) => (
        <LayerBar key={l.index} layer={l} />
      ))}

      {/* framing ticks */}
      <g stroke="rgba(148,163,184,0.3)" strokeWidth={1}>
        <path d="M 10 22 V 10 H 22" fill="none" />
        <path d="M 418 10 H 430 V 22" fill="none" />
        <path d="M 430 374 V 386 H 418" fill="none" />
        <path d="M 22 386 H 10 V 374" fill="none" />
      </g>
    </svg>
  );
}
