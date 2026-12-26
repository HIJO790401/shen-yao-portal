import type { Metadata } from "next";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";
import { LocalizedLink } from "../../../components/LanguageControl";
import { McpAuthorizationDemo } from "../../../components/McpAuthorizationDemo";
import styles from "../../../components/mcp-authorization-demo.module.css";
import { localizedAlternates } from "../../../site-config";

const path = "/demo/mcp-operation-authorization";
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale === "en" ? "en" : "zh";
  return {
    title: locale === "en" ? "MCP operation authorization simulation | Shen Yao Causal Firewall" : "MCP 操作級授權合成演示｜沈耀因果防火牆",
    description: locale === "en" ? "Explore the separation of OAuth scope and named operation authorization in a browser-only synthetic simulation. Not an official interoperability result." : "以瀏覽器合成演示理解 OAuth 範圍授權與本次具名操作授權的差異，非官方互通結果。",
    alternates: localizedAlternates(locale, path),
  };
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale === "en" ? "en" : "zh";
  const en = locale === "en";
  return <><SiteHeader /><main className={styles.page}>
    <header className={styles.hero}>
      <LocalizedLink className={styles.back} href="/products/semantic-firewall-causal-system">{en ? "Shen Yao Causal Firewall System" : "返回沈耀因果防火牆系統"}</LocalizedLink>
      <p className={styles.eyebrow}>{en ? "MCP · OPERATION AUTHORIZATION · SYNTHETIC DEMO" : "MCP｜操作級授權｜合成演示"}</p>
      <h1>{en ? "A valid token is not permission for every action." : "登入不等於授權。"}</h1>
      <p>{en ? "OAuth already provides scope authorization. The Causal Firewall adds a separate decision about this particular operation: its named responsible subject, authorized scope and whether its grant has been used." : "OAuth 已提供範圍授權。因果防火牆再對這一次操作判定：具名責任主體、許可範圍，以及這份許可是否已被使用。"}</p>
      <p><strong>{en ? "Browser-only simulation. No real credentials, transactions, network tool calls or deployed MCP authorization service." : "本頁僅為瀏覽器合成演示。不索取真實憑證、不進行交易、不向網路呼叫工具，也不是已部署的 MCP 授權服務。"}</strong></p>
    </header>
    <McpAuthorizationDemo locale={locale}/>
    <section className={styles.evidence}>
      <h2>{en ? "Separate evidence: local candidate v0.4" : "獨立證據：本機候選版 v0.4"}</h2>
      <p>{en ? "The local synthetic package reports 10/10 end-to-end cases, with per-case output, and 24 additional test summaries. Independent static review matched 14 file hashes and six ledger records and confirmed a local HTTP entry wired to the synthetic gate and operation ledger. The original tests were not independently rerun." : "本機合成測試包回報端到端 10/10，附逐案輸出，另有 24 項測試摘要。獨立靜態審核核對 14 個檔案雜湊與 6 筆帳本紀錄，確認本機 HTTP 入口已接合成閘門及操作帳本；未獨立重跑原測試。"}</p>
      <p>{en ? "The candidate uses synthetic shared keys; independent trusted signer proof and an actual restart test have not been established. These local records are not an official conformance or peer-testing result. The browser simulation above does not execute that server." : "該候選使用合成共享金鑰；獨立可信簽署證明及實際重啟逐案驗收尚未建立。本機紀錄不是官方合規或互通測試結果，上方瀏覽器演示不執行該伺服器。"}</p>
      <p>{en ? "Designed by Wen-Yao Hsu / Shen-Yao 888π. OpenAI × Muse model collaboration under his SCBKR compute-governance gate. For integration and licensing, contact " : "許文耀／沈耀888π 設計；OpenAI × Muse 模型協作，由許文耀設計的 SCBKR 算力治理閘門主導。企業接入及授權合作："}<a className={styles.back} href="mailto:wenyao@silentschool.studio">wenyao@silentschool.studio</a></p>
    </section>
  </main><SiteFooter /></>;
}
