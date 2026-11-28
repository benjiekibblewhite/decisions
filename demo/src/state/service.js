// Simulated server-side state service. The interface is what matters:
// swap the localStorage implementation for fetch() calls against a real API
// and nothing else in the app changes.

const KEY = "fig-funnel-demo-session";
// Abandoned-application data must not live forever (see the retention promise
// in notes/cx-trust-cognitive.md). 24h TTL for the demo.
const TTL_MS = 24 * 60 * 60 * 1000;

export function loadSession() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const record = JSON.parse(raw);
    if (Date.now() - record.savedAt > TTL_MS) {
      clearSession();
      return null;
    }
    return record.session;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  localStorage.setItem(KEY, JSON.stringify({ savedAt: Date.now(), session }));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}
