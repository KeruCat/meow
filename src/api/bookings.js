import { request } from "./http";

export async function getBookings({ status, limit, signal } = {}) {
  const params = new URLSearchParams();

  if (status) params.set("status", status);
  if (limit) params.set("_limit", limit);

  const query = params.toString();
  const response = await request(`/bookings${query ? `?${query}` : ""}`, { signal });

  return response.json();
}