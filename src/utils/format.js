export function formatPrice(value) {
  return `${value.toLocaleString("ru-RU")} ₽`;
}

function parseDate(iso) {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(iso) {
  return parseDate(iso).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

export function formatDateRange(start, end) {
  return start === end ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`;
}