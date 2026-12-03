import { apiClient } from "./http";

export function getBookings({ status, limit, signal } = {}) {
  return apiClient.get("/bookings", {
    params: { status, _limit: limit },
    signal,
  });
}

export function updateBookingStatus(id, status) {
  return apiClient.patch(`/bookings/${encodeURIComponent(id)}`, { status });
}
