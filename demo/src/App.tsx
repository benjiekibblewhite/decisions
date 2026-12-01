import { useEffect, useState } from "react";
import { FLOW_CONFIGS } from "./funnel/configs";
import { STEPS } from "./funnel/registry";
import { nextStepId, carryForwardOnRestart } from "./funnel/engine";
import { loadSession, saveSession, clearSession } from "./state/service";
import StepScreen from "./components/StepScreen";
import ControlPanel from "./components/ControlPanel";
import type {
  FlowConfig,
  FlowVersionId,
  SessionState,
  StepId,
  StepOutput,
} from "./types";

export default function App() {
  // Platform state: which config new sessions get. Simulates remote config.
  const [platformVersionId, setPlatformVersionId] =
    useState<FlowVersionId>("v1");
  const [session, setSession] = useState<SessionState | null>(() =>
    loadSession()
  );

  useEffect(() => {
    if (session) saveSession(session);
  }, [session]);

  const newApplicant = () => {
    clearSession();
    const config = FLOW_CONFIGS[platformVersionId];
    setSession({
      pinnedConfig: config,
      completed: {},
      restarted: false,
      startedAt: Date.now(),
    });
  };

  const completeStep = (stepId: StepId, output: StepOutput) => {
    setSession((s) =>
      s
        ? {
            ...s,
            completed: {
              ...s.completed,
              [stepId]: {
                stepVersion: STEPS[stepId].version,
                output,
                at: Date.now(),
              },
            },
          }
        : s
    );
  };

  // Sunset: force users on the old version into the new one on return.
  // Derivation handles the rest — but first, carry forward only the facts
  // that are still valid, and tell the user what happened.
  const applySunset = () => {
    if (!session) return;
    const newConfig = FLOW_CONFIGS[platformVersionId];
    const carried = carryForwardOnRestart(
      session.pinnedConfig,
      newConfig,
      session.completed
    );
    setSession({
      ...session,
      pinnedConfig: newConfig,
      completed: carried,
      restarted: true,
    });
  };

  const currentStepId = session
    ? nextStepId(session.pinnedConfig, session.completed)
    : null;
  const totalSteps = session ? session.pinnedConfig.order.length : 0;

  return (
    <div className="layout">
      <header className="topbar">
        <h1>Fig Funnel Demo</h1>
        <p className="tagline">
          Modular steps · config-driven order · state resumption · version
          pinning
        </p>
      </header>

      <main className="columns">
        <section className="funnel" aria-label="Applicant funnel">
          {!session && (
            <div className="card empty">
              <h2>No active application</h2>
              <p>
                Use the harness on the right to start a new applicant under the
                platform's current flow version.
              </p>
            </div>
          )}

          {session && session.restarted && (
            <div className="card notice" role="status">
              <h2>Welcome back!</h2>
              <p>
                Our process has changed since you started with us, and we may
                need you to provide some information again. Everything we still
                have —
                {Object.keys(session.completed).length
                  ? ` ${(Object.keys(session.completed) as StepId[])
                      .map((id) => STEPS[id].title)
                      .join(", ")} —`
                  : " unfortunately nothing —"}{" "}
                has been carried over for you.
              </p>
              <button
                onClick={() => setSession({ ...session, restarted: false })}
              >
                Got it — continue
              </button>
            </div>
          )}

          {session && !session.restarted && (
            <>
              <ProgressBar
                config={session.pinnedConfig}
                completed={session.completed}
                currentStepId={currentStepId}
              />
              {currentStepId ? (
                <StepScreen
                  key={currentStepId}
                  stepId={currentStepId}
                  completed={session.completed}
                  onComplete={completeStep}
                />
              ) : (
                <div className="card success" role="status">
                  <h2>Application complete</h2>
                  <p>All {totalSteps} steps finished. Decision: approved.</p>
                </div>
              )}
              <p className="resume-hint">
                Walk away at any point — refresh this page to simulate coming
                back later. Your place is restored from (simulated) server
                state.
              </p>
            </>
          )}

          {session && (
            <details className="state-dump">
              <summary>Session state (what the "server" holds)</summary>
              <pre>{JSON.stringify(session, null, 2)}</pre>
            </details>
          )}
        </section>

        <ControlPanel
          platformVersionId={platformVersionId}
          setPlatformVersionId={setPlatformVersionId}
          session={session}
          onNewApplicant={newApplicant}
          onSunset={applySunset}
          sunsetLabel={
            session && session.pinnedConfig.id !== platformVersionId
              ? `Sunset ${session.pinnedConfig.id} → ${platformVersionId} (force restart)`
              : null
          }
          onReset={() => {
            clearSession();
            setSession(null);
          }}
        />
      </main>
    </div>
  );
}

interface ProgressBarProps {
  config: FlowConfig;
  completed: SessionState["completed"];
  currentStepId: StepId | null;
}

function ProgressBar({ config, completed, currentStepId }: ProgressBarProps) {
  return (
    <ol className="progress">
      {config.order.map((id) => {
        const done = !!completed[id];
        const current = id === currentStepId;
        return (
          <li
            key={id}
            className={done ? "done" : current ? "current" : "pending"}
            aria-current={current ? "step" : undefined}
          >
            {STEPS[id].title}
          </li>
        );
      })}
    </ol>
  );
}
