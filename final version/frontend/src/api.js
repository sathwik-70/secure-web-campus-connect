export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5007";

export function getToken() {
  return localStorage.getItem("token");
}

export function getStoredUser() {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
}

export function authHeaders(extra = {}) {
  const token = getToken();
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function apiRequest(path, options = {}, { auth = false } = {}) {
  const headers = auth
    ? authHeaders(options.headers || {})
    : { ...(options.headers || {}) };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (auth && response.status === 401) {
    clearSession();
    window.dispatchEvent(new Event("auth:expired"));
  }

  return { ok: response.ok, status: response.status, data };
}
