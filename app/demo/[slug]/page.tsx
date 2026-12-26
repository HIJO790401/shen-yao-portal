import { SF07Upgrade } from "@/app/components/SF07Upgrade";
import { SF07_TITLE_ZH, SF07_TITLE_EN, SF07_SUBTITLE_ZH, SF07_SUBTITLE_EN, SF07_POSITIONING_ZH, SF07_POSITIONING_EN } from "@/app/sf07-upgrade";
import { AuthorizationReplayLink } from "@/app/components/AuthorizationReplayLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductFilmStage } from "@/app/components/ProductFilmStage";
import { Lang, LocalizedLink } from "@/app/components/LanguageControl";
import { SiteHeader } from "@/app/components/SiteHeader";
import { SiteFooter } from "@/app/components/SiteFooter";
import { findFilm, productFilms, type ProductFilm } from "@/app/showcase-data";
import { localizedAlternates } from "@/app/site-config";
import topicStyles from "../scbkr-topic.module.css";

export function generateStaticParams() { return productFilms.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const film = findFilm(slug);
  return film ? {
    title: slug === "scbkr" ? "SCBKR 2.3.3｜免費版與商業合作" : `${film.name}｜${film.presentation === "architecture" ? "候選架構動畫" : film.status === "ready" ? "固定案例 DEMO" : "展示狀態"}`,
    description: slug === "scbkr" ? "許文耀／沈耀888π 的 SCBKR 免費版依簽名規則檢查 AI 回答。了解 Eye Gate 的適用範圍，以及商業合作如何串接企業簽核流程。" : film.introZh,
    alternates: localizedAlternates("zh", `/demo/${slug}`),
    openGraph: { url: `/zh/demo/${slug}` },
  } : {};
}

export default async function ProductFilmPage({ params }: { params: Promise<{ slug: string }> }) {
  const film = findFilm((await params).slug);
  if (!film) notFound();
  if (film.slug === "scbkr") return <ScbkrProductPage film={film} />;
  const controlledExport = film.slug === "semantic-firewall-causal-system";
  const ready = film.status === "ready";
  const architecture = film.presentation === "architecture";
  return <><SiteHeader/><main className="subpage demo-page">
    <section className="demo-hero film-hero">
      <div>
        <p className="eyebrow"><span>PRODUCT FILM {film.index}</span> {film.label}</p>
        <h1><Lang zh={film.slug === "semantic-firewall-causal-system" ? SF07_TITLE_ZH : film.headlineZh} en={film.slug === "semantic-firewall-causal-system" ? SF07_TITLE_EN : film.headlineEn}/></h1>
        {controlledExport && <p><Lang zh={SF07_SUBTITLE_ZH} en={SF07_SUBTITLE_EN} /></p>}
        {controlledExport && <p><strong><Lang zh={SF07_POSITIONING_ZH} en={SF07_POSITIONING_EN} /></strong></p>}
        <p><Lang zh={film.introZh} en={film.introEn}/></p>
        <small className="autoplay-note"><Lang
          zh={architecture ? "不用輸入資料。候選架構動畫會自動循環，可在播放器內暫停或重播。" : ready ? "不用輸入資料。固定案例會自動循環，可在播放器內暫停或重播。" : "本項目尚未通過動畫資格；頁面只公開修復或暫緩原因。"}
          en={architecture ? "No input required. The candidate architecture film loops automatically and can be paused or replayed." : ready ? "No input required. The fixed case loops automatically and can be paused or replayed." : "This item has not passed the motion gate; only its repair or deferral reason is shown."}
        /></small>
        {controlledExport && <div className="actions" style={{display:"flex",flexWrap:"wrap",gap:"0.8rem",marginTop:"1.5rem"}}>
          <a className="button primary" href="https://hijo790401.github.io/semantic-firewall-causal-demo/"><Lang zh="試用六種匯出情境" en="Try six export scenarios"/></a>
          <a className="button ghost" href="mailto:wenyao@silentschool.studio"><Lang zh="聯絡許文耀談合作" en="Contact Wen-Yao Hsu"/></a>
        </div>}
      </div>
      {film.slug === "wif-pay" && <p><AuthorizationReplayLink /></p>}
      <ProductFilmStage film={film}/>
    </section>
    {film.slug === "semantic-firewall-causal-system" && <SF07Upgrade demo />}
    <section className="demo-explain section-pad">
      {controlledExport && <div style={{maxWidth:"52rem",marginBottom:"2.5rem"}}>
        <p className="section-index">0.5.0 · PYTHON / HTTP API</p>
        <h2><Lang zh="三筆明細，一份報表，重送不重複匯出。" en="Three rows. One report. No duplicate on retry."/></h2>
        <p style={{fontSize:"1.0625rem",lineHeight:1.8,marginTop:"1rem"}}><Lang zh="本機實測由另一支程式透過 HTTP API 提交工單，三筆合成 CSV 明細合計 TWD 479.00。Chrome 下載的報表逐筆相符。重送與回放都沒有新增報表。企業可嵌入 Python 組件，沿用現有登入與執行器。" en="In a local test, a separate client submitted the work order over HTTP. All three synthetic CSV rows matched the report downloaded in Chrome, totaling TWD 479.00. Retry and replay created zero additional reports. Embed the Python component to keep your existing sign-in and executor."/></p>
      </div>}
      <p className="section-index"><Lang zh={controlledExport ? "從登入到回放的七個步驟" : architecture ? "四個核心閘門" : ready ? "三步看懂" : "目前處理閘門"} en={controlledExport ? "SEVEN STEPS FROM SIGN-IN TO REPLAY" : architecture ? "FOUR CORE GATES" : ready ? "UNDERSTAND IN THREE STEPS" : "CURRENT CONSTRUCTION GATE"}/></p>
      <div className="steps">{film.steps.map(step=><article key={step.key}><span>{step.key}</span><h2><Lang zh={step.zh} en={step.en}/></h2></article>)}</div>
      <div className="formula">{film.formula}</div>
      <div className="actions">
        {film.storeUrl && <a className="button primary" href={film.storeUrl} target="_blank" rel="noreferrer"><Lang zh="從 Microsoft Store 免費取得" en="GET FREE FROM MICROSOFT STORE" /> ↗</a>}
        {film.sourceRepo && <a className={`button ${film.storeUrl ? "ghost" : "primary"}`} href={film.sourceRepo} target="_blank" rel="noreferrer"><Lang zh="查看公開原始碼證據" en="VIEW PUBLIC SOURCE EVIDENCE"/> ↗</a>}
        {film.slug === "semantic-firewall-causal-system" && <LocalizedLink className="button ghost" href="/products/semantic-firewall-causal-system"><Lang zh="查看產品完整說明" en="VIEW FULL PRODUCT PAGE"/></LocalizedLink>}
        <LocalizedLink className="button ghost" href="/products"><Lang zh="返回產品中心" en="BACK TO PRODUCTS"/></LocalizedLink>
      </div>
    </section>
  </main><SiteFooter/></>;
}

