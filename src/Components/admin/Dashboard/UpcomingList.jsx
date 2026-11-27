import { formatDate } from "../../../utils/format";

function UpcomingList({ bookings, dateField, emptyText }) {
  if (bookings.length === 0) {
    return <p className="text-sm text-ink-muted">{emptyText}</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {bookings.map((booking) => (
        <li
          key={booking.id}
          className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
        >
          <div className="min-w-0">
            <p className="truncate text-sm text-ink">{booking.client}</p>
            <p className="text-xs text-ink-muted">Позиций: {booking.items.length}</p>
          </div>

          <span className="shrink-0 text-sm tabular-nums text-accent">
            {formatDate(booking[dateField])}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default UpcomingList;