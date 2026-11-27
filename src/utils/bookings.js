import { ACTIVE_STATUSES, BOOKING_STATUSES } from "../data/bookingStatuses";

export function getBookingSummary(bookings) {
  const active = bookings.filter((booking) =>
    ACTIVE_STATUSES.includes(booking.status),
  ).length;
  const pending = bookings.filter((booking) => booking.status === "new").length;

  const revenue = bookings
    .filter((booking) => booking.status !== "cancelled")
    .reduce((sum, booking) => sum + booking.total, 0);

  const byStatus = Object.keys(BOOKING_STATUSES).map((status) => ({
    status,
    count: bookings.filter((booking) => booking.status === status).length,
  }));

  return { total: bookings.length, active, pending, revenue, byStatus };
}

// Ближайшие по дате
export function getUpcoming(bookings, status, dateField, count = 4) {
  return bookings
    .filter((booking) => booking.status === status)
    .sort((a, b) => a[dateField].localeCompare(b[dateField]))
    .slice(0, count);
}
export function describeItems(items, equipmentById) {
  const [first, ...rest] = items;

  if (!first) return "Нет позиций";

  const name =
    equipmentById.get(first.equipmentId)?.name ??
    `Позиция №${first.equipmentId}`;
  const text = first.quantity > 1 ? `${name} x ${first.quantity}` : name;

  return rest.length > 0 ? `${text} и ещё ${rest.length}` : text;
}
