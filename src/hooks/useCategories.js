import { useEffect, useState } from "react";
import { getCategories } from "../api/categories";

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getCategories({ signal: controller.signal })
      .then(setCategories)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  function reload() {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  }
  return { categories, setCategories, loading, error, reload };
}