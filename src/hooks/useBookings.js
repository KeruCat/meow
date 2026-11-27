import { useEffect, useState } from "react";
import { getBookings } from "../api/bookings";

export function useBookings({ status, limit } = {}) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getBookings({ status, limit, signal: controller.signal })
      .then(setBookings)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [status, limit, attempt]);

  function reload() {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  }

  return { bookings, setBookings, loading, error, reload };
}