import { SF07Upgrade } from "@/app/components/SF07Upgrade";
import { SF07_TITLE_ZH, SF07_TITLE_EN, SF07_SUBTITLE_ZH, SF07_SUBTITLE_EN, SF07_POSITIONING_ZH, SF07_POSITIONING_EN } from "@/app/sf07-upgrade";
import { AuthorizationReplayLink } from "@/app/components/AuthorizationReplayLink";
import type { Metadata } from "next";
import { Lang, LocalizedLink } from "../../components/LanguageControl";
import { ProductFilmStage } from "../../components/ProductFilmStage";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { findFilm } from "../../showcase-data";
import { localizedAlternates, siteUrl } from "../../site-config";
import styles from "./semantic-firewall-causal.module.css";

const sourceRepo = "https://github.com/HIJO790401/semantic-firewall-causal-demo";
const publicWalkthrough = "https://hijo790401.github.io/semantic-firewall-causal-demo/";
const contactMailto = "mailto:wenyao@silentschool.studio?subject=%E8%AA%9E%E6%84%8F%E9%98%B2%E7%81%AB%E7%89%86%E8%B3%87%E5%AE%89%E5%9B%A0%E6%9E%9C%E7%B3%BB%E7%B5%B1%EF%BD%9C%E4%BC%81%E6%A5%AD%E6%8E%A5%E5%85%A5%E6%B4%BD%E8%A9%A2";

export const metadata: Metadata = {
  title: SF07_TITLE_ZH,
  description: "語意防火牆保留企業既有登入，逐筆核對匯出權限，攔下錯誤金額、額外操作和重複匯出。提供 Python 組件與 HTTP API。企業接入與授權合作請聯絡許文耀／沈耀888π。",
  keywords: ["語意防火牆", "資安因果系統", "AI 安全", "AI 治理", "因果責任", "主體規則", "操作授權", "作用資格", "有界算力", "候選後審", "責任鏈", "受控執行", "稽核回放", "許文耀", "沈耀888π"],
  alternates: localizedAlternates("zh", "/products/semantic-firewall-causal-system"),
  openGraph: {
    url: "/zh/products/semantic-firewall-causal-system",
    title: SF07_TITLE_ZH,
    description: "語意防火牆保留企業既有登入，逐筆核對匯出權限，攔下錯誤金額、額外操作和重複匯出。提供 Python 組件與 HTTP API。企業接入與授權合作請聯絡許文耀／沈耀888π。",
    type: "website",
  },
};

const stages = [
  ["01", "保留既有登入", "KEEP EXISTING SIGN-IN", "登入確認身份；不自動授權每一項操作。", "Sign-in verifies identity; it does not grant every operation."],
  ["02", "建立本次關係", "ESTABLISH RELATIONSHIPS", "把主體、裝置、環境、時間、工作、規則與責任連回同一操作。", "Bind subject, device, environment, time, work, rules and responsibility to one operation."],
  ["03", "前檢作用資格", "PRE-CHECK EFFECT ELIGIBILITY", "缺少必要依據就停止，不讓算力猜測補齊。", "Stop on missing evidence; compute cannot invent the gap."],
  ["04", "有界算力候選", "BOUNDED COMPUTE CANDIDATE", "算力只拿到本次獲准資料，只能提出候選。", "Compute receives only admitted work data and may only propose a candidate."],
  ["05", "同一候選後審", "REVIEW THE EXACT CANDIDATE", "原輸入、版本、範圍與候選不可在途中被替換。", "Input, version, scope and candidate cannot be swapped in transit."],
  ["06", "原系統受控執行", "CONTROLLED SYSTEM EXECUTION", "執行器核對一次性許可後才產生效果。", "The executor creates an effect only after checking a single-use grant."],
  ["07", "回放責任路徑", "REPLAY THE RESPONSIBILITY PATH", "保留關係、候選、後審與效果收據的可追溯位置。", "Keep traceable positions for relationships, candidate, review and effect receipt."],
] as const;

