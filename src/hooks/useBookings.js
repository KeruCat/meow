import { useCallback } from "react";
import { bookingsApi } from "../api";
import { useApiResource } from "./useApiResource";

export function useBookings({ status, limit } = {}) {
  const loader = useCallback(
    (signal) => bookingsApi.getBookings({ status, limit, signal }),
    [status, limit],
  );
  const resource = useApiResource(loader);

  return {
    bookings: resource.data,
    setBookings: resource.setData,
    loading: resource.loading,
    error: resource.error,
    reload: resource.reload,
  };
}
