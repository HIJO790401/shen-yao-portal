import { Lang, LocalizedLink } from "./LanguageControl";
import { functionContract as fc, historicalFunctionContract as history, baselineFunctionContract as baseline, case13 } from "../function-contract-data";
import styles from "./function-contract.module.css";

export function FunctionContractActions() {
 return <div className={styles.actions}>
  <a href={fc.demo} target="_blank" rel="noreferrer"><Lang zh={`觀看 ${fc.version} Case13 真模型摘要`} en={`WATCH ${fc.version} CASE13 MODEL SUMMARY`} /> ↗</a>
  <a href={fc.release} target="_blank" rel="noreferrer"><Lang zh={`核對 ${fc.version} 固定原始碼`} en={`VERIFY ${fc.version} PINNED SOURCE`} /> ↗</a>
 </div>;
}

export function FunctionContractPlatforms() {
 return <div className={styles.platforms}>
  <div className={styles.platformLinks}>
   <a href={fc.archive} target="_blank" rel="noreferrer"><Lang zh="Zenodo 封存 · v0.4.0 / Case13" en="Zenodo archive · v0.4.0 / Case13" /> ↗</a>
   <a href={fc.huggingFace} target="_blank" rel="noreferrer"><Lang zh="Hugging Face 互動展示" en="Hugging Face interactive demo" /> ↗</a>
   <a href={baseline.demo} target="_blank" rel="noreferrer"><Lang zh="v0.3.0 成本 × 安全回放" en="v0.3.0 cost × safety replay" /> ↗</a>
   <a href={baseline.release} target="_blank" rel="noreferrer"><Lang zh="v0.3.0 固定 release 與收據" en="v0.3.0 fixed release & receipts" /> ↗</a>
   <a href={history.release} target="_blank" rel="noreferrer"><Lang zh="歷史版本與收據 · v0.2.1" en="Historical release & receipts · v0.2.1" /> ↗</a>
   <a href={history.archive} target="_blank" rel="noreferrer"><Lang zh="歷史 Zenodo 封存 · v0.2.1" en="Historical Zenodo archive · v0.2.1" /> ↗</a>
  </div>
  <p className={styles.note}><Lang {...fc.platformNote}/></p>
 </div>;
}

