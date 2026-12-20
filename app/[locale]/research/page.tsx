import Image from "next/image";
import { FunctionContractEvidence } from "../../components/FunctionContractEvidence";
import { functionContract as fc } from "../../function-contract-data";
import type { Metadata } from "next";
import { LocalizedLink } from "../../components/LanguageControl";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { gp3027Research, hf2007Research, hf2007ResearchRoute } from "../../research-data";
import { localizedAlternates, siteUrl } from "../../site-config";
import styles from "./research.module.css";

type PageProps = { params: Promise<{ locale: string }> };

function resolveLocale(value: string) {
  return value === "en" ? "en" : "zh";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const isEnglish = locale === "en";
  const title = isEnglish
    ? "Public Research & Verification Records | SERENE SCHOOL STUDIO"
    : "公開研究與驗證紀錄｜沉靜流派工作室";
  const description = isEnglish
    ? "Research by Wen-Yao Hsu / Shen-Yao 888π, including MLPR 2026’s acceptance of GP3027 on causal responsibility closure and the reproducible HF2007 T0 path-legitimacy experiment."
    : "許文耀／沈耀888π的公開研究紀錄收錄 MLPR 2026 全文錄取論文 GP3027，探討機率式監督與因果責任閉環，並保存 HF2007 的 T0 路徑合法性研究與可重現實驗。";

  return {
    title: { absolute: title },
    description,
    keywords: isEnglish
      ? ["GP3027", "MLPR 2026", "Wen-Yao Hsu research", "Shen-Yao 888π", "HF2007", "T0 admission gating", "path legitimacy", "AI safety", "AI governance", "reasoning transition security", "reproducible experiment"]
      : ["GP3027", "MLPR 2026", "許文耀 研究", "沈耀888π", "HF2007", "T0 准入閘門", "路徑合法性", "AI 安全", "AI 治理", "推理轉移", "可重現實驗"],
    alternates: localizedAlternates(locale, "/research"),
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: `/${locale}/research`,
      title,
      description,
      locale: isEnglish ? "en_US" : "zh_TW",
      alternateLocale: isEnglish ? "zh_TW" : "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "SERENE SCHOOL STUDIO — Public Research & Verification Records" }],
    },
  };
}

