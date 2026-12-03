import { apiClient } from "./http";

export function getCategories({ signal } = {}) {
  return apiClient.get("/categories", { signal });
}

export function createCategory(data) {
  return apiClient.post("/categories", data);
}

export function updateCategory(id, data) {
  return apiClient.put(`/categories/${encodeURIComponent(id)}`, data);
}

export function patchCategory(id, changes) {
  return apiClient.patch(`/categories/${encodeURIComponent(id)}`, changes);
}

export function deleteCategory(id) {
  return apiClient.delete(`/categories/${encodeURIComponent(id)}`);
}
