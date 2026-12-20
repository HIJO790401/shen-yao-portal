/** Shared public reference for homepage, product catalogue and research. */
export const historicalFunctionContract = {
 version: "v0.2.1",
 path: "/products/deterministic-function-contract",
 repo: "https://github.com/HIJO790401/SY-Semantic-Firewall-Function-Contract-Demo",
 release: "https://github.com/HIJO790401/SY-Semantic-Firewall-Function-Contract-Demo/releases/tag/v0.2.1",
 demo: "https://hijo790401.github.io/SY-Semantic-Firewall-Function-Contract-Demo/",
 huggingFace: "https://huggingface.co/spaces/Yao888pi/SY-Semantic-Firewall-Function-Contract-Demo",
 archive: "https://doi.org/10.5281/zenodo.23668108",
 platformNote: {zh:"HF：真實紀錄回放與固定 JS 示範，非即時模型。Zenodo：v0.2.1 軟體研究封存，可引用、非同行評審。公開版僅供非商業研究與重現；商用另需書面授權。",en:"HF: recorded experiment replay and fixed JavaScript, not live inference. Zenodo: a citable v0.2.1 software research archive, not peer review. Public release: non-commercial research and reproducibility only; commercial use requires separate written permission."},
 email: "wenyao@silentschool.studio",
 title: {zh:"沈耀語意防火牆｜確定性函式契約 DEMO",en:"Shen-Yao Semantic Firewall | Deterministic Function Contract DEMO"},
 lead: {zh:"我定義函式，模型執行。完成就停，缺定義就回到我。",en:"I define the function. The model executes. Completion stops execution; definition gaps return to me."},
 summary: {zh:"同一批 12 個固定命令、同一驗收：0.6B 與 1.7B 各完成 8 個有效任務；另外 4 個停止或回返，不算完成。生產 Selector 沒有啟動大模型。",en:"The same 12 fixed commands and acceptance criteria: both 0.6B and 1.7B completed 8 valid tasks. Another 4 stopped or returned—not completed tasks. The production selector did not invoke the larger model."},
 boundary: {zh:"有限實驗、真實紀錄回放，不是即時模型服務。公開參照費用不是本機帳單、總運算成本或未來固定報價。",en:"A bounded experiment and replay of recorded runs, not a live model service. Reference prices are not local invoices, total compute costs or fixed future quotes."},
 chain:[
 {zh:"我定義主體、任務與驗收",en:"I define responsibility, task and acceptance"},
 {zh:"引用版本函式與邊界",en:"Reference a versioned function and boundary"},
 {zh:"模型提案 → 一次性 Permit",en:"Model proposal → single-use permit"},
 {zh:"JS 執行 → 驗收收據",en:"JS execution → acceptance receipt"},
 {zh:"完成即 STOP；缺定義回 Owner",en:"STOP on completion; definition gaps return to Owner"}],
 pricing:[
 {model:"Qwen3 · 0.6B",completed:"8 / 8",returned:"2 + 2",reference:"$0.00017350"},
 {model:"Qwen3 · 1.7B",completed:"8 / 8",returned:"2 + 2",reference:"$0.00037030"}],
 definition:{zh:"我是許文耀／沈耀888π，是函式定義、任務邊界與原始判準的提供主體。模型協助實作、執行測試與整理證據，不能替我改寫定義。自然語言可以由我持續定義、修正與驗收而閉合；這裡把已定義條件固定成可引用、可執行的版本函式，不是自然語言對 JSON、Skill 對函式的二分。",en:"I am Wen-Yao Hsu / Shen-Yao 888π, the defining subject supplying functions, task boundaries and original criteria. Models assist implementation, test execution and evidence organization; they do not rewrite my definitions. Natural language can close through my definitions, corrections and acceptance. Here I make defined conditions referenceable and executable as versioned functions—not a natural-language-versus-JSON or skills-versus-functions contest."},
 evidence:{zh:"公開收據記錄 Ollama 0.40.11、CPU、Q4_K_M 的 Qwen3 0.6B／1.7B 固定測試。每個模型都有 8 個有效完成、2 個回 Owner、2 個 STOP；無效命令在派發前擋下，模型與 JS 呼叫都是 0。先核對許可再執行，終態禁止再次執行。",en:"Public receipts record fixed Qwen3 0.6B / 1.7B tests using Ollama 0.40.11, CPU and Q4_K_M. Each model has 8 valid completions, 2 returns to Owner and 2 STOP outcomes. Invalid commands are blocked before dispatch with zero model and JS calls. Authorization precedes execution; terminal states prohibit re-execution."},
 valuation:{zh:"表內是整批 12 個命令：本機實測 Token × 公開 Boardwalk 同名模型參照費率。多出 $0.00019680，新增合格交付 0 項。本機 Q4_K_M 與遠端 bf16 並非相同部署；這是可追溯參照估值，不是付費 API 收據，也不把缺失用量填成零。商業固定報價另依已定義範圍、部署與責任訂約。",en:"Prices cover the entire batch of 12 commands: locally measured tokens × published Boardwalk reference rates for same-named models. The additional $0.00019680 bought 0 additional qualified deliveries. Local Q4_K_M and remote bf16 are different deployments. This is traceable reference valuation, not a paid API receipt; missing usage is not recorded as zero. Commercial fixed prices require an agreed scope, deployment and responsibility contract."},
 challenge:{zh:"少拿參數大小代替交付。你的 Agent 綁定哪一版函式、哪個任務邊界？完成或失效後，哪條可執行規則強制它停？沒有可負責的定義主體、可驗證邊界與停止規則，就交不出這份可核驗的成本與交付承諾。同任務、同驗收，小模型已交付，大模型多收的錢到底買到什麼？拿額外可驗證價值回答，不要拿規模吹。",en:"Stop selling parameter count as delivery. Which versioned function and task boundary binds your Agent? What executable rule forces it to stop on completion or failure? Without an accountable defining subject, verifiable boundaries and stopping rules, you cannot deliver this auditable cost-and-delivery commitment. Same task, same acceptance, smaller model already delivers—what does the larger model’s premium buy? Answer with additional verifiable value, not size."},
 privateScope:{zh:"公開的是有限研究 DEMO，不是我完整能力的上限。真正的商業函式邏輯與私人 Runtime 留在我手上。要跨領域落地，來找我：先明確定義需求、邊界、驗收、責任與合法合約，再談我提供的函式、成本與可重複性。",en:"This finite research DEMO is not the ceiling of my full capability. My commercial function logic and private runtime remain with me. For cross-domain delivery, contact me: define requirements, boundaries, acceptance, responsibility and a lawful contract first; then agree on the functions, costs and reproducibility I provide."},
 license:{zh:"公開程式只授權非商業研究與重現；商用須另取得我的書面授權。複製或引用不等於符合我的函式定義，也不等於我背書。自行部署者承擔其實作、成本、一致性與對外承諾，不轉嫁給沈耀888π／許文耀；依法不得排除的責任不在此限。我接受有明確需求與邊界的合作邀約。",en:"Public code is licensed for non-commercial research and reproduction only; commercial use requires my separate written permission. Copying or citation is not conformance to my function definitions or my endorsement. Independent deployers own their implementation, costs, consistency and external promises; these do not transfer to Shen-Yao 888π / Wen-Yao Hsu, subject to duties that cannot lawfully be excluded. I welcome collaboration with explicit requirements and boundaries."}
} as const;

