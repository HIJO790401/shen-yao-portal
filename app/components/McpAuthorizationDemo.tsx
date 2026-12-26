"use client";

import { useState } from "react";
import { initialDemoState, simulateOperation, type DemoGrant, type DemoToken, type DemoResult, type DemoVerdict } from "../mcp-authorization-demo";
import styles from "./mcp-authorization-demo.module.css";

const reasons: Record<DemoVerdict, readonly [string, string]> = {
  INVALID_TOKEN: ["沒有有效的合成存取憑證；不進入操作檢查。", "No valid sample access token; operation review is not reached."],
  INSUFFICIENT_SCOPE: ["這次合成憑證的範圍不足；不執行。", "The sample token lacks the required scope; no execution."],
  OWNER_REVIEW: ["範圍符合，但缺這一次具名操作授權；等待授權主體裁決。", "Scope matches, but the named grant for this operation is missing; await the responsible subject."],
  COMMITTED: ["合成操作條件齊全；在此模擬中讀取一次固定資料。", "The sample operation conditions are satisfied; read the fixed sample once in this simulation."],
  VOID: ["同一份合成許可已使用；不再產生第二次讀取。", "This sample grant has already been used; no second read is produced."],
};

export function McpAuthorizationDemo({ locale }: { locale: "zh" | "en" }) {
  const en = locale === "en";
  const t = (zh: string, english: string) => en ? english : zh;
  const [token, setToken] = useState<DemoToken>("missing");
  const [grant, setGrant] = useState<DemoGrant>("missing");
  const [history, setHistory] = useState<DemoResult[]>([]);
  const latest = history.at(-1);
  const state = latest?.state ?? initialDemoState();
  const run = () => setHistory(previous => [...previous, simulateOperation(previous.at(-1)?.state ?? initialDemoState(), token, grant)]);
  const reset = () => { setHistory([]); setToken("missing"); setGrant("missing"); };

  return <section className={styles.lab} aria-label={t("合成操作閘門", "Synthetic operation gate")}>
    <div className={styles.workflow}>
      <div className={styles.step}><span>01</span><h2>{t("範圍授權", "Scope authorization")}</h2><p>{t("OAuth 存取範圍", "OAuth access scope")}</p></div>
      <div className={styles.step}><span>02</span><h2>{t("本次具名授權", "Named operation grant")}</h2><p>{t("操作級責任判定", "Operation-level responsibility")}</p></div>
      <div className={styles.step}><span>03</span><h2>{t("受控唯讀操作", "Controlled read-only action")}</h2><p>{t("只產生合成結果", "Synthetic result only")}</p></div>
    </div>
    <div className={styles.columns}>
      <div className={styles.panel}>
        <h2>{t("設定本次請求", "Configure the request")}</h2>
        <label htmlFor="mcp-demo-token">{t("合成 Token 狀態", "Sample token status")}</label>
        <select id="mcp-demo-token" value={token} onChange={event => setToken(event.target.value as DemoToken)}>
          <option value="missing">{t("無有效 Token", "No valid token")}</option>
          <option value="insufficient">{t("Token 有效，範圍不足", "Valid token, insufficient scope")}</option>
          <option value="scoped">{t("Token 有效，範圍符合", "Valid token, matching scope")}</option>
        </select>
        <label htmlFor="mcp-demo-grant">{t("本次具名授權（僅設定合成狀態）", "Named grant (sample state only)")}</label>
        <select id="mcp-demo-grant" value={grant} onChange={event => setGrant(event.target.value as DemoGrant)}>
          <option value="missing">{t("未提供", "Not provided")}</option>
          <option value="provided">{t("合成授權齊全", "Sample grant provided")}</option>
        </select>
        <dl className={styles.request}><div><dt>{t("合成主體", "Sample subject")}</dt><dd>synthetic-bearer-001</dd></div><div><dt>{t("固定操作", "Fixed action")}</dt><dd>{t("讀取報表 A（唯讀）", "Read report A (read-only)")}</dd></div><div><dt>{t("許可狀態", "Grant state")}</dt><dd>{state.used ? t("已使用", "Used") : t("尚未使用", "Unused")}</dd></div></dl>
        <div className={styles.actions}><button type="button" onClick={run}>{t("提交合成請求", "Submit sample request")}</button><button type="button" onClick={reset}>{t("重置演示", "Reset simulation")}</button></div>
        <p className={styles.hint}>{t("先選擇憑證及授權狀態，再提交。成功後保持選項不變，再提交一次，查看重複操作結果。", "Choose a token and grant, then submit. After a successful read, submit again without changing the selection to see the repeat outcome.")}</p>
      </div>
      <div className={styles.panel} aria-live="polite" aria-atomic="true">
        <h2>{t("判定與效果", "Decision and effect")}</h2>
        {latest ? <>
          <div className={`${styles.status} ${latest.verdict === "COMMITTED" ? styles.pass : styles.stop}`}><strong>{latest.verdict}</strong><span>{t("模擬 HTTP", "Simulated HTTP")} {latest.http}</span></div>
          <p>{reasons[latest.verdict][en ? 1 : 0]}</p>
          <dl className={styles.request}><div><dt>{t("模擬事件", "Simulation event")}</dt><dd>{latest.event}</dd></div><div><dt>{t("本次資料輸出", "This request’s output")}</dt><dd>{latest.effect ?? t("無", "None")}</dd></div><div><dt>{t("演示總讀取次數", "Simulation read count")}</dt><dd>{state.executions}</dd></div></dl>
        </> : <p className={styles.hint}>{t("尚未提交請求；這裡會顯示判定、原因與唯讀結果。", "No request submitted yet. The decision, reason and read-only result will appear here.")}</p>}
        <p className={styles.disclosure}>{t("事件編號僅用於本頁回放，不是密碼學簽章、伺服器收據或真實 HTTP 回應。", "Event IDs are for this page's replay only; they are not cryptographic signatures, server receipts or actual HTTP responses.")}</p>
      </div>
    </div>
    <div className={styles.panel}>
      <h2>{t("本頁合成回放紀錄", "Local simulation replay")}</h2>
      <p className={styles.hint}>{t("紀錄只存在本次頁面，重新整理或重置即清除。", "Events exist only in this page session; reload or reset clears them.")}</p>
      {history.length ? <ol className={styles.log}>{[...history].reverse().map(row => <li key={row.event}><span>{row.event}</span><b>{row.verdict}</b><span>HTTP {row.http} · {row.effect ? t("讀取 1 次", "One read") : t("零次讀取", "Zero reads")}</span></li>)}</ol> : <p>{t("目前沒有事件。", "No events yet.")}</p>}
    </div>
  </section>;
}