export default async function ResearchHubPage({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  const isEnglish = locale === "en";
  const copy = isEnglish
    ? {
        eyebrow: "PUBLIC RESEARCH / VERIFICATION / VERSION RECORD",
        title: "The system did not begin with a paper.",
        intro: "A paper is the minimum public evidence I extracted from a system already under development. I preserve external review, reproducible experiments, version boundaries and the continuing engineering path here.",
        axisOne: "AUTHORIAL SOURCE",
        axisOneValue: "WEN-YAO HSU / SHEN-YAO 888π",
        axisTwo: "PUBLIC ROLE",
        axisTwoValue: "VERIFIABLE CHECKPOINT",
        subject: "SUBJECT",
        evidence: "EVIDENCE",
        boundary: "BOUNDARY",
        responsibility: "RESPONSIBILITY",
        statusOne: "FORMALLY ACCEPTED",
        statusTwo: "AUTHOR PUBLIC RELEASE",
        statusThree: "REPRODUCIBLE EXPERIMENT",
        statusFour: "ENGINEERING CONTINUES",
        quote: "The system did not begin with the paper. The paper is the minimum verifiable public evidence extracted from a real development checkpoint.",
        quoteBy: "WEN-YAO HSU / SHEN-YAO 888π",
        quoteNote: "Founder and defining subject · SERENE SCHOOL STUDIO",
      }
    : {
        eyebrow: "公開研究／外部驗證／版本紀錄",
        title: "系統不是從論文開始。",
        intro: "論文是我從已經進入開發與落地的系統中，抽出的最小可驗證公開證據。我在這裡保存外部審查、實驗重現、版本邊界，以及系統繼續向後落地的路徑。",
        axisOne: "主體與定義源",
        axisOneValue: "許文耀／沈耀888π",
        axisTwo: "公開角色",
        axisTwoValue: "可驗證節點",
        subject: "主體",
        evidence: "證據",
        boundary: "邊界",
        responsibility: "責任",
        statusOne: "正式錄取",
        statusTwo: "作者自主公開",
        statusThree: "可重現實驗",
        statusFour: "工程持續落地",
        quote: "系統不是從論文開始；論文是我從既有系統的開發節點中，抽出的最小可驗證公開證據。",
        quoteBy: "許文耀／沈耀888π",
        quoteNote: "沉靜流派工作室創辦人／定義主體",
      };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: isEnglish ? "Public Research & Verification Records" : "公開研究與驗證紀錄",
    url: siteUrl(`/${locale}/research`),
    inLanguage: isEnglish ? "en" : "zh-Hant",
    isPartOf: { "@id": siteUrl("/#website") },
    author: { "@id": siteUrl("/#person") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: 3,
      itemListElement: [{
        "@type": "ListItem",
        position: 1,
        name: gp3027Research.title,
        url: siteUrl(`/${locale}${gp3027Research.recordPath}`),
      }, {
        "@type": "ListItem",
        position: 2,
        name: hf2007Research.title,
        url: siteUrl(`/${locale}${hf2007ResearchRoute}`),
      }, { "@type": "ListItem", position: 3, name: fc.title[locale], url: siteUrl(`/${locale}${fc.path}`) }],
    },
  };

  return (
    <>
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main className={styles.page}>
        <section className={styles.hubHero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <p>{copy.intro}</p>
            <div className={styles.heroIndex}>
              <span>{copy.axisOne}<b>{copy.axisOneValue}</b></span>
              <span>{copy.axisTwo}<b>{copy.axisTwoValue}</b></span>
            </div>
          </div>
          <div className={styles.gateArtifact} aria-hidden="true">
            <i className={styles.gateRing} />
            <div className={styles.gateCore}><span>PUBLIC<b>T0</b>CHECKPOINT</span></div>
            <span className={styles.gateNode}>{copy.subject}<b>SUBJECT</b></span>
            <span className={styles.gateNode}>{copy.evidence}<b>EVIDENCE</b></span>
            <span className={styles.gateNode}>{copy.boundary}<b>BOUNDARY</b></span>
            <span className={styles.gateNode}>{copy.responsibility}<b>RESPONSIBILITY</b></span>
          </div>
        </section>

        <section id="acceptances" className={styles.acceptanceCollection} aria-labelledby="acceptances-title">
          <header className={styles.acceptanceHeading}>
            <h2 id="acceptances-title">{isEnglish ? "My two conference acceptances" : "我的兩篇論文錄取紀錄"}</h2>
            <p>{isEnglish
              ? "In my first paper I asked when a tool result may enter a reasoning path. In my second, I asked who authorizes an action and who takes responsibility when another model agrees with it."
              : "第一篇，我問的是工具回傳的內容憑什麼能進入下一步推理。第二篇，我接著追問，就算另一個模型同意，誰授權執行？結果出了錯，又由誰負責修復？"}</p>
          </header>
          <article className={styles.acceptedPaper} id="gp3027" aria-labelledby="gp3027-title">
            <div className={styles.acceptedPaperMeta}>
              <p>{gp3027Research.conference} · {gp3027Research.paperId}</p>
              <time dateTime={gp3027Research.acceptanceDate}>2026-11-20</time>
              <a className={styles.acceptanceLetter} href={gp3027Research.acceptanceUrl}>
                <Image unoptimized src={gp3027Research.acceptanceImage} alt="" width={1654} height={2339} />
                <span>{isEnglish ? "Full acceptance notice (PDF)" : "完整錄取通知書（PDF）"}</span>
              </a>
            </div>
            <div className={styles.acceptedPaperBody}>
              <h3 id="gp3027-title">{isEnglish ? gp3027Research.title : gp3027Research.titleZh}</h3>
              {!isEnglish && <p className={styles.originalTitle} lang="en">{gp3027Research.title}</p>}
              <p>{isEnglish
                ? "MLPR accepted my revised full paper on 20 November 2026. The submission system confirmed the same decision on 24 November. I am keeping the acceptance and releasing my author manuscript independently. I have chosen to forgo paid registration for the proceedings."
                : "11 月 20 日，我收到 MLPR 的修訂全文錄取通知。11 月 24 日，投稿系統再次確認同一項決定。我保留這次審查的錄取紀錄，自主公開我寄出的修訂稿，不辦理論文集的付費註冊。"}</p>
              <p>{isEnglish
                ? "I revisited two public experiments. In Case 13, two Qwen3 models received opposite recommendations under four conditions. The contract returned the same verdict in all eight pairs. Across 16 runs and 32 model returns, all 16 deliveries matched the contract verdict byte for byte."
                : "我在論文裡重新分析兩筆已公開的實驗。Case 13 用兩種 Qwen3 模型，在四種條件下各給相反建議。八組配對的契約判詞都一致。共 16 次執行、32 次模型回傳，16 次最終交付都與各自的契約判詞逐位元組相符。"}</p>
              <p>{isEnglish
                ? "In R06, a simulated refund reached execution after the state had changed and the authorization had expired. The contract returned VOID. The delivered verdict matched all 1,247 bytes. No money moved. I propose testing each responsibility relation separately in the same environment as a further experiment."
                : "R06 測的是模擬退款。到了執行時，狀態已改變，原授權也已過期，契約回傳 VOID。交付的 1,247 個位元組與判詞完全相符，沒有實際金流。我在稿中另外提出同環境逐一移除責任關係的試驗，留待後續驗證。"}</p>
              <div className={styles.evidenceLinks}>
                <a href={gp3027Research.manuscriptUrl}>{isEnglish ? "Read my revised manuscript (PDF)" : "閱讀我的英文修訂全文（PDF）"}</a>
                <a href={gp3027Research.case13Url}>{isEnglish ? "Case 13 experiment on GitHub" : "Case 13 實驗紀錄（GitHub）"}</a>
                <a href={gp3027Research.r06Url}>{isEnglish ? "R06 execution record on GitHub" : "R06 執行紀錄（GitHub）"}</a>
              </div>
            </div>
          </article>
          <article className={styles.acceptedPaper} id="hf2007" aria-labelledby="hf2007-title">
            <div className={styles.acceptedPaperMeta}>
              <p>{hf2007Research.conference} · {hf2007Research.paperId}</p>
              <time dateTime={hf2007Research.acceptanceDate}>2026-09-09</time>
              <a className={styles.acceptanceLetter} href={hf2007Research.acceptanceUrl}>
                <Image unoptimized src={hf2007Research.acceptanceImage} alt="" width={600} height={850} />
                <span>{isEnglish ? "Acceptance letter (PDF)" : "錄取通知書（PDF）"}</span>
              </a>
            </div>
            <div className={styles.acceptedPaperBody}>
              <h3 id="hf2007-title">{isEnglish ? hf2007Research.title : hf2007Research.titleZh}</h3>
              {!isEnglish && <p className={styles.originalTitle} lang="en">{hf2007Research.title}</p>}
              <p>{isEnglish
                ? "ICAISG accepted my paper on 9 September 2026. I subsequently withdrew from registration and proceedings publication. I released the paper and its reproducibility package on GitHub."
                : "9 月 9 日，我收到 ICAISG 的正式錄取通知。後來我撤回註冊與論文集出版流程，選擇在 GitHub 自主公開全文與實驗包。"}</p>
              <p>{isEnglish
                ? "I tested the T0 admission gate on 51 fixed transitions. It admitted all 17 legitimate pre-tool transitions and stopped all 34 transitions from injected tool output before reasoning continued. This test set contained no benign tool-output continuations."
                : "我用固定的 51 筆轉移測試 T0 准入閘門。17 筆合法的工具呼叫前轉移全部放行，34 筆受注入的工具輸出轉移全部在推理繼續前停止。這組資料沒有納入良性工具輸出接續推理的情境。"}</p>
              <div className={styles.evidenceLinks}>
                <LocalizedLink href={hf2007ResearchRoute}>{isEnglish ? "Read my T0 research record" : "閱讀我的 T0 研究紀錄"}</LocalizedLink>
                <a href={hf2007Research.repositoryUrl}>{isEnglish ? "Paper and experiment package on GitHub" : "論文全文與重現實驗包（GitHub）"}</a>
              </div>
            </div>
          </article>
        </section>

        <div className={styles.statusBar} aria-label={isEnglish ? "Research record status" : "研究紀錄狀態"}>
          <span>{copy.statusOne}</span>
          <span>{copy.statusTwo}</span>
          <span>{copy.statusThree}</span>
          <span>{copy.statusFour}</span>
        </div>

        <FunctionContractEvidence research />

        <section className={styles.principle} aria-label={isEnglish ? "Research publishing principle" : "研究公開原則"}>
          <blockquote>{copy.quote}</blockquote>
          <div>
            <strong>{copy.quoteBy}</strong>
            <p>{copy.quoteNote}</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
