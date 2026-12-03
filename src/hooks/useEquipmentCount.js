import { useEffect, useState } from "react";
import { equipmentApi } from "../api";

export function useEquipmentCount() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    equipmentApi.getEquipmentCount({ signal: controller.signal })
      .then(setCount)
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return count;
}