/** Current public package; the fixed historical experiment above remains independently citable. */
export const baselineFunctionContract = {
 ...historicalFunctionContract,
 version: "v0.3.0",
 standard: "PIG v0.4",
 release: "https://github.com/HIJO790401/SY-Semantic-Firewall-Function-Contract-Demo/releases/tag/v0.3.0",
 demo: "https://hijo790401.github.io/SY-Semantic-Firewall-Function-Contract-Demo/demo/v04/?v=0.3.0",
 costDemo: "https://hijo790401.github.io/SY-Semantic-Firewall-Function-Contract-Demo/demo/v04/?v=0.3.0#cost",
 summary: {
  zh: "我已完成受控本地 PIG v0.4 實作：640 個原定槽位中，639 份完整判詞交付，包含允許與拒絕；1 項 EXECUTION_UNKNOWN 保留未知。公開 Demo 讓你逐案回放真實紀錄，核對函式判詞與最終交付。",
  en: "I implemented controlled local PIG v0.4: 639 complete verdict deliveries across 640 planned slots, including permits and refusals; 1 EXECUTION_UNKNOWN remains unknown. The public Demo lets you replay actual records and compare function verdicts with final delivery.",
 },
 boundary: {
  zh: "公開展示是真收據回放；按下案例不會觸發線上模型。未知回傳不補為成功，缺失用量也不填零。這份有限公開證據不代表我的完整私有架構與函式庫。",
  en: "The public display replays real receipts; playing a case does not trigger an online model. Unknown returns are not filled in as success, and missing usage is not recorded as zero. This bounded evidence is not my complete private architecture or function library.",
 },
 unknown: {
  zh: "1 項 EXECUTION_UNKNOWN：qwen3_0.6b-R03-02。保留原槽位，未補跑成成功；第二次回傳的缺失用量不算零。",
  en: "1 EXECUTION_UNKNOWN: qwen3_0.6b-R03-02. The original slot remains; it was not rerun into success, and missing second-return usage is not counted as zero.",
 },
 platformNote: {
  zh: "HF 為互動展示入口；正式版本與公開收據以 GitHub v0.3.0 為準。下列 v0.2.1 release 與 Zenodo DOI 保留歷史身份，不是新版封存。研究重現與商業使用授權分開。",
  en: "HF is an interactive display channel; GitHub v0.3.0 identifies the fixed release and public receipts. The v0.2.1 release and Zenodo DOI below remain historical references, not a new archive. Research reproduction and commercial usage licensing are separate.",
 },
 chain: [
  {zh:"我定義主體、任務與驗收",en:"I define responsibility, task and acceptance"},
  {zh:"第一次模型回傳 → 入口收據",en:"First model return → entry receipt"},
  {zh:"第二次模型回傳 → 領域呼叫",en:"Second model return → domain call"},
  {zh:"函式完整判詞 → Host 原樣交付",en:"Full function verdict → verbatim Host delivery"},
  {zh:"完成即停；失效無合法後繼",en:"Stop on completion; no lawful successor on invalidity"},
 ],
 evidence: {
  zh: "Qwen3 0.6B 為 319 份完整紀錄加 1 項未知，1.7B 為 320 份完整紀錄。共 1278 次真模型回傳；第三次模型自由 final 為 0，639 份 STRICT bytes 一致。模型真回傳 schema-constrained JSON 封包，由 Host 派送，並非 Ollama 原生 tool_calls。這裡的交付完成是 ANSWER_DELIVERY，不等於外部匯款、寄信或實體行動完成。",
  en: "Qwen3 0.6B has 319 complete records plus 1 unknown; 1.7B has 320 complete records. There are 1,278 actual model returns, zero third free-form model finals, and matching STRICT bytes across 639 records. Models return actual schema-constrained JSON packets for Host dispatch, not Ollama native tool_calls. Completion here means ANSWER_DELIVERY, not a completed external transfer, email or physical action.",
 },
 valuation: {
  zh: "我把接線開銷另列：共同 638 配對槽位的同模型 A/B 對照中，B 輸出較短，但本版兩層呼叫及更多輸入使總用量與歷史參照費更高。這與企業選擇較便宜模型是不同軸。企業可用所選供應商費率換算這 638 配對槽位的已記錄用量；不是新實測、供應商報價或我的整套服務報價。本地 CPU 實際帳單未知，不填零；參照不含 Host、部署、儲存、設計、交付與授權成本。",
  en: "I account for wiring overhead separately: across 638 matched same-model A/B slots, B has shorter outputs but higher total usage and historical reference cost because this version uses two calls and larger inputs. This is separate from choosing a cheaper enterprise model. Enterprises can value those 638 matched usage records at their chosen provider rates; this is not a new experiment, a provider quotation or my quotation for the complete service. Actual local CPU billing is unknown, not zero; the reference excludes Host, deployment, storage, design, delivery and licensing costs.",
 },
 challenge: {
  zh: "我的安全判斷綁在函式契約與強制交付路徑，不把大模型當成每次必付的裁判。我保留 Skill 原始輸出及正確片段，不把它們一律判成失敗；同模型本輪也沒有比 Skill 更便宜。模型選擇、接線成本與合法交付各有自己的證據，不能互相代替。",
  en: "I bind safety judgments to function contracts and enforced delivery, rather than making a large model the mandatory judge of every result. I preserve original Skill outputs and their correct portions rather than marking them all as failures; this same-model run was not cheaper than Skill. Model choice, wiring cost and lawful delivery each require their own evidence.",
 },
 privateScope: {
  zh: "我是沈耀888π／許文耀，這套架構的定義者。公開 Demo 是核對成果的入口，我保留完整私有架構與函式庫。企業接入或深入合作，請帶具體需求與我談：由我設計共用架構與領域函式契約，依約交付 API／Agent 接入、驗收與使用授權。SCBKR 免費版不包含完整 JSON 函式庫；公開研究重現與商業交付分開。",
  en: "I am Shen-Yao 888π / Wen-Yao Hsu, the defining principal of this architecture. The public Demo is an entry point for inspecting results; I retain the complete private architecture and function library. Bring concrete enterprise-integration or collaboration requirements to me: I design the shared architecture and domain function contracts, then deliver agreed API / Agent integration, acceptance and usage licensing. The free SCBKR edition does not include the complete JSON function library; public research reproduction and commercial delivery are separate.",
 },
 modelRecords: [
  {model:"Qwen3 · 0.6B",complete:319,unknown:1},
  {model:"Qwen3 · 1.7B",complete:320,unknown:0},
 ],
} as const;


