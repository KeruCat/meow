import { useCallback } from "react";
import { equipmentApi } from "../api";
import { useApiResource } from "./useApiResource";

export function useEquipment({ category, limit } = {}) {
  const loader = useCallback(
    (signal) => equipmentApi.getEquipment({ category, limit, signal }),
    [category, limit],
  );
  const resource = useApiResource(loader);

  return {
    equipment: resource.data,
    setEquipment: resource.setData,
    loading: resource.loading,
    error: resource.error,
    reload: resource.reload,
  };
}
