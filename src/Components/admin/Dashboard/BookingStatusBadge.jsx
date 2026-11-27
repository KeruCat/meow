import { BOOKING_STATUSES } from "../../../data/bookingStatuses";

function BookingStatusBadge({ status }) {
  const { label, className } = BOOKING_STATUSES[status] ?? {
    label: status,
    className: "border-line text-ink-muted"
  };

  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}

export default BookingStatusBadge;