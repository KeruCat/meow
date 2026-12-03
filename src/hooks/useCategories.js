import { useCallback } from "react";
import { categoriesApi } from "../api";
import { useApiResource } from "./useApiResource";

export function useCategories() {
  const loader = useCallback((signal) => categoriesApi.getCategories({ signal }), []);
  const resource = useApiResource(loader);

  return {
    categories: resource.data,
    setCategories: resource.setData,
    loading: resource.loading,
    error: resource.error,
    reload: resource.reload,
  };
}
