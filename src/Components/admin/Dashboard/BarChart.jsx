
function BarChart({ items, emptyText = "Нет данных" }) {
  if (items.length === 0) {
    return <p className="text-sm text-ink-muted">{emptyText}</p>;
  }

  return (
    <ul className="space-y-4">
      {items.map(({ id, label, percent, caption }) => (
        <li key={id ?? label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 truncate text-ink">{label}</span>
            <span className="shrink-0 text-xs tabular-nums text-ink-muted">{caption}</span>
          </div>

          <div
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="mt-1.5 h-2 overflow-hidden rounded-full bg-page"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                percent >= 80 ? "bg-amber-300" : "bg-accent"
              }`}
              style={{ width: `${percent}%` }}
            ></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default BarChart;