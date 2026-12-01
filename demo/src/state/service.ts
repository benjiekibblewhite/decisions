// Simulated server-side state service. The interface is what matters:
// swap the localStorage implementation for fetch() calls against a real API
// and nothing else in the app changes.

import type { SessionRecord, SessionState } from "../types";

const KEY = "fig-funnel-demo-session";
// Abandoned-application data must not live forever (see the retention promise
// in notes/cx-trust-cognitive.md). 24h TTL for the demo.
const TTL_MS = 24 * 60 * 60 * 1000;

function isSessionRecord(value: unknown): value is SessionRecord {
  const record = value as SessionRecord;
  return (
    !!record &&
    typeof record.savedAt === "number" &&
    !!record.session &&
    !!record.session.pinnedConfig &&
    typeof record.session.startedAt === "number"
  );
}

export function loadSession(): SessionState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const record: unknown = JSON.parse(raw);
    if (!isSessionRecord(record)) return null;
    if (Date.now() - record.savedAt > TTL_MS) {
      clearSession();
      return null;
    }
    return record.session;
  } catch {
    return null;
  }
}

export function saveSession(session: SessionState): void {
  const record: SessionRecord = { savedAt: Date.now(), session };
  localStorage.setItem(KEY, JSON.stringify(record));
}

export function clearSession(): void {
  localStorage.removeItem(KEY);
}
