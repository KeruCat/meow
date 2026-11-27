function DashboardCard({ title, description, action, className = "", children }) {
  return (
    <section className={`rounded-xl border border-line bg-card p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-ink">{title}</h2>

          {description && <p className="mt-0.5 text-xs text-ink-muted">{description}</p>}
        </div>

        {action}
      </div>

      <div className="mt-5">{children}</div>
    </section>
  );
}

export default DashboardCard;