const relations = [
  ["主體", "SUBJECT", "這次是誰在操作", "Who acts this time"],
  ["裝置", "DEVICE", "是否為本次關係中的裝置", "Whether this device belongs to the relationship"],
  ["環境與時間", "ENVIRONMENT & TIME", "觀測是否支持這個工作時窗", "Whether observations support this work window"],
  ["工作與來源", "WORK & SOURCE", "原始資料是否屬於本次工作", "Whether source data belongs to this work"],
  ["允許範圍", "ALLOWED SCOPE", "候選可以做什麼、不能做什麼", "What the candidate may and may not do"],
  ["責任與控制", "RESPONSIBILITY & CONTROL", "誰能執行、停止、修復與承擔", "Who may execute, stop, repair and answer"],
] as const;

const scenarios = [
  {
    index: "A",
    state: "RELATION",
    tone: "pass",
    titleZh: "依據齊全，允許匯出一次。",
    titleEn: "Verified order. One export.",
    bodyZh: "地圖顯示位置與誤差。系統核對這筆觀測與裝置、行程及工單的關係，再比對三筆明細。合計 TWD 479.00，原系統匯出一份報表。GPS、IP 或 VPN 都不能單獨授權。",
    bodyEn: "The map shows a position and its uncertainty. The system checks the observation against the device, schedule and work order, then verifies three rows totaling TWD 479.00. GPS, IP or VPN alone cannot grant access.",
  },
  {
    index: "B",
    state: "STOP",
    tone: "warn",
    titleZh: "缺裝置或責任依據，暫停計算。",
    titleEn: "Missing evidence stops the affected operation.",
    bodyZh: "地圖有位置，卻無法連回登入裝置，或工單缺少負責人時，系統列出要補的證據。帳號保持登入，這筆工作先不交給算力。",
    bodyEn: "If the observation has no link to the device or the order lacks a responsible party, the system lists the missing evidence. The user stays signed in and computation waits.",
  },
  {
    index: "C",
    state: "BLOCK",
    tone: "danger",
    titleZh: "多算一分，也擋下匯出。",
    titleEn: "One cent too much blocks export.",
    bodyZh: "原始明細合計 479.00，算力回傳 479.01。後審比對出差額，拒絕寫檔。金額正確但多夾帶一項操作，同樣拒絕。",
    bodyEn: "The rows total 479.00. Compute returns 479.01. Review catches the difference before the file is written. A correct total with an extra action is blocked too.",
  },
] as const;

