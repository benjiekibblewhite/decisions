// Simulated server-side state service. The interface is what matters:
// swap the localStorage implementation for fetch() calls against a real API
// and nothing else in the app changes.

const KEY = "fig-funnel-demo-session";

export function loadSession() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}