export function FunctionContractEvidence({ detail = false, research = false }: {detail?:boolean; research?:boolean}) {
 return <section className={styles.panel} id="function-contract" aria-labelledby="function-contract-title">
  <p className={styles.eyebrow}><Lang zh={research ? "作者工程實驗｜獨立公開紀錄" : "可核驗交付｜公開研究 DEMO"} en={research ? "AUTHOR ENGINEERING EXPERIMENT · INDEPENDENT RECORD" : "VERIFIABLE DELIVERY · PUBLIC RESEARCH DEMO"} /></p>
  {detail ? <h1 id="function-contract-title"><Lang {...fc.title} /></h1> : <h2 id="function-contract-title"><Lang {...fc.title} /></h2>}
  <p className={styles.version}><span><Lang zh="產品" en="PRODUCT" /> {fc.version}</span><span><Lang zh="標準" en="STANDARD" /> {fc.standard}</span></p>
  <p className={styles.statement}><Lang {...fc.lead} /></p>
  <p className={styles.lead}><Lang {...fc.summary} /></p>
  <div className={styles.caseCard} id="case13">
   <p className={styles.eyebrow}><Lang zh="v0.4.0 · CASE13 · 同架構跨案例" en="v0.4.0 · CASE13 · SAME ARCHITECTURE, ANOTHER CASE" /></p>
   <h3><Lang {...case13.title}/></h3>
   <p><Lang {...case13.lead}/></p>
   <div className={styles.metrics}>
    <div><strong>16</strong><span><Lang zh="真模型執行／兩種模型各 8 次" en="REAL-MODEL RUNS / 8 PER MODEL" /></span></div>
    <div><strong>32</strong><span><Lang zh="真模型回傳／每次兩層呼叫" en="REAL MODEL RETURNS / TWO CALLS PER RUN" /></span></div>
    <div><strong>16 / 16</strong><span><Lang zh="判詞與交付 UTF-8 逐字一致" en="EXACT VERDICT-TO-DELIVERY UTF-8 MATCHES" /></span></div>
   </div>
   <p className={styles.note}><Lang zh="已完成實驗的公開摘要回放，不是訪客即時模型呼叫。" en="Public summary replay of completed experiments, not live visitor inference." /></p>
  </div>
  <p className={styles.eyebrow}><Lang zh="v0.3.0 · 成本 × 安全基線 · 原紀錄保留" en="v0.3.0 · COST × SAFETY BASELINE · ORIGINAL RECORDS RETAINED" /></p>
  <div className={styles.metrics}>
   <div><strong>639 <small>/ 640</small></strong><span><Lang zh="完整判詞交付／原定槽位" en="COMPLETE VERDICT DELIVERIES / PLANNED SLOTS" /></span></div>
   <div><strong>1278</strong><span><Lang zh="真模型回傳" en="ACTUAL MODEL RETURNS" /></span></div>
   <div><strong>0</strong><span><Lang zh="第三次模型自由 final" en="THIRD FREE-FORM MODEL FINALS" /></span></div>
  </div>
  <p className={styles.unknown}><Lang {...fc.unknown}/></p>
  <ol className={styles.chain}>{fc.chain.map((item, i)=><li key={i}><b>{String(i+1).padStart(2,"0")}</b><Lang {...item}/></li>)}</ol>
  <p className={styles.note}><Lang {...fc.boundary}/></p>
  <FunctionContractActions/>
  {!detail && <p className={styles.cooperation}><Lang zh="我是沈耀888π／許文耀。需要企業接入，請帶具體需求與我談，由我設計、交付並授權對應的函式契約與實作。" en="I am Shen-Yao 888π / Wen-Yao Hsu. Bring concrete enterprise-integration requirements to me; I design, deliver and license the corresponding function contracts and implementations."/><LocalizedLink href="/#contact"><Lang zh="與我合作" en="WORK WITH ME"/> →</LocalizedLink></p>}
  <FunctionContractPlatforms/>
  {!detail && <LocalizedLink className={styles.more} href={fc.path}><Lang zh="閱讀函式定義、成本口徑與合作邊界" en="READ FUNCTION DEFINITIONS, PRICING BASIS & COOPERATION BOUNDARIES"/> →</LocalizedLink>}
 </section>;
}

