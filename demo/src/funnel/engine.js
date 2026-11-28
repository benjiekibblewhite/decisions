// The engine. Position is DERIVED, never stored:
// current step = first incomplete step in the session's pinned config order.

import { STEPS } from "./registry.js";

export function nextStepId(config, completed) {
  return config.order.find((id) => !completed[id]) ?? null;
}

// Which completions survive a restart into a new config?
// Rule: keep every step up to the first position where the old and new orders
// diverge. Anything completed at/after the divergence is re-done, because the
// meaning of "where the user is" changed there. (In the v1→v2 move, that's the
// offer: a bureau-only offer is invalid once the flow requires cash flow first.)
export function carryForwardOnRestart(oldConfig, newConfig, completed) {
  const firstDivergence = oldConfig.order.findIndex(
    (id, i) => newConfig.order[i] !== id
  );
  const safePrefix =
    firstDivergence === -1
      ? oldConfig.order.length
      : firstDivergence;
  const carried = {};
  for (const id of oldConfig.order.slice(0, safePrefix)) {
    if (completed[id]) carried[id] = completed[id];
  }
  return carried;
}

export function stepMeta(id) {
  return STEPS[id];
}
