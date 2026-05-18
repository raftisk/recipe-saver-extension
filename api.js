const DEFAULT_BASE = "http://localhost:8000";

async function getBaseUrl() {
  return new Promise((resolve) => {
    chrome.storage.local.get("apiBaseUrl", ({ apiBaseUrl }) => {
      resolve(apiBaseUrl || DEFAULT_BASE);
    });
  });
}

async function getToken() {
  return new Promise((resolve) => {
    chrome.storage.local.get("session", ({ session }) => {
      resolve(session?.token || null);
    });
  });
}

// Throws {status, code, message} on non-2xx.
export async function apiFetch(path, { method = "GET", body, auth = false } = {}) {
  const base = await getBaseUrl();
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = await getToken();
    if (!token) throw { status: 401, code: "unauthorized", message: "Not signed in." };
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${base}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;

  const data = await res.json();

  if (!res.ok) {
    const err = data?.error || {};
    throw { status: res.status, code: err.code || "http_error", message: err.message || res.statusText };
  }

  return data;
}