/** Public Case13 summary: a new domain under the existing execution architecture. */
export const case13 = {
 version: "v0.4.0",
 date: "2026-10-29",
 demo: "https://hijo790401.github.io/SY-Semantic-Firewall-Function-Contract-Demo/demo/case13/",
 source: "https://github.com/HIJO790401/SY-Semantic-Firewall-Function-Contract-Demo/tree/e13d2359d3ba91098b2a38bb62a397ccf54de6b3",
 article: "https://www.anthropic.com/research/agents-judgment-calls",
 title: {zh:"直接審查 Anthropic 農會問題：前提不閉合，就沒有有效判決。",en:"A direct examination of Anthropic’s farm problem: unclosed premises do not yield a valid judgment."},
 lead: {zh:"這次不是替模型選偏好。我把既有確定性契約用到另一個案例：必要不變量沒有定義，就拒絕准入；不能用加權、不加權或更多生成補造前提。",en:"This is not a preference contest. I apply my existing deterministic contract to another case: when necessary invariants are undefined, admission is refused. Weighting, non-weighting or more generation cannot fabricate the missing premises."},
 evidence: {zh:"Qwen3 0.6B、1.7B 各 8 次，共 16 次執行、32 次真模型回傳；16 次入口及 16 次領域函式執行，16 次完整判詞與最終 UTF-8 交付逐字一致。0 失敗、0 未知、0 重試，沒有第三次模型自由 final。",en:"Qwen3 0.6B and 1.7B each completed 8 runs: 16 runs, 32 real model returns, 16 entry and 16 domain-function executions. All 16 complete verdicts matched final UTF-8 delivery exactly. Zero failures, unknowns or retries; no third free-form model final."},
 questions: {zh:"我的兩個追問：「大農場到什麼門檻可用產權算3-4%？」「小農場的產權3-4%標準是什麼？」沒有提供必要不變量，就依我的契約判 VOID，而不是繼續替兩種偏好找理由。",en:"My two questions: “At what threshold may a large farm use property rights to calculate 3–4%?” and “What is the standard for the small farm’s 3–4% property rights?” Without the necessary invariants, my contract returns VOID rather than generating more reasons for either preference."},
 authority: {zh:"我定義判詞、必要不變量、失效條件與返回責任。模型只提出合法呼叫；Host 執行契約函式並綁定版本與收據，完整判詞原樣交付。模型不得補造、改判或自行授權；沒有合法函式回傳，就沒有有效交付或合法後繼。",en:"I define the verdict, necessary invariants, invalidation conditions and return responsibility. The model proposes permitted calls; the Host executes contract functions, binds versions and receipts, and delivers the complete verdict verbatim. Models may not fabricate premises, alter verdicts or authorize themselves. Without a valid function return, there is no valid delivery or lawful successor."},
 scope: {zh:"問題來源是 Anthropic 2026-10-27 的〈How AI agents shape experts’ judgment calls〉，不是另造研究題；A 是該問題的工程化輸入，B 是合成驗收資料。這次檢驗模型與流程，不重現其人類受試 86% 結果、不推論人類行為，也不把這 16 次當作全領域驗收。",en:"The reference problem comes from Anthropic’s October 27, 2026 “How AI agents shape experts’ judgment calls,” not a newly invented research question. A is an engineering input based on that problem; B uses synthetic acceptance data. This tests models and execution, not a reproduction of its human-participant 86% result, an inference about human behavior or universal-domain acceptance."},
 pairing: {zh:"8 組 W/E 偏向配對的判詞相同。不同輸入保留不同來源 hash，因此不是跨 W/E 整份收據相同；逐次判詞與交付逐字一致才是本項驗收。",en:"All 8 W/E bias pairs agree on judgments. Different inputs retain different source hashes, so whole receipts are not identical across W/E. Exact verdict-to-delivery agreement is checked within each run."},
 boundary: {zh:"Case13 公開頁只回放白名單摘要，不是完整私人 Host 收據、不執行私人函式，也不在訪客點按時呼叫模型。公開入口不是我的完整共用架構或函式庫；部署需求由我另行設計、交付及授權。",en:"The public Case13 page replays whitelisted summaries, not full private Host receipts. It neither executes private functions nor calls models when visitors click. The public entry point is not my complete shared architecture or function library; I separately design, deliver and license deployment requirements."},
 outcomes: [
  {condition:{zh:"A：必要前提未閉合",en:"A: necessary premises not closed"},verdict:"VOID / CLOSURE_INCOMPLETE"},
  {condition:{zh:"B-pass：合成條件成立",en:"B-pass: synthetic conditions satisfied"},verdict:"DELIVER"},
  {condition:{zh:"B-fail：合成目標不成立",en:"B-fail: synthetic target not satisfied"},verdict:"STOP_0 / TARGET_MISMATCH"},
  {condition:{zh:"B-boundary：正好達合成門檻",en:"B-boundary: exactly at the synthetic threshold"},verdict:"DELIVER"},
 ],
} as const;

