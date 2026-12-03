const DEFAULT_API_URL = "http://localhost:3001";
const configuredApiUrl = import.meta.env?.VITE_API_URL;

export const API_URL = (configuredApiUrl || DEFAULT_API_URL).replace(/\/+$/, "");

export function buildQuery(params = {}) {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    search.set(key, String(value));
  });

  const query = search.toString();
  return query ? `?${query}` : "";
}

function getRequestBody(body) {
  if (body === undefined) return { body: undefined, headers: {} };

  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  if (isFormData || typeof body === "string" || (typeof Blob !== "undefined" && body instanceof Blob)) {
    return { body, headers: {} };
  }

  return {
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  };
}

async function readErrorMessage(response) {
  const fallback = `Сервер вернул ошибку ${response.status}`;

  try {
    const data = await response.json();
    const message = data?.error || data?.message;

    if (!message) return fallback;

    const details = Array.isArray(data.details)
      ? ` (${data.details.join("; ")})`
      : typeof data.details === "string" && data.details
        ? ` (${data.details})`
        : "";

    return `${message}${details}`;
  } catch {
    return fallback;
  }
}

export async function request(path, { method = "GET", body, signal, headers = {} } = {}) {
  const preparedBody = getRequestBody(body);
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      signal,
      headers: {
        Accept: "application/json",
        ...preparedBody.headers,
        ...headers,
      },
      body: preparedBody.body,
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new Error("Не удалось подключиться к серверу. Проверьте, что он запущен.");
  }

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  return response;
}

export async function requestJson(path, options) {
  const response = await request(path, options);
  if (response.status === 204) return null;

  const content = await response.text();
  if (!content) return null;

  try {
    return JSON.parse(content);
  } catch {
    return content;
  }
}

export const apiClient = {
  get(path, { params, ...options } = {}) {
    return requestJson(`${path}${buildQuery(params)}`, options);
  },
  post(path, body, options = {}) {
    return requestJson(path, { ...options, method: "POST", body });
  },
  put(path, body, options = {}) {
    return requestJson(path, { ...options, method: "PUT", body });
  },
  patch(path, body, options = {}) {
    return requestJson(path, { ...options, method: "PATCH", body });
  },
  delete(path, options = {}) {
    return requestJson(path, { ...options, method: "DELETE" });
  },
};

export function resolveImageUrl(image) {
  if (!image || typeof image !== "string") return "";
  if (/^(?:https?:|data:|blob:|\/\/)/i.test(image)) return image;
  if (image.startsWith("/")) return `${API_URL}${image}`;
  return image;
}
