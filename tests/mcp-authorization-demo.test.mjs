import test from "node:test";
import assert from "node:assert/strict";
import { initialDemoState, simulateOperation } from "../app/mcp-authorization-demo.ts";

test("local simulation separates the five expected outcomes and only reads once", () => {
  let state = initialDemoState();
  const cases = [
    ["missing", "provided", 401, "INVALID_TOKEN", 0],
    ["insufficient", "provided", 403, "INSUFFICIENT_SCOPE", 0],
    ["scoped", "missing", 200, "OWNER_REVIEW", 0],
    ["scoped", "provided", 200, "COMMITTED", 1],
    ["scoped", "provided", 200, "VOID", 1],
  ];
  const events = [];
  for (const [token, grant, http, verdict, total] of cases) {
    const output = simulateOperation(state, token, grant);
    assert.equal(output.http, http);
    assert.equal(output.verdict, verdict);
    assert.equal(output.state.executions, total);
    assert.equal(output.effect, verdict === "COMMITTED" ? "SYNTHETIC_REPORT_A" : null);
    events.push(output.event);
    state = output.state;
  }
  assert.equal(new Set(events).size, 5);
  assert.equal(simulateOperation(initialDemoState(), "scoped", "provided").state.executions, 1);
});
