# Appendix B - Security and PII Checklist

From a security review of the demo (which holds name and date of birth). The demo's simplifications are deliberate and time-bounded; this list is what production must do. This is the answer I expect to give when asked "what about the PII in this funnel?"

## The checklist

- **Server-authoritative funnel state.** The client holds an opaque session token only. Its copy of state is advisory - the server re-validates every completion and never trusts client-sent outputs.
- **PII lives server-side, encrypted at rest,** with retention policy enforced. Nothing sensitive sits in browser storage.
- **Re-authenticate on resume.** Possession of a device shouldn't be enough to resume an application. A magic link or emailed code composes naturally with the reminder-email design - the reminder email *is* the re-auth channel.
- **`loginId` never in the client.** Flinks' docs are explicit: it's stored securely server-side, and Flinks data is fetched server-to-server, keyed by it.
- **Validate `event.origin` on every Flinks iframe event.** Treat iframe events as hints, confirmed server-side via the API. Without origin checks, a forged "connection complete" event could advance the funnel.
- **Analytics redacted to step-level events.** IDs, versions, timestamps, durations - never field values. PII must not leak into the analytics pipeline.
- **Retention TTL on abandoned applications.** This is also the retention promise from the pre-connection screen, implemented: if you don't proceed, your data expires.
- **CSP and iframe sandboxing** in the embedding contract: `sandbox`/`allow` attributes on the Flinks iframe, a Content-Security-Policy with explicit `frame-src`/`connect-src`, and `frame-ancestors` on our pages.
- **No PII in URLs or query strings.** Reference data moves via server-issued tokens, not URL parameters.

## Verified clean in the demo

No XSS surface (all rendering through React escaping, no `innerHTML`/`dangerouslySetInnerHTML`), no PII in URLs, and a clean dependency scan. The demo's browser storage has a 24-hour TTL so abandoned applications expire.
