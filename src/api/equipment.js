import { apiClient, buildQuery, request } from "./http";

export function getEquipment({ category, limit, signal } = {}) {
  return apiClient.get("/equipment", {
    params: { category, _limit: limit },
    signal,
  });
}

export async function getEquipmentCount({ category, signal } = {}) {
  const response = await request(`/equipment${buildQuery({ category, _limit: 0 })}`, { signal });
  const total = response.headers.get("X-Total-Count");

  if (total === null) {
    throw new Error("Сервер не вернул общее количество");
  }

  return Number(total);
}

export function createEquipment(data) {
  return apiClient.post("/equipment", data);
}

export function updateEquipment(id, changes) {
  return apiClient.patch(`/equipment/${encodeURIComponent(id)}`, changes);
}

export const patchEquipment = updateEquipment;

export function deleteEquipment(id) {
  return apiClient.delete(`/equipment/${encodeURIComponent(id)}`);
}
