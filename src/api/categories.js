import { request } from "./http";

export async function getCategories({ signal } = {}) {
  const response = await request("/categories", { signal });
  return response.json();
}

export async function createCategory(data) {
  const response = await request("/categories", { method: "POST", body: data });
  return response.json();
}
//все
export async function updateCategory(id, data) {
  const response = await request(`/categories/${id}`, {
    method: "PUT",
    body: data,
  });
  return response.json();
}
//оперделенные
export async function patchCategory(id, changes) {
  const response = await request(`/categories/${id}`, {
    method: "PATCH",
    body: changes,
  });
  return response.json();
}

export async function deleteCategory(id) {
  await request(`/categories/${id}`, { method: "DELETE" });
}