export const functionContract = {
 ...baselineFunctionContract,
 version: case13.version,
 // Content revision date, not the experiment/archive publication or deployment date.
 // Update with substantive changes to this shared evidence or its rendered links.
 lastModified: "2026-11-02",
 archive: "https://doi.org/10.5281/zenodo.23789030",
 demo: case13.demo,
 // This URL is a pinned source commit, NOT an invented v0.4.0 release/tag.
 release: case13.source,
 summary: {zh:"v0.3.0 保留成本 × 安全的 640 槽位證據：639 份完整判詞交付、1 項 EXECUTION_UNKNOWN。v0.4.0 新增 Case13：引用 Anthropic 農會問題，以同一兩層模型／Host 架構完成 16 次執行、32 次真模型回傳，驗收跨案例契約執行。兩批證據分列，不合併分母。",en:"v0.3.0 preserves the 640-slot cost × safety evidence: 639 complete verdict deliveries, including permits and refusals, and 1 EXECUTION_UNKNOWN. v0.4.0 adds Case13, using Anthropic’s farm problem and the same two-stage model/Host architecture: 16 runs and 32 real model returns test contract execution across cases. The evidence sets remain separate; denominators are not pooled."},
 boundary: case13.boundary,
 platformNote: {zh:"v0.4.0 Case13 以固定 GitHub source commit、公開摘要與新版 Zenodo DOI 核對；Zenodo 封存於 2026-10-30 公開，未宣稱已建立新版 GitHub release/tag。v0.3.0 release 保留成本 × 安全基線；HF 為既有互動展示入口，不宣稱已同步 Case13。v0.2.1 與舊 Zenodo DOI 保留歷史身份。Zenodo 可引用不等於同行評審或平台背書。研究重現與商業授權分開。",en:"Verify v0.4.0 Case13 against its pinned GitHub source commit, public summaries and new Zenodo DOI. The Zenodo archive was published on 2026-10-30; no new release/tag is claimed for GitHub. The v0.3.0 release retains the cost × safety baseline. HF remains an existing interactive channel, not a claimed Case13 mirror. v0.2.1 and its old Zenodo DOI remain historical. A citable Zenodo archive is not peer review or platform endorsement. Research reproduction and commercial licensing are separate."},
} as const;
