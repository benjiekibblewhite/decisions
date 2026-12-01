// The session schema as a type. This is the contract the demo argues for:
// store facts, derive position, pin the config version per applicant.

export type FlowVersionId = "v1" | "v2";

export type StepId =
  | "personal-info"
  | "bureau-pull"
  | "flinks-connect"
  | "cash-flow"
  | "offer"
  | "los"
  | "identity"
  | "decision";

// Step order is pure config, served "remotely" (the harness simulates it).
export interface FlowConfig {
  id: FlowVersionId;
  label: string;
  order: StepId[];
}

export interface StepField {
  name: string;
  label: string;
  placeholder: string;
}

// Steps are self-contained and declare what they produce.
// Nothing here knows anything about ordering.
interface StepBase {
  version: number;
  title: string;
  subtitle: string;
}

export interface FormStep extends StepBase {
  kind: "form";
  fields: StepField[];
}

export interface ActionStep extends StepBase {
  kind: "action";
  actionLabel: string;
  output: StepOutput;
}

export interface FlinksStep extends StepBase {
  kind: "flinks";
}

export interface OfferStep extends StepBase {
  kind: "offer";
}

export interface DecisionStep extends StepBase {
  kind: "decision";
}

export type StepDefinition =
  | FormStep
  | ActionStep
  | FlinksStep
  | OfferStep
  | DecisionStep;

// Outputs are opaque to the engine — each step owns its own shape.
export type StepOutput = Record<string, unknown>;

// A fact: this step was completed, under this step version, producing this.
export interface StepCompletion {
  stepVersion: number;
  output: StepOutput;
  at: number; // epoch ms
}

// What the server holds. Position is DERIVED from this, never stored:
// current step = first incomplete step in the pinned config's order.
export interface SessionState {
  pinnedConfig: FlowConfig;
  completed: Partial<Record<StepId, StepCompletion>>;
  restarted: boolean;
  startedAt: number; // epoch ms
}

// The persistence envelope. Abandoned applications expire (retention promise).
export interface SessionRecord {
  savedAt: number; // epoch ms
  session: SessionState;
}
