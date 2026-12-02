import { request } from "./http";

export async function getEquipment({ category, limit, signal } = {}) {
  const params = new URLSearchParams();

  if (category) params.set("category", category);
  if (limit) params.set("_limit", limit);

  const query = params.toString();
  const response = await request(`/equipment${query ? `?${query}` : ""}`, { signal });

  return response.json();
}

export async function getEquipmentCount({ category, signal } = {}) {
  const params = new URLSearchParams({ _limit: 0 });

  if (category) params.set("category", category);

  const response = await request(`/equipment?${params}`, { signal });
  const total = response.headers.get("X-Total-Count");

  if (total === null) {
    throw new Error("Сервер не вернул общее количество");
  }

  return Number(total);
}
export async function createEquipment(data) {
  const response = await request("/equipment", { method: "POST", body: data });
  return response.json();
}

export async function patchEquipment(id, changes) {
  const response = await request(`/equipment/${id}`, { method: "PATCH", body: changes });
  return response.json();
}

export async function deleteEquipment(id) {
  await request(`/equipment/${id}`, { method: "DELETE" });
}
