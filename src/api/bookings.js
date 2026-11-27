import { request } from "./http";

export async function getBookings({ status, limit, signal } = {}) {
  const params = new URLSearchParams();

  if (status) params.set("status", status);
  if (limit) params.set("_limit", limit);

  const query = params.toString();
  const response = await request(`/bookings${query ? `?${query}` : ""}`, { signal });

  return response.json();
}

// PATCH /bookings/:id — меняет только статус заказа
export async function updateBookingStatus(id, status) {
  const response = await request(`/bookings/${id}`, {
    method: "PATCH",
    body: { status },
  });

  return response.json();
}