function ScbkrProductPage({ film }: { film: ProductFilm }) {
  return <><SiteHeader />
    <main className={topicStyles.topic}>
      <div className={topicStyles.inner}>
        <header className={topicStyles.head}>
          <p className={topicStyles.eyebrow}><Lang zh={film.name} en={film.nameEn} /></p>
          <h1><Lang zh={film.headlineZh} en={film.headlineEn} /></h1>
          <p className={topicStyles.lead}><Lang zh={film.introZh} en={film.introEn} /></p>
        </header>
        <div className={topicStyles.compare}>
          <section aria-labelledby="scbkr-free">
            <p className={topicStyles.tag}>WINDOWS · FREE 2.3.3</p>
            <h2 id="scbkr-free"><Lang zh="免費版" en="Free edition" /></h2>
            <p><Lang zh="適合想用自己的規則檢查 AI 回答的個人。" en="For people who want to check AI replies against their own rules." /></p>
            <ul>
              <li><Lang zh="連接本機模型或相容的 API。你可以自己寫規則，也能讓模型先擬稿。" en="Connect a local model or compatible API. Write a rule or ask the model to draft one." /></li>
              <li><Lang zh="指定觸發文字、排除文字與回答類型。你驗收、簽名並再次確認後，規則才會入庫。" en="Choose a trigger phrase, exclusions and a reply type. Review, sign and confirm the rule to save it." /></li>
              <li><Lang zh="在工作台、聊天與資料中心問答中，Eye Gate 會按命中的規則檢查適用的回答。偵測到違規就攔下，無法判定就交回你確認。你可回放判定紀錄。" en="For eligible replies in the workbench, chat and data Q&A, Eye Gate checks matching rules. It blocks detected violations and returns uncertain cases to you. You can replay the decision." /></li>
            </ul>
            <a className={topicStyles.action} href={film.storeUrl} target="_blank" rel="noreferrer"><Lang zh="從 Microsoft Store 免費取得" en="Get free from Microsoft Store" /></a>
          </section>
          <section aria-labelledby="scbkr-commercial">
            <p className={topicStyles.tag}><Lang zh="依需求規劃 · 專案驗收" en="CUSTOM INTEGRATION · PILOT" /></p>
            <h2 id="scbkr-commercial"><Lang zh="商業合作" en="Commercial projects" /></h2>
            <p><Lang zh="適合要把 AI 接進部門權限、簽核與稽核流程的團隊。" en="For teams that need AI to work with existing permissions, approvals and audits." /></p>
            <ul>
              <li><Lang zh="選一項工作流程，依你們的內規定義誰能提案、誰能批准、哪些情況必須停下。" en="Start with one workflow. Decide who can propose an action, who can approve it and when work must stop." /></li>
              <li><Lang zh="評估串接既有模型、API 與工具，在指定操作前核對權限，依據不足時把案件交回負責人。" en="Explore connecting your models, APIs and tools. Check permissions before a specific action and refer cases with missing evidence to a reviewer." /></li>
              <li><Lang zh="用合成案例試做，驗收放行、攔截、退回與紀錄回放。整合範圍和交付項目由雙方逐案確認。" en="Pilot with synthetic cases. Test approvals, blocks, referrals and replay. Both sides agree on scope and deliverables for each project." /></li>
            </ul>
            <a className={topicStyles.action} href="mailto:wenyao@silentschool.studio?subject=SCBKR"><Lang zh="來信洽談 SCBKR 合作" en="Email us about SCBKR" /></a>
          </section>
        </div>
        <section className={topicStyles.example} aria-labelledby="scbkr-example">
          <h2 id="scbkr-example"><Lang zh="以客服回信為例" en="A customer support example" /></h2>
          <div>
            <p><strong><Lang zh="草擬回信" en="Drafting the reply" /></strong><Lang zh="你設定「未核准前不可承諾退款」。當規則命中，免費版會檢查草稿，偵測到違規時擋下回答。寄送仍由你決定。" en="Set a rule against promising refunds without approval. When the rule matches, the free app checks the draft and blocks violations it detects. You decide whether to send." /></p>
            <p><strong><Lang zh="核准寄送" en="Authorizing delivery" /></strong><Lang zh="商業專案可以進一步設計寄送前的檢查。若已串接客服系統，就能依約定核對主管簽核與信件版本。核准後改過稿，便退回重審。" en="A custom project could check the supervisor’s approval and draft version in your support system before sending. An edited draft would go back for review." /></p>
          </div>
        </section>
        <section className={topicStyles.notes} aria-labelledby="ai-responsibility-chain-title">
          <h2 id="ai-responsibility-chain-title"><Lang zh="AI 責任鏈是什麼？" en="What is an AI responsibility chain?" /></h2>
          <p><Lang zh="許文耀設計的 SCBKR 把一條規則拆成主體、因果、邊界、依據與責任。回看紀錄時，你可以查哪條規則適用、根據什麼判定，以及誰能核准下一步。" en="Wen-Yao Hsu designed SCBKR around five questions. Who is acting, why, within what limits, on what evidence and with whose responsibility? Review the record to see which rule applied and who may approve the next step." /></p>
          <h3><Lang zh="免費版的檢查範圍" en="What the free app checks" /></h3>
          <p><Lang zh="相似檢索只召回候選，未定義觸發條件的舊規則不會自動啟用。確認時會重查來源與證據，過期或不可追溯的草稿停止入庫。換個說法可能不會命中。模型也可能誤判，重要決定請親自複核。" en="Similarity only suggests candidates. Older rules without triggers stay inactive. SCBKR rechecks sources and evidence at confirmation and rejects stale or untraceable drafts. Different wording may miss a trigger, and models can misjudge a reply. Review important decisions yourself." /></p>
          <p><Lang zh="免費版附合成範例，模型需自行連接。使用外部 API 時，服務商可能收到相關文字、規則和依據。複核會增加模型用量，費用依服務商規定。免費版不會代你簽核或執行外部操作。" en="The app includes a synthetic example. Bring your own model. An external API provider may receive relevant text, rules and evidence. Review uses extra model calls and may incur provider fees. The app cannot approve or execute external actions for you." /></p>
          <h3><Lang zh="公開範例與下載" en="Public example and download" /></h3>
          <p><Lang zh="Microsoft Store 頁面證明應用已公開提供。GitHub 以虛構的海報校稿情境示範規則比對，不含 Windows 應用原始碼。這些資料不等於第三方安全認證或法遵保證。官網的 SCBKR 動畫仍依站主指示暫緩。" en="Microsoft Store distributes the Windows app. GitHub demonstrates rule matching with a fictional poster review and contains no desktop app source code. These resources offer no third-party security certification or compliance guarantee. The website film remains on hold." /></p>
          <nav className={topicStyles.links}>
            <a href={film.sourceRepo} target="_blank" rel="noreferrer"><Lang zh="查看合成 API 範例" en="VIEW SYNTHETIC API EXAMPLE" /></a>
            <LocalizedLink href="/products"><Lang zh="返回產品中心" en="Back to products" /></LocalizedLink>
          </nav>
        </section>
      </div>
    </main><SiteFooter /></>;
}
