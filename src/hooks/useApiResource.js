import { useCallback, useEffect, useRef, useState } from "react";

const EMPTY_RESOURCE = [];

export function useApiResource(loader, initialData = EMPTY_RESOURCE) {
  const initialDataRef = useRef(initialData);
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    Promise.resolve()
      .then(() => loader(controller.signal))
      .then((result) => {
        if (!controller.signal.aborted) setData(result ?? initialDataRef.current);
      })
      .catch((err) => {
        if (!controller.signal.aborted && err?.name !== "AbortError") {
          setError(err?.message || "Не удалось загрузить данные.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [loader, revision]);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    setRevision((value) => value + 1);
  }, []);

  return { data, setData, loading, error, reload };
}
