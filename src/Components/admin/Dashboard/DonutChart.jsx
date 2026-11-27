const COLORS = [
  { stroke: "stroke-accent", dot: "bg-accent" },
  { stroke: "stroke-accent-dim", dot: "bg-accent-dim" },
  { stroke: "stroke-ink-muted", dot: "bg-ink-muted" },
  { stroke: "stroke-sky-400", dot: "bg-sky-400" },
  { stroke: "stroke-violet-400", dot: "bg-violet-400" },
  { stroke: "stroke-amber-300", dot: "bg-amber-300" }
];

const RADIUS = 15.9155;

function DonutChart({ segments, centerValue, centerLabel }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);

  let offset = 0;
  const arcs = segments.map((segment, index) => {
    const percent = total === 0 ? 0 : (segment.value / total) * 100;
    const arc = { ...segment, percent, offset, color: COLORS[index % COLORS.length] };

    offset += percent;

    return arc;
  });

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
      <div className="relative h-36 w-36 shrink-0">
        <svg
          viewBox="0 0 36 36"
          role="img"
          aria-label={arcs.map((arc) => `${arc.label}: ${arc.value}`).join(", ")}
          className="h-full w-full"
        >
          <circle cx="18" cy="18" r={RADIUS} fill="none" strokeWidth="4" className="stroke-page" />

          {arcs
            .filter((arc) => arc.percent > 0)
            .map((arc) => (
              <circle
                key={arc.label}
                cx="18"
                cy="18"
                r={RADIUS}
                fill="none"
                strokeWidth="4"
                strokeDasharray={`${arc.percent} ${100 - arc.percent}`}
                strokeDashoffset={-arc.offset}
                transform="rotate(-90 18 18)"
                className={arc.color.stroke}
              />
            ))}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold tabular-nums text-ink">{centerValue}</span>
          <span className="text-xs text-ink-muted">{centerLabel}</span>
        </div>
      </div>

      <ul className="w-full space-y-2 text-sm">
        {arcs.map((arc) => (
          <li key={arc.label} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${arc.color.dot}`}></span>
            <span className="flex-1 truncate text-ink">{arc.label}</span>
            <span className="text-xs tabular-nums text-ink-muted">
              {arc.value} · {Math.round(arc.percent)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonutChart;