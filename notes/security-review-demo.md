# Security Review — Funnel Demo & Production Implications

> Reviewed 2026-11-28 at Benjie's request (PII in the demo: full name, DOB).
> Scope: `demo/src/**`. Dependency scan: `npm audit` → 0 vulnerabilities.
> Findings are rated for **production**; the demo's localStorage stand-in inherits
> them by design, and each finding names what production must do instead.

## Findings

### High

1. **PII at rest in browser storage, unencrypted, indefinite.**
   Name + DOB sit in `localStorage` with no expiry and no protection — readable by any
   script on the origin, surviving abandoned sessions.
   - *Demo fix applied:* 24h TTL in `state/service.js` (abandoned applications expire —
     this also demonstrates the retention promise from
     `notes/cx-trust-cognitive.md`).
   - *Production:* the client holds an **opaque session token only**; PII lives
     server-side, encrypted at rest, with retention policy enforcement.

2. **Client-side state is user-mutable — completions and outputs are forgeable.**
   The demo's "server" is localStorage, so a user can edit their completed-set (skip
   steps, inject outputs). Trivially broken in the demo, catastrophic in prod.
   - *Production:* state is **server-authoritative**. The client's copy is advisory;
     the server re-validates every completion and never trusts client-sent outputs
     (Flinks data comes from Flinks' API server-side, keyed by `loginId` — never from
     the browser).

3. **No re-authentication for resume.**
   Possession of the device = ability to resume the application and view the PII in it.
   - *Production:* resume must re-authenticate — e.g., magic link or emailed code,
     which composes naturally with the reminder-email design (the reminder email *is*
     the re-auth channel).

### Medium

4. **`loginId` simulated in client state.**
   Flinks' docs are explicit: `loginId` must be stored securely server-side, never
   public. Demo only — production must not carry it in the client session at all.
   *(Note the parallel with the Flinks demo wrapper putting PII in the iframe `tag`
   query param — `notes/flinks-demo-a11y.md`: pass reference data via server-issued
   tokens, not URLs.)*

5. **Flinks `postMessage` events need origin validation.**
   The integration listens for JS events from the iframe. Without checking
   `event.origin` against Flinks' domain, a malicious frame or injected script could
   forge a "connection complete" event and advance the funnel.
   - *Production:* validate origin on every Flinks event; treat events as hints,
     confirmed server-side via the API. This belongs in the embedding contract
     (`notes/flinks-demo-a11y.md`).

6. **Analytics/event log must be redacted.**
   The event-log design records step completions. If outputs ever ride along, PII
   leaks into the analytics pipeline and every downstream system.
   - *Production:* step-level events only (id, version, timestamp, duration); field
     values never leave the transactional store.

### Low / verified OK

7. **XSS surface:** no `dangerouslySetInnerHTML`/`innerHTML`/`eval` anywhere; all
   rendering goes through React escaping. Clean.
8. **No PII in URLs/query strings** in the demo. Keep it that way in prod.
9. **Dependencies:** React + Vite only; `npm audit` clean.
10. **CSP / iframe sandboxing** — production item: `sandbox`/`allow` attributes on the
    Flinks iframe, a Content-Security-Policy with explicit `frame-src`/`connect-src`,
    and `frame-ancestors` on Fig's pages. Not demo-relevant, must be in the production
    integration checklist.

## Production checklist this produces

- Server-authoritative funnel state; client holds an opaque token only
- Re-auth on resume (magic link/email code via the reminder channel)
- `loginId` never in the client; Flinks data fetched server-side
- `event.origin` validation on all Flinks iframe events
- Analytics redacted to step-level events
- Retention TTL on abandoned applications (the promise, implemented)
- CSP + iframe sandboxing in the embedding contract

## Verdict

Safe to demo. The demo's PII handling is knowingly simplified and now time-bounded;
the six production items above are the real deliverable — they're exactly the kind of
answer expected when a senior front-end engineer is asked "what about the PII in this
funnel?"
