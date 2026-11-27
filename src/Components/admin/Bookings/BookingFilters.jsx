import SearchField from "../../Catalog/SearchField";
import { BOOKING_STATUSES } from "../../../data/bookingStatuses";

const FILTERS = [
  { value: "all", label: "Все" },
  ...Object.entries(BOOKING_STATUSES).map(([value, { label }]) => ({ value, label })),
];

function BookingFilters({ search, onSearchChange, status, onStatusChange, counts }) {
  return (
    <div className="space-y-4">
      <div className="max-w-sm">
        <SearchField
          value={search}
          onChange={onSearchChange}
          placeholder="Клиент, № заказа или оборудование"
        />
      </div>

      <div role="group" aria-label="Фильтр по статусу" className="flex flex-wrap gap-2">
        {FILTERS.map(({ value, label }) => {
          const active = status === value;

          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => onStatusChange(value)}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                active
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-line text-ink-muted hover:border-accent/60 hover:text-ink"
              }`}
            >
              {label}
              <span className="text-xs tabular-nums opacity-70">{counts[value] ?? 0}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default BookingFilters;
