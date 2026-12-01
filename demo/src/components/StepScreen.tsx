import { useState } from "react";
import { STEPS } from "../funnel/registry";
import type { SessionState, StepId, StepOutput } from "../types";

interface StepScreenProps {
  stepId: StepId;
  completed: SessionState["completed"];
  onComplete: (stepId: StepId, output: StepOutput) => void;
}

export default function StepScreen({
  stepId,
  completed,
  onComplete,
}: StepScreenProps) {
  const step = STEPS[stepId];
  const [form, setForm] = useState<Record<string, string>>({});

  if (step.kind === "offer") {
    const hasCashFlow = !!completed["cash-flow"];
    return (
      <div className="card step">
        <h2>{step.title}</h2>
        <p className="subtitle">{step.subtitle}</p>
        <div className="offer-card">
          <span className="apr">19.99% APR</span>
          <span className="basis">
            {hasCashFlow ? "Based on bureau + cash flow" : "Based on bureau only"}
          </span>
        </div>
        <p className="fine-print">
          Same step, different output — the offer derives its data basis from
          what exists in the completed-set when it's reached. Nothing about the
          step itself changed position.
        </p>
        <button
          onClick={() =>
            onComplete(stepId, {
              apr: "19.99%",
              basis: hasCashFlow ? "bureau+cashflow" : "bureau",
            })
          }
        >
          Accept offer
        </button>
      </div>
    );
  }

  if (step.kind === "flinks") {
    return (
      <div className="card step">
        <h2>{step.title}</h2>
        <p className="subtitle">{step.subtitle}</p>
        <div
          className="fake-widget"
          role="group"
          aria-label="Simulated Flinks Connect widget"
        >
          <p className="widget-header">Flinks Connect (simulated)</p>
          <select defaultValue="bmo" aria-label="Choose your institution">
            <option value="bmo">BMO</option>
            <option value="td">TD</option>
            <option value="rbc">RBC</option>
            <option value="desjardins">Desjardins</option>
          </select>
          <button
            onClick={() =>
              onComplete(stepId, {
                loginId: "sim-login-123",
                institution: "bmo",
              })
            }
          >
            Connect my bank
          </button>
        </div>
      </div>
    );
  }

  if (step.kind === "form") {
    return (
      <form
        className="card step"
        onSubmit={(e) => {
          e.preventDefault();
          onComplete(stepId, { ...form });
        }}
      >
        <h2>{step.title}</h2>
        <p className="subtitle">{step.subtitle}</p>
        {step.fields.map((f) => (
          <label key={f.name}>
            {f.label}
            <input
              value={form[f.name] ?? ""}
              placeholder={f.placeholder}
              onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
              required
            />
          </label>
        ))}
        <button type="submit">Continue</button>
      </form>
    );
  }

  if (step.kind === "decision") {
    const connected = !!completed["flinks-connect"];
    return (
      <div className="card step">
        <h2>{step.title}</h2>
        <p className="subtitle">{step.subtitle}</p>
        <p>
          {connected
            ? "Bank connection on file — funds can be disbursed."
            : "Note: no bank connection yet — funds cannot be disbursed until the account is connected (mirrors the production flag)."}
        </p>
        <button onClick={() => onComplete(stepId, { approved: true })}>
          Finalize booking
        </button>
      </div>
    );
  }

  // Generic action step
  return (
    <div className="card step">
      <h2>{step.title}</h2>
      <p className="subtitle">{step.subtitle}</p>
      <button onClick={() => onComplete(stepId, step.output)}>
        {step.actionLabel}
      </button>
    </div>
  );
}
