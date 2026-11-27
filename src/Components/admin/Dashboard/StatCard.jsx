function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-ink-muted">{label}</p>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-page text-accent">
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <p className="mt-3 text-3xl font-extrabold tabular-nums tracking-tight text-ink">
        {value}
      </p>

      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}

export default StatCard;