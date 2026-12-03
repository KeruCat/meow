export const API_URL = "http://localhost:3001";

export async function request(path, { method = "GET", body, signal } = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      signal,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Не удалось подключиться к серверу. Проверьте, что он запущен.");
  }

  if (!response.ok) {
    let message = `Сервер вернул ошибку ${response.status}`;

    try {
      const data = await response.json();

      if (data.error) {
        const details = Array.isArray(data.details) ? ` (${data.details.join("; ")})` : "";
        message = data.error + details;
      }
    } catch {
    }

    throw new Error(message);
  }

  return response;
}
// Изображения загружаются с API-сервера, а не с dev-сервера Vite.
export function resolveImageUrl(image) {
  if (!image || typeof image !== "string") return "";
  if (/^(?:https?:|data:|blob:|\/\/)/i.test(image)) return image;
  if (image.startsWith("/")) return `${API_URL}${image}`;
  return image;
}