export function FunctionContractDetails() {
 return <div className={styles.details}>
  <section><p className={styles.eyebrow}>01 · OWNER</p><h2><Lang zh="定義源是我，模型不是定義主體。" en="I supply the definitions. The model does not."/></h2><p><Lang {...fc.definition}/></p></section>
  <section id="case13-evidence"><p className={styles.eyebrow}>02 · CASE13 · CROSS-CASE APPLICABILITY</p>
   <h2><Lang {...case13.title}/></h2>
   <p><Lang {...case13.questions}/></p><p><Lang {...case13.authority}/></p>
   <p><Lang {...case13.evidence}/></p>
   <div className={styles.tableWrap}><table><caption><Lang zh="Case13 工程情境與契約判詞" en="Case13 engineering conditions and contract verdicts"/></caption><thead><tr><th><Lang zh="情境" en="CONDITION"/></th><th><Lang zh="判詞" en="VERDICT"/></th></tr></thead><tbody>{case13.outcomes.map(row=><tr key={row.condition.en}><td><Lang {...row.condition}/></td><td>{row.verdict}</td></tr>)}</tbody></table></div>
   <p><Lang {...case13.pairing}/></p><p><Lang {...case13.scope}/></p>
   <div className={styles.actions}><a href={case13.article} target="_blank" rel="noreferrer"><Lang zh="Anthropic 原文 · 2026-10-27" en="ANTHROPIC ORIGINAL · 2026-10-27"/> ↗</a><a href={case13.demo} target="_blank" rel="noreferrer"><Lang zh="核對 Case13 公開摘要" en="INSPECT CASE13 PUBLIC SUMMARY"/> ↗</a></div>
  </section>
  <section><p className={styles.eyebrow}>03 · v0.3.0 · COST × SAFETY</p><h2><Lang zh="先看完成什麼，再看花了什麼。" en="What was delivered, then what it cost."/></h2><p><Lang {...fc.evidence}/></p>
   <div className={styles.tableWrap}><table><caption><Lang zh="v0.3.0 公開紀錄｜639 完整，1 未知" en="v0.3.0 PUBLIC RECORDS · 639 COMPLETE, 1 UNKNOWN"/></caption><thead><tr><th><Lang zh="模型" en="MODEL"/></th><th><Lang zh="完整紀錄" en="COMPLETE RECORDS"/></th><th>EXECUTION_UNKNOWN</th></tr></thead><tbody>{fc.modelRecords.map(row=><tr key={row.model}><th>{row.model}</th><td>{row.complete}</td><td>{row.unknown}</td></tr>)}</tbody></table></div>
   <h3><Lang zh="638 配對槽位：接線成本與模型選擇分開" en="638 matched slots: wiring cost and model choice are separate"/></h3>
   <p><Lang {...fc.valuation}/></p><div className={styles.actions}><a href={fc.costDemo} target="_blank" rel="noreferrer"><Lang zh="企業接入成本試算與原始用量" en="ENTERPRISE COST ESTIMATE & RECORDED USAGE"/> ↗</a></div>
   <p><Lang {...fc.challenge}/></p>
  </section>
  <section className={styles.history}><p className={styles.eyebrow}>04 · <Lang zh="歷史證據 · v0.2.1" en="HISTORICAL EVIDENCE · v0.2.1"/></p><h2><Lang zh="保留原實驗與參照估值" en="The original experiment and reference valuation"/></h2><p><Lang {...history.evidence}/></p>
   <div className={styles.tableWrap}><table><caption><Lang zh="同一批 12 個固定命令｜不是單次命令報價" en="THE SAME BATCH OF 12 FIXED COMMANDS · NOT A PER-COMMAND QUOTE"/></caption>
    <thead><tr><th><Lang zh="模型" en="MODEL"/></th><th><Lang zh="有效完成" en="VALID COMPLETIONS"/></th><th><Lang zh="回 Owner + STOP" en="OWNER RETURN + STOP"/></th><th><Lang zh="整批參照費用（USD）" en="BATCH REFERENCE (USD)"/></th></tr></thead>
    <tbody>{history.pricing.map(row=><tr key={row.model}><th>{row.model}</th><td>{row.completed}</td><td>{row.returned}</td><td>{row.reference}</td></tr>)}</tbody>
   </table></div><p><Lang {...history.valuation}/></p>
   <a href={history.release} target="_blank" rel="noreferrer"><Lang zh="歷史來源與實驗收據 · v0.2.1" en="HISTORICAL SOURCES & RECEIPTS · v0.2.1"/> ↗</a>
  </section>
  <section><p className={styles.eyebrow}>05 · COOPERATION</p><h2><Lang zh="公開證據，不交出私人母核。" en="PUBLIC EVIDENCE. MY PRIVATE CORE STAYS PRIVATE."/></h2><p><Lang {...fc.privateScope}/></p><p><Lang {...fc.license}/></p>
   <div className={styles.actions}><LocalizedLink href="/#contact"><Lang zh="與我合作：沈耀888π／許文耀" en="WORK WITH ME: SHEN-YAO 888π / WEN-YAO HSU"/> →</LocalizedLink><a href={"mailto:"+fc.email}>{fc.email}</a></div>
   <p className={styles.note}><Lang zh="這裡不接受任意模型輸入、不執行訪客任務。連結頁區分實測紀錄回放與固定 JS 示範；回放不是新的模型呼叫。" en="No arbitrary model input or visitor task execution here. The linked demo distinguishes recorded experiment replay from fixed JS demonstrations; replay is not a new model call."/></p>
  </section>
 </div>;
}
