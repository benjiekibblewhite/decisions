import { FLOW_CONFIGS } from "../funnel/configs";
import type { FlowVersionId, SessionState } from "../types";

// The harness: deliberately outside the "product". This is the remote-config /
// experimentation surface the demo is arguing for.

interface ControlPanelProps {
  platformVersionId: FlowVersionId;
  setPlatformVersionId: (id: FlowVersionId) => void;
  session: SessionState | null;
  onNewApplicant: () => void;
  onSunset: () => void;
  sunsetLabel: string | null;
  onReset: () => void;
}

export default function ControlPanel({
  platformVersionId,
  setPlatformVersionId,
  session,
  onNewApplicant,
  onSunset,
  sunsetLabel,
  onReset,
}: ControlPanelProps) {
  return (
    <aside className="panel" aria-label="Demo harness">
      <h2>Demo harness</h2>
      <p className="panel-note">
        Not part of the product — this is the remote config.
      </p>

      <fieldset>
        <legend>Platform flow version (affects new applicants only)</legend>
        {Object.values(FLOW_CONFIGS).map((c) => (
          <label key={c.id}>
            <input
              type="radio"
              name="version"
              value={c.id}
              checked={platformVersionId === c.id}
              onChange={() => setPlatformVersionId(c.id)}
            />
            {c.label}
          </label>
        ))}
      </fieldset>

      <div className="panel-buttons">
        <button onClick={onNewApplicant}>New applicant</button>
        {sunsetLabel && (
          <button className="danger" onClick={onSunset}>
            {sunsetLabel}
          </button>
        )}
        <button className="ghost" onClick={onReset}>
          Reset session
        </button>
      </div>

      {session && (
        <dl className="session-summary">
          <dt>Pinned version</dt>
          <dd>{session.pinnedConfig.label}</dd>
          <dt>Completed</dt>
          <dd>
            {Object.keys(session.completed).length} /{" "}
            {session.pinnedConfig.order.length}
          </dd>
          <dt>Config change visible?</dt>
          <dd>
            {session.pinnedConfig.id === platformVersionId
              ? "— (same as platform)"
              : "No — user stays on their pinned version"}
          </dd>
        </dl>
      )}
    </aside>
  );
}
