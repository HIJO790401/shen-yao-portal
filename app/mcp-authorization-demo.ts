// Public educational simulation only. None of these labels are credentials,
// signatures, actual HTTP responses or permissions outside this component.
export type DemoToken = "missing" | "insufficient" | "scoped";
export type DemoGrant = "missing" | "provided";
export type DemoVerdict = "INVALID_TOKEN" | "INSUFFICIENT_SCOPE" | "OWNER_REVIEW" | "COMMITTED" | "VOID";

export type DemoState = { used: boolean; executions: number; sequence: number };
export type DemoResult = {
  http: 200 | 401 | 403;
  verdict: DemoVerdict;
  stage: "oauth" | "operation" | "execution";
  effect: string | null;
  event: string;
  state: DemoState;
};

export const initialDemoState = (): DemoState => ({ used: false, executions: 0, sequence: 0 });

export function simulateOperation(state: DemoState, token: DemoToken, grant: DemoGrant): DemoResult {
  const next = { ...state, sequence: state.sequence + 1 };
  const event = `SIM-${String(next.sequence).padStart(3, "0")}`;
  const result = (http: DemoResult["http"], verdict: DemoVerdict, stage: DemoResult["stage"], effect: string | null = null): DemoResult => ({ http, verdict, stage, effect, event, state: next });
  if (token === "missing") return result(401, "INVALID_TOKEN", "oauth");
  if (token === "insufficient") return result(403, "INSUFFICIENT_SCOPE", "oauth");
  if (grant !== "provided") return result(200, "OWNER_REVIEW", "operation");
  if (next.used) return result(200, "VOID", "operation");
  next.used = true;
  next.executions += 1;
  return result(200, "COMMITTED", "execution", "SYNTHETIC_REPORT_A");
}
