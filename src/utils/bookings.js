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

// Количество дней аренды 
export function getRentalDays(start, end) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = new Date(end.slice(0, 10)) - new Date(start.slice(0, 10));

  return Math.round(diff / msPerDay) + 1;
}

// Сколько заказов в каждом статусе 
export function getStatusCounts(bookings) {
  const counts = { all: bookings.length };

  for (const status of Object.keys(BOOKING_STATUSES)) {
    counts[status] = bookings.filter((booking) => booking.status === status).length;
  }

  return counts;
}

export function filterBookings(bookings, { status, query }, equipmentById) {
  const raw = query.trim().toLowerCase();
  const byNumber = raw.startsWith("№");
  const text = byNumber ? raw.slice(1).trim() : raw;

  return bookings.filter((booking) => {
    if (status !== "all" && booking.status !== status) return false;
    if (!text) return true;
    if (byNumber) return String(booking.id) === text;

    const names = booking.items.map(
      (item) => equipmentById.get(item.equipmentId)?.name ?? "",
    );
    const haystack = [String(booking.id), booking.client, ...names].join(" ").toLowerCase();

    return haystack.includes(text);
  });
}
