function LowStockList({ items }) {
  if (items.length === 0) {
    return <p className="text-sm text-ink-muted">Все позиции доступны</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {items.map(({ id, name, category, available, total }) => (
        <li
          key={id}
          className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
        >
          <div className="min-w-0">
            <p className="truncate text-sm text-ink">{name}</p>
            <p className="text-xs text-ink-muted">{category}</p>
          </div>

          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium tabular-nums ${
              available === 0
                ? "border-red-400/40 bg-red-400/10 text-red-400"
                : "border-line text-ink-muted"
            }`}
          >
            {available} из {total}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default LowStockList;