export function SemanticFirewallCausalSystemContent({ locale }: { locale: "zh" | "en" }) {
  const film = findFilm("semantic-firewall-causal-system");
  const isEnglish = locale === "en";
  const pageUrl = siteUrl(`/${locale}/products/semantic-firewall-causal-system`);
  const productId = siteUrl("/#semantic-firewall-causal-system");
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": productId,
        name: isEnglish ? SF07_TITLE_EN : SF07_TITLE_ZH,
        alternateName: isEnglish ? SF07_SUBTITLE_EN : SF07_SUBTITLE_ZH,
        url: pageUrl,
        inLanguage: isEnglish ? "en" : "zh-Hant",
        category: "Operation authorization and causal security",
        creator: { "@id": siteUrl("/#person") },
        description: isEnglish ? "Semantic Firewall checks each export after sign-in, blocks incorrect totals and extra actions, and prevents duplicate reports. Contact Wen-Yao Hsu for Python or HTTP integration and licensing." : "語意防火牆保留企業既有登入，逐筆核對匯出權限，攔下錯誤金額、額外操作和重複匯出。提供 Python 組件與 HTTP API。企業接入與授權合作請聯絡許文耀／沈耀888π。",
        isBasedOn: sourceRepo,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isEnglish ? SF07_TITLE_EN : SF07_TITLE_ZH,
        inLanguage: isEnglish ? "en" : "zh-Hant",
        isPartOf: { "@id": siteUrl("/#website") },
        about: { "@id": productId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isEnglish ? "Home" : "首頁", item: siteUrl(`/${locale}`) },
          { "@type": "ListItem", position: 2, name: isEnglish ? "Products" : "產品", item: siteUrl(`/${locale}/products`) },
          { "@type": "ListItem", position: 3, name: isEnglish ? SF07_TITLE_EN : SF07_TITLE_ZH, item: pageUrl },
        ],
      },
    ],
  };

  return <>
    <SiteHeader />
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>SEMANTIC FIREWALL · CAUSAL SECURITY SYSTEM</p>
            <h1><Lang zh={SF07_TITLE_ZH} en={SF07_TITLE_EN} /></h1>
            <p><Lang zh={SF07_SUBTITLE_ZH} en={SF07_SUBTITLE_EN} /></p>
            <p className={styles.decree}><Lang zh={SF07_POSITIONING_ZH} en={SF07_POSITIONING_EN} /></p>
            <p className={styles.lead}><Lang
              zh="登入成功，只確認你是誰。匯出前，還要核對工單。"
              en="Successful sign-in verifies who you are. Each export needs its own approval."
            /></p>
            <p className={styles.lead}><Lang zh="企業沿用既有登入。語意防火牆先核對員工、裝置、工作環境與工單的關係，依據齊全才交給算力。報表多算 0.01 元或夾帶額外操作，後審就擋下匯出。重送同一筆請求，仍只產生一份報表。" en="Keep your current sign-in. Semantic Firewall checks the employee, device, work environment and order before computation. An extra TWD 0.01 or an added action blocks the export. A retry leaves one report." /></p>
            <p className={styles.runtime}><Lang zh="本機版 0.5.0 · Python 組件與 HTTP API" en="Local 0.5.0 · Python component and HTTP API" /></p>
            <div className={styles.owner}><span><Lang zh="定義者" en="DEFINER" /></span><b><Lang zh="許文耀／沈耀888π" en="WENYAO HSU / SHEN-YAO 888π" /></b></div>
            <div className={styles.actions}>
              <a href={publicWalkthrough}><Lang zh="試用六種匯出情境" en="Try six export scenarios" /></a>
              <LocalizedLink href="/demo/semantic-firewall-causal-system"><Lang zh="看運作動畫" en="Watch the walkthrough" /></LocalizedLink>
              <LocalizedLink href="/demo/mcp-operation-authorization"><Lang zh="MCP 操作級授權合成演示" en="MCP operation authorization simulation" /></LocalizedLink>
              <a href={contactMailto}><Lang zh="聯絡許文耀談合作" en="Contact Wen-Yao Hsu" /></a>
            </div>
          </div>
          <div className={styles.systemMap} aria-label={isEnglish ? "Integration points" : "語意防火牆企業接入位置"}>
            <div className={styles.mapHeader}><span>INTEGRATION POSITION</span><b>FIXED SYNTHETIC NARRATIVE</b></div>
            <div className={styles.mapRail}>
              <div><small>01</small><b>EXISTING<br/>SIGN-IN</b></div><i>→</i>
              <div className={styles.firewallNode}><small>02 / 05</small><b>SEMANTIC<br/>FIREWALL</b><span>PRE-CHECK ↔ REVIEW</span></div><i>↔</i>
              <div><small>04</small><b>BOUNDED<br/>COMPUTE</b></div><i>→</i>
              <div><small>06 / 07</small><b>EXECUTE<br/>+ REPLAY</b></div>
            </div>
            <div className={styles.mapBoundary}><i /><Lang zh="帳密留在原系統；算力沒有採納規則或執行效果的權限。" en="Credentials stay in the existing system; compute cannot adopt rules or execute effects." /></div>
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-labelledby="causal-flow-title">
        <header><p>01 / CONTROLLED PATH</p><h2 id="causal-flow-title"><Lang zh="一份報表從登入到回放，經過哪些檢查？" en="How a report gets from sign-in to replay" /></h2></header>
        <div className={styles.stageGrid}>{stages.map(([index, zh, en, bodyZh, bodyEn]) => <article key={index}>
          <span>{index}</span><small>{en}</small><h3><Lang zh={zh} en={en} /></h3><p><Lang zh={bodyZh} en={bodyEn} /></p>
        </article>)}</div>
      </section>

      <section className={styles.relationSection}>
        <div className={styles.relationIntro}><p>02 / RELATIONSHIP LEGALITY</p><h2><Lang zh="這個人、這台裝置和這張工單，如何連在一起？" en="How do this person, device and work order fit together?" /></h2><p><Lang zh="相同登入身份，在不同裝置、環境、時間或工作下，不會自動繼承同一份操作許可。既有關係可以保留版本與來源；發生變動，只重驗受影響的關係。" en="The same signed-in identity does not automatically inherit the same operation grant across devices, environments, times or work. Existing relationships retain version and source; a change rechecks only the affected relationship." /></p></div>
        <div className={styles.relationMatrix}>{relations.map(([zh, en, bodyZh, bodyEn], index) => <article key={en}>
          <span>{String(index + 1).padStart(2, "0")}</span><div><small>{en}</small><h3><Lang zh={zh} en={en} /></h3><p><Lang zh={bodyZh} en={bodyEn} /></p></div><b>CHECK</b>
        </article>)}</div>
      </section>

      <SF07Upgrade />

      <section className={styles.scenarios}>
        <header><p>03 / THREE PUBLIC SCENARIOS</p><h2><Lang zh="同一個帳號，三種處理結果" en="One account, three outcomes" /></h2></header>
        <div className={styles.scenarioGrid}>{scenarios.map((scenario) => <article className={styles[scenario.tone]} key={scenario.index}>
          <div><span>{scenario.index}</span><b>{scenario.state}</b></div><h3><Lang zh={scenario.titleZh} en={scenario.titleEn} /></h3><p><Lang zh={scenario.bodyZh} en={scenario.bodyEn} /></p>
        </article>)}</div>
      </section>

      {film && <section className={styles.demo} aria-labelledby="causal-demo-title">
        <header><p>04 / WALKTHROUGH</p><h2 id="causal-demo-title"><Lang zh="看算力在哪一步接手" en="Where compute enters the workflow" /></h2><p><Lang zh="固定合成案例展示兩次檢查。前檢決定哪些明細能交給算力，後審決定原系統能否匯出這份結果。" en="This synthetic animation shows two checks. The first determines which rows compute receives. The second determines whether the host can export that exact result." /></p></header>
        <p><AuthorizationReplayLink /></p>
        <ProductFilmStage film={film} />
      </section>}

      <section className={styles.boundary}>
        <div><p>05 / LOCAL 0.5.0</p><h2><Lang zh="接入既有系統，從一張工單開始" en="Connect your system with one work order" /></h2></div>
        <div className={styles.boundaryGrid}>
          <article><span>PYTHON / HTTP API</span><p><Lang zh="直接嵌入 Python 組件，或由另一支程式透過 HTTP API 提交匯出請求。企業保留帳號、密碼與執行器。算力只讀取這次獲准的明細。" en="Embed the Python component or send export requests over HTTP. Your system keeps credentials and execution authority. Compute receives only the approved rows." /></p></article>
          <article><span>CSV / TWD 479.00</span><p><Lang zh="本機實測用三筆合成 CSV 明細產生報表，並用 Chrome 下載逐筆核對。重送和回放都新增零份報表。撤銷登入後，系統拒絕新的匯出。" en="In local tests, we generated a report from three synthetic CSV rows and checked the Chrome download line by line. Retry and replay added zero reports. Revoking the session blocked new exports." /></p></article>
          <article><span><Lang zh="企業合作" en="INTEGRATION & LICENSING" /></span><p><Lang zh="要把檢查接進公司的系統，請直接聯絡許文耀。來信說明現有的登入方式和想保護的操作，我們一起確認接入位置與驗收案例。" en="Contact Wen-Yao Hsu about integration and licensing. Describe your sign-in method and the operation you want to protect so we can define integration points and acceptance tests." /></p></article>
        </div>
        <div className={styles.evidenceActions}>
          <a href={contactMailto}>wenyao@silentschool.studio</a>
          <a href={publicWalkthrough}><Lang zh="體驗六種情境" en="Try six scenarios" /></a>
          <a href={sourceRepo}><Lang zh="GitHub 示範原始碼" en="Demo source on GitHub" /></a>
        </div>
        <p className={styles.disclosure}><Lang zh="公開示範使用合成資料與示意地圖，不收集帳密或定位。企業接入在客戶環境中驗證。" en="The public demo uses synthetic examples and an illustrative map. It collects no credentials or location. We verify integrations in the customer environment." /></p>
      </section>
    </main>
    <SiteFooter />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
  </>;
}

export default function SemanticFirewallCausalSystemPage() {
  return <SemanticFirewallCausalSystemContent locale="zh" />;
}
