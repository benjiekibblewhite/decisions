// The step registry: steps are self-contained and declare what they produce.
// Nothing here knows anything about ordering.

import type { StepDefinition, StepId } from "../types";

export const STEPS: Record<StepId, StepDefinition> = {
  "personal-info": {
    version: 1,
    title: "Start Prequalification",
    subtitle: "Personal info (soft check)",
    kind: "form",
    fields: [
      { name: "fullName", label: "Full name", placeholder: "Jordan Tremblay" },
      { name: "dob", label: "Date of birth", placeholder: "1988-06-17" },
    ],
  },
  "bureau-pull": {
    version: 1,
    title: "Bureau Data",
    subtitle: "Soft pull to estimate eligibility (no credit-score impact)",
    kind: "action",
    actionLabel: "Run soft check",
    output: { bureauScore: "Near-prime", source: "TransUnion" },
  },
  "flinks-connect": {
    version: 1,
    title: "Flinks Bank Connection",
    subtitle: "Simulated Flinks Connect widget (hosted iframe in production)",
    kind: "flinks",
  },
  "cash-flow": {
    version: 1,
    title: "Cash Flow",
    subtitle: "Income / NSF / affordability attributes (simulated)",
    kind: "action",
    actionLabel: "Analyze transactions",
    output: { income: "Verified", nsfEvents: 0, affordability: "Strong" },
  },
  offer: {
    version: 1,
    title: "Guaranteed APR Offer",
    subtitle: "Data basis is derived from what exists when this step is reached",
    kind: "offer",
  },
  los: {
    version: 1,
    title: "LOS / Application",
    subtitle: "Full application begins",
    kind: "action",
    actionLabel: "Begin application",
    output: { application: "opened" },
  },
  identity: {
    version: 1,
    title: "Identity Verification (Onfido)",
    subtitle: "KYC / document / liveness (simulated)",
    kind: "action",
    actionLabel: "Verify identity",
    output: { idv: "passed" },
  },
  decision: {
    version: 1,
    title: "Final Decision + Booking",
    subtitle: "Verify → Authorize → Fund",
    kind: "decision",
  },
};
