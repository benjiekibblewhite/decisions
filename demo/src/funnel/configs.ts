// Flow versions: step order is pure config. The engine never hardcodes it.

import type { FlowConfig, FlowVersionId } from "../types";

export const FLOW_CONFIGS: Record<FlowVersionId, FlowConfig> = {
  v1: {
    id: "v1",
    label: "v1 — current flow (Flinks later)",
    order: [
      "personal-info",
      "bureau-pull",
      "offer",
      "los",
      "identity",
      "flinks-connect",
      "cash-flow",
      "decision",
    ],
  },
  v2: {
    id: "v2",
    label: "v2 — future flow (Flinks earlier)",
    order: [
      "personal-info",
      "bureau-pull",
      "flinks-connect",
      "cash-flow",
      "offer",
      "los",
      "identity",
      "decision",
    ],
  },
};
