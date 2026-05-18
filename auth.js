import { apiFetch } from "./api.js";

export function getSession() {
  return new Promise((resolve) => {
    chrome.storage.local.get("session", ({ session }) => resolve(session || null));
  });
}

export function setSession({ token, expiresAt, email }) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ session: { token, expiresAt, email } }, resolve);
  });
}

export function clearSession() {
  return new Promise((resolve) => {
    chrome.storage.local.remove("session", resolve);
  });
}

export async function isSessionValid() {
  const session = await getSession();
  if (!session?.token || !session?.expiresAt) return false;
  return new Date(session.expiresAt) > new Date();
}

export async function login(email, password) {
  const data = await apiFetch("/api/v1/auth/login", {
    method: "POST",
    body: { email, password },
  });
  await setSession({ token: data.token, expiresAt: data.expires_at, email: data.user.email });
  return data;
}

export async function logout() {
  try {
    await apiFetch("/api/v1/auth/logout", { method: "POST", auth: true });
  } catch (_) {
    // Best-effort — clear local state regardless.
  }
  await clearSession();
}
