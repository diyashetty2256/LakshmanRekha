const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api";
export async function api(path, options = {}) {
  const token = localStorage.getItem("saferoute_token");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error("Cannot reach the backend. Make sure the Node API is running at http://127.0.0.1:5000.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}
export function saveSession(data) {
  localStorage.setItem("saferoute_token", data.token);
  localStorage.setItem("saferoute_user", JSON.stringify(data.user));
}
export function clearSession() {
  localStorage.removeItem("saferoute_token");
  localStorage.removeItem("saferoute_user");
}
